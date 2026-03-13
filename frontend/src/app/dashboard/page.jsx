'use client';

import DashboardLayout from '@/components/DashboardLayout';
import PointsBalanceCard from '@/components/PointsBalanceCard';
import { useAuthStore } from '@/store/authStore';
import Link from 'next/link';
import { ArrowRight, Gift, History } from 'lucide-react';

export default function DashboardPage() {
    const { user } = useAuthStore();

    return (
        <DashboardLayout>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900 mb-1">
                    Selamat Datang, {user?.name}!
                </h1>
                <p className="text-gray-600">
                    Ikhtisar aktivitas dan saldo poin Anda.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                <div className="lg:col-span-1">
                    <PointsBalanceCard />
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm flex flex-col justify-center gap-4">
                    <h2 className="font-semibold text-gray-800 mb-2">Aksi Cepat</h2>
                    <Link
                        href="/rewards"
                        className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-green-200 hover:bg-green-50 transition-colors group"
                    >
                        <div className="flex items-center gap-3 text-gray-700 group-hover:text-green-700">
                            <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                                <Gift size={20} />
                            </div>
                            <span className="font-medium">Tukar Hadiah</span>
                        </div>
                        <ArrowRight size={18} className="text-gray-400 group-hover:text-green-600" />
                    </Link>

                    <Link
                        href="/redeem-history"
                        className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-blue-200 hover:bg-blue-50 transition-colors group"
                    >
                        <div className="flex items-center gap-3 text-gray-700 group-hover:text-blue-700">
                            <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                                <History size={20} />
                            </div>
                            <span className="font-medium">Riwayat Penukaran</span>
                        </div>
                        <ArrowRight size={18} className="text-gray-400 group-hover:text-blue-600" />
                    </Link>
                </div>
            </div>

        </DashboardLayout>
    );
}
