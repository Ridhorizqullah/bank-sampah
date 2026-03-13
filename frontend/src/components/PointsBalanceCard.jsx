'use client';

import { usePointsStore } from '@/store/pointsStore';
import { useEffect } from 'react';
import { Coins, TrendingUp } from 'lucide-react';

export default function PointsBalanceCard() {
    const { balance, fetchBalance, isLoading } = usePointsStore();

    useEffect(() => {
        fetchBalance();
    }, [fetchBalance]);

    return (
        <div className="bg-gradient-to-br from-green-500 to-green-700 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
            {/* Decorative circles */}
            <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 right-10 -mb-8 w-24 h-24 bg-white opacity-10 rounded-full blur-xl"></div>

            <div className="relative z-10">
                <div className="flex items-center gap-2 text-green-100 mb-2 font-medium">
                    <Coins size={20} />
                    <h2>Total Poin Tersedia</h2>
                </div>

                {isLoading ? (
                    <div className="h-10 w-32 bg-green-400/50 rounded animate-pulse mt-1 mb-2"></div>
                ) : (
                    <div className="text-4xl font-bold mb-4">
                        {balance.toLocaleString('id-ID')} <span className="text-xl font-normal text-green-200">pts</span>
                    </div>
                )}

                <div className="inline-flex items-center gap-1.5 text-xs font-medium bg-white/20 px-2.5 py-1 rounded-full backdrop-blur-sm">
                    <TrendingUp size={14} />
                    <span>Terus kumpulkan sampah untuk ditukar</span>
                </div>
            </div>
        </div>
    );
}
