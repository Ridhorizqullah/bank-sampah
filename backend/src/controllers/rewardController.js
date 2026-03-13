const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const listRewards = async (req, res, next) => {
    try {
        const { category } = req.query;
        const where = { is_active: true };
        if (category) where.category = category;

        const rewards = await prisma.reward.findMany({
            where,
            orderBy: [{ category: 'asc' }, { points_cost: 'asc' }],
        });

        res.json({ success: true, data: { rewards } });
    } catch (error) {
        next(error);
    }
};

const getReward = async (req, res, next) => {
    try {
        const reward = await prisma.reward.findUnique({
            where: { id: parseInt(req.params.id) },
        });
        if (!reward) {
            return res.status(404).json({ success: false, message: 'Reward not found.' });
        }
        res.json({ success: true, data: { reward } });
    } catch (error) {
        next(error);
    }
};

module.exports = { listRewards, getReward };
