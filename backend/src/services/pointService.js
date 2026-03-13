const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const pointService = {
    calculatePoints: (itemWeight) => {
        // This could also fetch dynamically from WasteCategory.points_per_kg
        return 0; // The actual calculation is done in wasteController
    },

    addPoints: async (tx, userId, points, description) => {
        // Update user balance
        await tx.user.update({
            where: { id: userId },
            data: { points_balance: { increment: points } },
        });

        // Create credit transaction record
        return await tx.pointTransaction.create({
            data: {
                user_id: userId,
                amount: points,
                type: 'credit',
                description,
            },
        });
    },

    deductPoints: async (tx, userId, points, description) => {
        // Determine if user has enough balance
        const user = await tx.user.findUnique({ where: { id: userId } });
        if (user.points_balance < points) {
            throw new Error(`Insufficient points. Balance: ${user.points_balance}, Required: ${points}`);
        }

        // Update user balance
        await tx.user.update({
            where: { id: userId },
            data: { points_balance: { decrement: points } },
        });

        // Create debit transaction record
        return await tx.pointTransaction.create({
            data: {
                user_id: userId,
                amount: points,
                type: 'debit',
                description,
            },
        });
    },
};

module.exports = pointService;
