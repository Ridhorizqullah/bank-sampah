'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import { Loader2 } from 'lucide-react';

export default function DashboardLayout({ children }) {
    const { isAuthenticated, fetchProfile } = useAuthStore();
    const router = useRouter();
    const pathname = usePathname();
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        const init = async () => {
            if (!isAuthenticated && !pathname.includes('/login')) {
                router.push('/login');
                return;
            }
            if (isAuthenticated) {
                try {
                    await fetchProfile();
                } catch (error) {
                    // handled by axios interceptor if 401
                }
            }
            setIsReady(true);
        };
        init();
    }, [isAuthenticated, router, pathname, fetchProfile]);

    if (!isReady) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <Loader2 className="w-10 h-10 animate-spin text-green-600" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Navbar />
            <div className="flex flex-1 max-w-7xl mx-auto w-full">
                <Sidebar />
                <main className="flex-1 p-6 md:p-8 w-full max-w-full overflow-x-hidden">
                    {children}
                </main>
            </div>
        </div>
    );
}
