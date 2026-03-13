const { z } = require('zod');
const { PrismaClient } = require('@prisma/client');
const { addPoints } = require('../services/pointService');

const prisma = new PrismaClient();

const getCategories = async (req, res, next) => {
    try {
        const categories = await prisma.wasteCategory.findMany({
            orderBy: { name: 'asc' },
        });
        res.json({ success: true, data: { categories } });
    } catch (error) {
        next(error);
    }
};

const createDepositSchema = z.object({
    user_id: z.number().int().positive(),
    notes: z.string().optional(),
    items: z.array(z.object({
        category_id: z.number().int().positive(),
        weight: z.number().positive('Weight must be positive'),
    })).min(1, 'At least one item is required'),
});

const createDeposit = async (req, res, next) => {
    try {
        const data = createDepositSchema.parse(req.body);

        // Verify user exists
        const user = await prisma.user.findUnique({ where: { id: data.user_id } });
        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found.' });
        }

        // Fetch all categories to get points_per_kg
        const categoryIds = data.items.map((i) => i.category_id);
        const categories = await prisma.wasteCategory.findMany({
            where: { id: { in: categoryIds } },
        });

        const categoryMap = {};
        categories.forEach((c) => { categoryMap[c.id] = c; });

        // Validate all categories exist
        for (const item of data.items) {
            if (!categoryMap[item.category_id]) {
                return res.status(404).json({ success: false, message: `Category with id ${item.category_id} not found.` });
            }
        }

        // Calculate points for each item
        const itemsWithPoints = data.items.map((item) => {
            const category = categoryMap[item.category_id];
            const points = Math.floor(item.weight * category.points_per_kg);
            return { ...item, points };
        });

        const totalPoints = itemsWithPoints.reduce((sum, i) => sum + i.points, 0);

        // Use DB transaction
        const deposit = await prisma.$transaction(async (tx) => {
            const dep = await tx.wasteDeposit.create({
                data: {
                    user_id: data.user_id,
                    admin_id: req.user.id,
                    total_points: totalPoints,
                    notes: data.notes || null,
                    depositItems: {
                        create: itemsWithPoints.map((item) => ({
                            category_id: item.category_id,
                            weight: item.weight,
                            points: item.points,
                        })),
                    },
                },
                include: {
                    depositItems: { include: { category: true } },
                    user: { select: { id: true, name: true, email: true } },
                },
            });

            // Add points to user
            await tx.user.update({
                where: { id: data.user_id },
                data: { points_balance: { increment: totalPoints } },
            });

            // Create point transaction record
            await tx.pointTransaction.create({
                data: {
                    user_id: data.user_id,
                    type: 'credit',
                    amount: totalPoints,
                    description: `Setoran sampah - ${dep.depositItems.map((i) => i.category.name).join(', ')}`,
                    reference_id: String(dep.id),
                },
            });

            return dep;
        });

        res.status(201).json({ success: true, message: 'Deposit created successfully.', data: { deposit } });
    } catch (error) {
        next(error);
    }
};

const getUserDeposits = async (req, res, next) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        const userId = req.user.role === 'admin' && req.query.user_id
            ? parseInt(req.query.user_id)
            : req.user.id;

        const [deposits, total] = await Promise.all([
            prisma.wasteDeposit.findMany({
                where: { user_id: userId },
                include: {
                    depositItems: { include: { category: true } },
                    admin: { select: { id: true, name: true } },
                },
                orderBy: { created_at: 'desc' },
                skip,
                take: limit,
            }),
            prisma.wasteDeposit.count({ where: { user_id: userId } }),
        ]);

        res.json({
            success: true,
            data: { deposits, pagination: { page, limit, total, totalPages: Math.ceil(total / limit) } },
        });
    } catch (error) {
        next(error);
    }
};

module.exports = { getCategories, createDeposit, getUserDeposits };
