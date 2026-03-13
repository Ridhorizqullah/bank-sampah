const { z } = require('zod');
const { PrismaClient } = require('@prisma/client');
const { digiflazzService } = require('../services/digiflazzService');

const prisma = new PrismaClient();

const DIGITAL_CATEGORIES = ['pulsa', 'voucher_belanja'];

const createRedeemSchema = z.object({
    reward_id: z.number().int().positive(),
    phone_number: z.string().nullable().optional(),
});

const createRedeem = async (req, res, next) => {
    try {
        const data = createRedeemSchema.parse(req.body);

        const reward = await prisma.reward.findUnique({ where: { id: data.reward_id } });
        if (!reward) {
            return res.status(404).json({ success: false, message: 'Reward not found.' });
        }
        if (!reward.is_active) {
            return res.status(400).json({ success: false, message: 'Reward is no longer available.' });
        }
        if (reward.stock === 0) {
            return res.status(400).json({ success: false, message: 'Reward is out of stock.' });
        }

        const user = await prisma.user.findUnique({ where: { id: req.user.id } });
        if (user.points_balance < reward.points_cost) {
            return res.status(400).json({
                success: false,
                message: `Insufficient points. You have ${user.points_balance} points, but ${reward.points_cost} are required.`,
            });
        }

        // Digital rewards require phone_number
        if (DIGITAL_CATEGORIES.includes(reward.category) && !data.phone_number) {
            return res.status(400).json({ success: false, message: 'Phone number is required for phone credit redemption.' });
        }

        // Use DB transaction to prevent double redemption
        const redeem = await prisma.$transaction(async (tx) => {
            // Deduct points atomically
            await tx.user.update({
                where: { id: req.user.id },
                data: { points_balance: { decrement: reward.points_cost } },
            });

            // Decrement stock if not unlimited
            if (reward.stock > 0) {
                await tx.reward.update({
                    where: { id: reward.id },
                    data: { stock: { decrement: 1 } },
                });
            }

            // Create point transaction
            await tx.pointTransaction.create({
                data: {
                    user_id: req.user.id,
                    type: 'debit',
                    amount: reward.points_cost,
                    description: `Penukaran hadiah: ${reward.name}`,
                    reference_id: null, // will update after redeem created
                },
            });

            // Create redeem record
            const newRedeem = await tx.redeem.create({
                data: {
                    user_id: req.user.id,
                    reward_id: reward.id,
                    status: DIGITAL_CATEGORIES.includes(reward.category) ? 'pending' : 'pending',
                    phone_number: data.phone_number || null,
                },
                include: { reward: true },
            });

            return newRedeem;
        });

        // Process digital rewards via Digiflazz
        let processResult = null;
        if (DIGITAL_CATEGORIES.includes(reward.category) && reward.digiflazz_sku) {
            try {
                processResult = await digiflazzService.createTransaction({
                    sku: reward.digiflazz_sku,
                    customerNo: data.phone_number,
                    refId: redeem.ref_id,
                });

                await prisma.redeem.update({
                    where: { id: redeem.id },
                    data: {
                        status: processResult.success ? 'completed' : 'pending',
                        api_response: processResult,
                    },
                });
            } catch (apiError) {
                console.error('[DIGIFLAZZ ERROR]', apiError.message);
                // Don't fail the request - mark as pending for retry
                await prisma.redeem.update({
                    where: { id: redeem.id },
                    data: { status: 'pending', api_response: { error: apiError.message } },
                });
            }
        }

        res.status(201).json({
            success: true,
            message: 'Redemption successful.',
            data: { redeem: { ...redeem, api_response: processResult } },
        });
    } catch (error) {
        next(error);
    }
};

const getRedeemHistory = async (req, res, next) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        const userId = req.user.role === 'admin' && req.query.user_id
            ? parseInt(req.query.user_id)
            : req.user.id;

        const where = req.user.role === 'admin' && !req.query.user_id ? {} : { user_id: userId };
        if (req.query.status) where.status = req.query.status;

        const [redeems, total] = await Promise.all([
            prisma.redeem.findMany({
                where,
                include: {
                    reward: true,
                    user: { select: { id: true, name: true, email: true } },
                },
                orderBy: { created_at: 'desc' },
                skip,
                take: limit,
            }),
            prisma.redeem.count({ where }),
        ]);

        res.json({
            success: true,
            data: { redeems, pagination: { page, limit, total, totalPages: Math.ceil(total / limit) } },
        });
    } catch (error) {
        next(error);
    }
};

const getPointTransactions = async (req, res, next) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        const [transactions, total] = await Promise.all([
            prisma.pointTransaction.findMany({
                where: { user_id: req.user.id },
                orderBy: { created_at: 'desc' },
                skip,
                take: limit,
            }),
            prisma.pointTransaction.count({ where: { user_id: req.user.id } }),
        ]);

        res.json({
            success: true,
            data: { transactions, pagination: { page, limit, total, totalPages: Math.ceil(total / limit) } },
        });
    } catch (error) {
        next(error);
    }
};

module.exports = { createRedeem, getRedeemHistory, getPointTransactions };
