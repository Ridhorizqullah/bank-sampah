'use client';

import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import RewardCard from '@/components/RewardCard';
import { rewardService } from '@/services/rewardService';
import { Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function RewardsPage() {
    const [rewards, setRewards] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadRewards = async () => {
            try {
                const data = await rewardService.fetchRewards();
                setRewards(data);
            } catch (error) {
                toast.error('Gagal memuat daftar hadiah');
                console.error(error);
            } finally {
                setIsLoading(false);
            }
        };
        loadRewards();
    }, []);

    // Group by category
    const groupedRewards = rewards.reduce((acc, curr) => {
        if (!acc[curr.category]) acc[curr.category] = [];
        acc[curr.category].push(curr);
        return acc;
    }, {});

    const categoryLabels = {
        cash: 'Uang Tunai',
        pulsa: 'Voucher Pulsa',
        voucher_belanja: 'Voucher Belanja',
        sembako: 'Sembako',
    };

    return (
        <DashboardLayout>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900 mb-1">Katalog Hadiah</h1>
                <p className="text-gray-600">
                    Tukarkan poin Anda dengan berbagai hadiah menarik.
                </p>
            </div>

            {isLoading ? (
                <div className="flex items-center justify-center py-20 flex-col gap-4">
                    <Loader2 className="w-10 h-10 animate-spin text-green-600" />
                    <p className="text-gray-500 font-medium animate-pulse">Memuat hadiah...</p>
                </div>
            ) : Object.keys(groupedRewards).length === 0 ? (
                <div className="text-center py-20 bg-white rounded-2xl border border-gray-200">
                    <p className="text-gray-500">Belum ada hadiah yang tersedia.</p>
                </div>
            ) : (
                <div className="space-y-12">
                    {Object.entries(groupedRewards).map(([category, items]) => (
                        <section key={category}>
                            <h2 className="text-xl font-bold text-gray-800 mb-4 border-b border-gray-200 pb-2 flex items-center gap-2">
                                <span className="w-2 h-6 bg-green-500 rounded-full inline-block"></span>
                                {categoryLabels[category] || category}
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {items.map((reward) => (
                                    <RewardCard key={reward.id} reward={reward} />
                                ))}
                            </div>
                        </section>
                    ))}
                </div>
            )}
        </DashboardLayout>
    );
}
