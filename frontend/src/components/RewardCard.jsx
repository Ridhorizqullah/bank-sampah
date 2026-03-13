'use client';

import { useState } from 'react';
import { Gift, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { redeemService } from '@/services/redeemService';
import { usePointsStore } from '@/store/pointsStore';

export default function RewardCard({ reward }) {
    const [isRedeeming, setIsRedeeming] = useState(false);
    const { fetchBalance, balance } = usePointsStore();

    const handleRedeem = async () => {
        if (balance < reward.points_cost) {
            toast.error('Poin tidak mencukupi untuk menukar hadiah ini.');
            return;
        }

        // Require phone number for digital rewards (pulsa, voucher)
        let phoneNumber = null;
        if (['pulsa', 'voucher_belanja'].includes(reward.category)) {
            phoneNumber = window.prompt('Masukkan nomor handphone tujuan:');
            if (!phoneNumber) return; // cancelled
        }

        if (window.confirm(`Tukar ${reward.points_cost} poin dengan ${reward.name}?`)) {
            setIsRedeeming(true);
            try {
                await redeemService.redeemReward({
                    reward_id: reward.id,
                    phone_number: phoneNumber,
                });

                toast.success(`Berhasil menukar hadiah: ${reward.name}`);
                // Refresh points balance
                await fetchBalance();
            } catch (error) {
                const msg = error.response?.data?.message || 'Gagal menukar hadiah';
                toast.error(msg);
            } finally {
                setIsRedeeming(false);
            }
        }
    };

    return (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow group flex flex-col h-full">
            <div className="h-40 bg-gray-100 flex items-center justify-center p-4 relative overflow-hidden">
                {/* Placeholder image representation based on category */}
                {reward.image ? (
                    // Use absolute path pattern to ensure image covers the container
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                        src={reward.image}
                        alt={reward.name}
                        className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-300"
                        onError={(e) => { e.target.style.display = 'none'; }}
                    />
                ) : (
                    <Gift className="text-gray-300 w-16 h-16" />
                )}

                {/* Category badge */}
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded text-xs font-semibold text-gray-700 shadow-sm capitalize">
                    {reward.category.replace('_', ' ')}
                </div>
            </div>

            <div className="p-4 flex flex-col flex-grow">
                <h3 className="font-semibold text-gray-800 text-lg mb-1">{reward.name}</h3>
                {reward.description && (
                    <p className="text-gray-500 text-sm mb-4 line-clamp-2 leading-snug">{reward.description}</p>
                )}

                <div className="mt-auto flex items-center justify-between">
                    <div className="font-bold text-green-600">
                        {reward.points_cost.toLocaleString('id-ID')} pts
                    </div>

                    <button
                        onClick={handleRedeem}
                        disabled={isRedeeming || !reward.is_active || reward.stock === 0}
                        className={`
              flex items-center justify-center w-10 h-10 rounded-full transition-colors
              ${isRedeeming || !reward.is_active || reward.stock === 0
                                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                : 'bg-green-100 text-green-600 hover:bg-green-600 hover:text-white'
                            }
            `}
                        title="Tukar Poin"
                    >
                        {isRedeeming ? <Loader2 size={18} className="animate-spin" /> : <Gift size={18} />}
                    </button>
                </div>
            </div>
        </div>
    );
}
