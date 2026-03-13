const { z } = require('zod');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// ─── STATS ────────────────────────────────────────────────────────────────────
const getStats = async (req, res, next) => {
    try {
        const [totalUsers, totalDeposits, totalRedeems, pendingRedeems] = await Promise.all([
            prisma.user.count({ where: { role: 'member' } }),
            prisma.wasteDeposit.count(),
            prisma.redeem.count(),
            prisma.redeem.count({ where: { status: 'pending' } }),
        ]);

        const pointStats = await prisma.pointTransaction.aggregate({
            _sum: { amount: true },
            where: { type: 'credit' },
        });

        res.json({
            success: true,
            data: {
                totalUsers,
                totalDeposits,
                totalRedeems,
                pendingRedeems,
                totalPointsDistributed: pointStats._sum.amount || 0,
            },
        });
    } catch (error) {
        next(error);
    }
};

// ─── WASTE CATEGORIES ─────────────────────────────────────────────────────────
const categorySchema = z.object({
    name: z.string().min(1),
    points_per_kg: z.number().positive(),
    description: z.string().optional(),
});

const createCategory = async (req, res, next) => {
    try {
        const data = categorySchema.parse(req.body);
        const category = await prisma.wasteCategory.create({ data });
        res.status(201).json({ success: true, message: 'Category created.', data: { category } });
    } catch (error) {
        next(error);
    }
};

const updateCategory = async (req, res, next) => {
    try {
        const data = categorySchema.partial().parse(req.body);
        const category = await prisma.wasteCategory.update({
            where: { id: parseInt(req.params.id) },
            data,
        });
        res.json({ success: true, message: 'Category updated.', data: { category } });
    } catch (error) {
        next(error);
    }
};

const deleteCategory = async (req, res, next) => {
    try {
        await prisma.wasteCategory.delete({ where: { id: parseInt(req.params.id) } });
        res.json({ success: true, message: 'Category deleted.' });
    } catch (error) {
        next(error);
    }
};

// ─── REWARDS ──────────────────────────────────────────────────────────────────
const rewardSchema = z.object({
    name: z.string().min(1),
    category: z.enum(['cash', 'pulsa', 'voucher_belanja', 'sembako']),
    points_cost: z.number().int().positive(),
    image: z.string().optional(),
    digiflazz_sku: z.string().optional(),
    stock: z.number().int().default(-1),
    is_active: z.boolean().default(true),
    description: z.string().optional(),
});

const createReward = async (req, res, next) => {
    try {
        const data = rewardSchema.parse(req.body);
        const reward = await prisma.reward.create({ data });
        res.status(201).json({ success: true, message: 'Reward created.', data: { reward } });
    } catch (error) {
        next(error);
    }
};

const updateReward = async (req, res, next) => {
    try {
        const data = rewardSchema.partial().parse(req.body);
        const reward = await prisma.reward.update({
            where: { id: parseInt(req.params.id) },
            data,
        });
        res.json({ success: true, message: 'Reward updated.', data: { reward } });
    } catch (error) {
        next(error);
    }
};

const deleteReward = async (req, res, next) => {
    try {
        await prisma.reward.update({
            where: { id: parseInt(req.params.id) },
            data: { is_active: false },
        });
        res.json({ success: true, message: 'Reward deactivated.' });
    } catch (error) {
        next(error);
    }
};

const getAllRewards = async (req, res, next) => {
    try {
        const rewards = await prisma.reward.findMany({
            orderBy: [{ category: 'asc' }, { points_cost: 'asc' }],
        });
        res.json({ success: true, data: { rewards } });
    } catch (error) {
        next(error);
    }
};

// ─── DEPOSITS ─────────────────────────────────────────────────────────────────
const getAllDeposits = async (req, res, next) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        const [deposits, total] = await Promise.all([
            prisma.wasteDeposit.findMany({
                include: {
                    user: { select: { id: true, name: true, email: true } },
                    admin: { select: { id: true, name: true } },
                    depositItems: { include: { category: true } },
                },
                orderBy: { created_at: 'desc' },
                skip,
                take: limit,
            }),
            prisma.wasteDeposit.count(),
        ]);

        res.json({
            success: true,
            data: { deposits, pagination: { page, limit, total, totalPages: Math.ceil(total / limit) } },
        });
    } catch (error) {
        next(error);
    }
};

// ─── REDEEMS ──────────────────────────────────────────────────────────────────
const getAllRedeems = async (req, res, next) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;
        const { status } = req.query;

        const where = status ? { status } : {};

        const [redeems, total] = await Promise.all([
            prisma.redeem.findMany({
                where,
                include: {
                    user: { select: { id: true, name: true, email: true, phone_number: true } },
                    reward: true,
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

const updateRedeemStatus = async (req, res, next) => {
    try {
        const updateSchema = z.object({
            status: z.enum(['approved', 'rejected', 'completed']),
            notes: z.string().optional(),
        });

        const { status, notes } = updateSchema.parse(req.body);
        const redeemId = parseInt(req.params.id);

        const existingRedeem = await prisma.redeem.findUnique({
            where: { id: redeemId },
            include: { reward: true, user: true },
        });

        if (!existingRedeem) {
            return res.status(404).json({ success: false, message: 'Redeem not found.' });
        }

        // If rejecting, refund points
        if (status === 'rejected' && existingRedeem.status !== 'rejected') {
            await prisma.$transaction(async (tx) => {
                await tx.user.update({
                    where: { id: existingRedeem.user_id },
                    data: { points_balance: { increment: existingRedeem.reward.points_cost } },
                });

                await tx.pointTransaction.create({
                    data: {
                        user_id: existingRedeem.user_id,
                        type: 'credit',
                        amount: existingRedeem.reward.points_cost,
                        description: `Refund penukaran ditolak: ${existingRedeem.reward.name}`,
                        reference_id: String(existingRedeem.id),
                    },
                });

                await tx.redeem.update({
                    where: { id: redeemId },
                    data: { status, notes: notes || null },
                });
            });
        } else {
            await prisma.redeem.update({
                where: { id: redeemId },
                data: { status, notes: notes || null },
            });
        }

        const updatedRedeem = await prisma.redeem.findUnique({
            where: { id: redeemId },
            include: { reward: true, user: { select: { id: true, name: true, email: true } } },
        });

        res.json({ success: true, message: `Redeem status updated to ${status}.`, data: { redeem: updatedRedeem } });
    } catch (error) {
        next(error);
    }
};

// ─── USERS ────────────────────────────────────────────────────────────────────
const getAllUsers = async (req, res, next) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        const [users, total] = await Promise.all([
            prisma.user.findMany({
                where: { role: 'member' },
                select: { id: true, name: true, email: true, phone_number: true, points_balance: true, created_at: true },
                orderBy: { created_at: 'desc' },
                skip,
                take: limit,
            }),
            prisma.user.count({ where: { role: 'member' } }),
        ]);

        res.json({
            success: true,
            data: { users, pagination: { page, limit, total, totalPages: Math.ceil(total / limit) } },
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getStats,
    createCategory,
    updateCategory,
    deleteCategory,
    createReward,
    updateReward,
    deleteReward,
    getAllRewards,
    getAllDeposits,
    getAllRedeems,
    updateRedeemStatus,
    getAllUsers,
};
