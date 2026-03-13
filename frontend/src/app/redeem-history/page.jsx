'use client';

import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { redeemService } from '@/services/redeemService';
import { Loader2, History, Package, Clock, CheckCircle2, XCircle } from 'lucide-react';
import toast from 'react-hot-toast';

export default function RedeemHistoryPage() {
    const [history, setHistory] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadHistory = async () => {
            try {
                const data = await redeemService.fetchHistory();
                setHistory(data);
            } catch (error) {
                toast.error('Gagal memuat riwayat penukaran');
                console.error(error);
            } finally {
                setIsLoading(false);
            }
        };
        loadHistory();
    }, []);

    const getStatusBadge = (status) => {
        switch (status) {
            case 'completed':
                return (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 border border-green-200">
                        <CheckCircle2 size={14} /> Berhasil
                    </span>
                );
            case 'pending':
                return (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700 border border-yellow-200">
                        <Clock size={14} /> Diproses
                    </span>
                );
            case 'rejected':
                return (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700 border border-red-200">
                        <XCircle size={14} /> Ditolak
                    </span>
                );
            default:
                return (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200">
                        {status}
                    </span>
                );
        }
    };

    return (
        <DashboardLayout>
            <div className="mb-8 flex items-center gap-3">
                <div className="p-2.5 bg-blue-100 text-blue-600 rounded-xl">
                    <History size={24} />
                </div>
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 mb-1">Riwayat Penukaran</h1>
                    <p className="text-gray-600">Daftar transaksi penukaran poin Anda.</p>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-gray-500 uppercase bg-gray-50 border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-4 font-semibold">Tanggal</th>
                                <th className="px-6 py-4 font-semibold">Hadiah</th>
                                <th className="px-6 py-4 font-semibold">Poin Digunakan</th>
                                <th className="px-6 py-4 font-semibold">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {isLoading ? (
                                <tr>
                                    <td colSpan="4" className="px-6 py-12 text-center">
                                        <Loader2 className="w-8 h-8 animate-spin text-green-600 mx-auto" />
                                        <p className="text-gray-500 mt-3 font-medium animate-pulse">Memuat riwayat...</p>
                                    </td>
                                </tr>
                            ) : history.length === 0 ? (
                                <tr>
                                    <td colSpan="4" className="px-6 py-16 text-center text-gray-500">
                                        <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                                        <p className="text-lg font-medium text-gray-900 mb-1">Belum ada riwayat</p>
                                        <p>Mulai tukarkan poin Anda dengan hadiah di katalog.</p>
                                    </td>
                                </tr>
                            ) : (
                                history.map((item) => (
                                    <tr key={item.id} className="hover:bg-gray-50/50 transition-colors group">
                                        <td className="px-6 py-4 whitespace-nowrap text-gray-600 font-medium">
                                            {new Date(item.created_at).toLocaleDateString('id-ID', {
                                                day: 'numeric',
                                                month: 'short',
                                                year: 'numeric',
                                                hour: '2-digit',
                                                minute: '2-digit'
                                            })}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="font-semibold text-gray-900 group-hover:text-green-700 transition-colors">
                                                {item.reward.name}
                                            </div>
                                            <div className="text-xs text-gray-500 mt-0.5 capitalize">
                                                {item.reward.category.replace('_', ' ')}
                                                {item.phone_number && ` • ${item.phone_number}`}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="font-bold text-red-500 bg-red-50 px-2 py-1 rounded">
                                                -{item.reward.points_cost.toLocaleString('id-ID')}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {getStatusBadge(item.status)}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </DashboardLayout>
    );
}
