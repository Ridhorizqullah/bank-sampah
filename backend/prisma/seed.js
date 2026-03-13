const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Starting seed...');

    // ─── ADMIN USER ─────────────────────────────────────────────────────────────
    const adminPassword = await bcrypt.hash('admin123', 12);
    const admin = await prisma.user.upsert({
        where: { email: 'admin@banksampah.id' },
        update: {},
        create: {
            name: 'Admin Bank Sampah',
            email: 'admin@banksampah.id',
            password: adminPassword,
            phone_number: '081234567890',
            role: 'admin',
            points_balance: 0,
        },
    });
    console.log('✅ Admin user created:', admin.email);

    // ─── SAMPLE MEMBER ──────────────────────────────────────────────────────────
    const memberPassword = await bcrypt.hash('member123', 12);
    const member = await prisma.user.upsert({
        where: { email: 'budi@example.com' },
        update: {},
        create: {
            name: 'Budi Santoso',
            email: 'budi@example.com',
            password: memberPassword,
            phone_number: '082198765432',
            role: 'member',
            points_balance: 75000,
        },
    });
    console.log('✅ Sample member created:', member.email);

    // ─── WASTE CATEGORIES ───────────────────────────────────────────────────────
    const categories = await Promise.all([
        prisma.wasteCategory.upsert({
            where: { name: 'Plastik' },
            update: { points_per_kg: 2000 },
            create: { name: 'Plastik', points_per_kg: 2000, description: 'Botol plastik, kantong plastik, dan sejenisnya' },
        }),
        prisma.wasteCategory.upsert({
            where: { name: 'Kertas' },
            update: { points_per_kg: 1500 },
            create: { name: 'Kertas', points_per_kg: 1500, description: 'Koran, majalah, kardus, dan kertas bekas' },
        }),
        prisma.wasteCategory.upsert({
            where: { name: 'Aluminium' },
            update: { points_per_kg: 8000 },
            create: { name: 'Aluminium', points_per_kg: 8000, description: 'Kaleng minuman, peralatan aluminium bekas' },
        }),
        prisma.wasteCategory.upsert({
            where: { name: 'Kaca' },
            update: { points_per_kg: 1000 },
            create: { name: 'Kaca', points_per_kg: 1000, description: 'Botol kaca, pecahan kaca bersih' },
        }),
    ]);
    console.log('✅ Waste categories created:', categories.map((c) => c.name).join(', '));

    // ─── REWARDS ────────────────────────────────────────────────────────────────
    const rewardsData = [
        // — Cash Rewards —
        { name: 'Uang Tunai Rp 2.000', category: 'cash', points_cost: 2000, image: '/images/rewards/cash.png', description: 'Transfer ke rekening atau ambil langsung di kantor' },
        { name: 'Uang Tunai Rp 5.000', category: 'cash', points_cost: 5000, image: '/images/rewards/cash.png', description: 'Transfer ke rekening atau ambil langsung di kantor' },
        { name: 'Uang Tunai Rp 10.000', category: 'cash', points_cost: 10000, image: '/images/rewards/cash.png', description: 'Transfer ke rekening atau ambil langsung di kantor' },
        { name: 'Uang Tunai Rp 20.000', category: 'cash', points_cost: 20000, image: '/images/rewards/cash.png', description: 'Transfer ke rekening atau ambil langsung di kantor' },
        { name: 'Uang Tunai Rp 50.000', category: 'cash', points_cost: 50000, image: '/images/rewards/cash.png', description: 'Transfer ke rekening atau ambil langsung di kantor' },
        { name: 'Uang Tunai Rp 100.000', category: 'cash', points_cost: 100000, image: '/images/rewards/cash.png', description: 'Transfer ke rekening atau ambil langsung di kantor' },

        // — Phone Credit —
        { name: 'Voucher Pulsa 10 Ribu', category: 'pulsa', points_cost: 10000, image: '/images/rewards/pulsa.png', digiflazz_sku: 'PULSA10', description: 'Pulsa untuk semua operator' },
        { name: 'Voucher Pulsa 20 Ribu', category: 'pulsa', points_cost: 20000, image: '/images/rewards/pulsa.png', digiflazz_sku: 'PULSA20', description: 'Pulsa untuk semua operator' },
        { name: 'Voucher Pulsa 50 Ribu', category: 'pulsa', points_cost: 50000, image: '/images/rewards/pulsa.png', digiflazz_sku: 'PULSA50', description: 'Pulsa untuk semua operator' },

        // — Shopping Vouchers —
        { name: 'Voucher Belanja 50 Ribu', category: 'voucher_belanja', points_cost: 50000, image: '/images/rewards/voucher.png', digiflazz_sku: 'VOUCHER50', description: 'Voucher belanja minimarket & supermarket' },
        { name: 'Voucher Belanja 100 Ribu', category: 'voucher_belanja', points_cost: 100000, image: '/images/rewards/voucher.png', digiflazz_sku: 'VOUCHER100', description: 'Voucher belanja minimarket & supermarket' },

        // — Groceries —
        { name: 'Telur Ayam 1 kg', category: 'sembako', points_cost: 25000, image: '/images/rewards/telur.png', description: 'Telur ayam segar berkualitas' },
        { name: 'Minyak Goreng 1 L', category: 'sembako', points_cost: 15000, image: '/images/rewards/minyak.png', description: 'Minyak goreng premium 1 liter' },
        { name: 'Minyak Goreng 2 L', category: 'sembako', points_cost: 30000, image: '/images/rewards/minyak.png', description: 'Minyak goreng premium 2 liter' },
        { name: 'Gula Pasir 1 kg', category: 'sembako', points_cost: 15000, image: '/images/rewards/gula.png', description: 'Gula pasir putih 1 kg' },
    ];

    for (const reward of rewardsData) {
        await prisma.reward.upsert({
            where: {
                id: (await prisma.reward.findFirst({ where: { name: reward.name } }))?.id || 0,
            },
            update: reward,
            create: { ...reward, stock: -1, is_active: true },
        });
    }
    console.log('✅ Rewards seeded:', rewardsData.length, 'rewards');

    // ─── SAMPLE POINT TRANSACTIONS ──────────────────────────────────────────────
    const [plastic, paper] = categories;
    const deposit = await prisma.wasteDeposit.create({
        data: {
            user_id: member.id,
            admin_id: admin.id,
            total_points: 75000,
            notes: 'Setoran perdana',
            depositItems: {
                create: [
                    { category_id: plastic.id, weight: 10, points: 20000 },
                    { category_id: paper.id, weight: 30, points: 45000 },
                    { category_id: categories[2].id, weight: 1.25, points: 10000 },
                ],
            },
        },
    });

    await prisma.pointTransaction.create({
        data: {
            user_id: member.id,
            type: 'credit',
            amount: 75000,
            description: 'Setoran sampah - Plastik, Kertas, Aluminium',
            reference_id: String(deposit.id),
        },
    });

    console.log('✅ Sample deposit and point transaction created');
    console.log('\n🎉 Seed completed successfully!');
    console.log('\n📋 Login credentials:');
    console.log('   Admin: admin@banksampah.id / admin123');
    console.log('   Member: budi@example.com / member123');
}

main()
    .catch((e) => {
        console.error('❌ Seed error:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
