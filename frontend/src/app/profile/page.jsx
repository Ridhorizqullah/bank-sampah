'use client';

import DashboardLayout from '@/components/DashboardLayout';
import { useAuthStore } from '@/store/authStore';
import { User, Mail, Phone, Calendar } from 'lucide-react';

export default function ProfilePage() {
    const { user } = useAuthStore();

    return (
        <DashboardLayout>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900 mb-1">Profil Saya</h1>
                <p className="text-gray-600">Detail akun dan informasi pribadi Anda.</p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm max-w-2xl">
                <div className="h-32 bg-gradient-to-r from-green-500 to-emerald-600 relative">
                    <div className="absolute -bottom-12 left-8">
                        <div className="w-24 h-24 bg-white rounded-2xl p-2 shadow-md">
                            <div className="w-full h-full bg-green-100 rounded-xl flex items-center justify-center">
                                <span className="text-4xl font-bold text-green-700">
                                    {user?.name?.charAt(0).toUpperCase() || 'U'}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="pt-16 pb-8 px-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">{user?.name}</h2>

                    <div className="space-y-6">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 border border-gray-200">
                                <Mail size={18} />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-500">Email Address</p>
                                <p className="font-medium text-gray-900">{user?.email}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 border border-gray-200">
                                <Phone size={18} />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-500">Nomor Telepon</p>
                                <p className="font-medium text-gray-900">{user?.phone_number || 'Belum diatur'}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 border border-gray-200">
                                <User size={18} />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-500">Peran Akun</p>
                                <p className="font-medium text-gray-900 capitalize">{user?.role}</p>
                            </div>
                        </div>

                        {user?.created_at && (
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 border border-gray-200">
                                    <Calendar size={18} />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-500">Bergabung Sejak</p>
                                    <p className="font-medium text-gray-900">
                                        {new Date(user.created_at).toLocaleDateString('id-ID', {
                                            day: 'numeric',
                                            month: 'long',
                                            year: 'numeric'
                                        })}
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
