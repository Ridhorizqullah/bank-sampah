'use client';

import Link from 'next/link';
import { ArrowRight, Leaf, ShieldCheck, Gift, Recycle } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';

export default function Home() {
    const { isAuthenticated } = useAuthStore();

    return (
        <div className="min-h-screen bg-white font-sans text-slate-800">
            {/* Navigation */}
            <nav className="border-b border-slate-100 bg-white/80 backdrop-blur-md fixed w-full z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center gap-2">
                            <div className="h-8 w-8 bg-green-500 rounded-lg flex items-center justify-center">
                                <Leaf className="h-5 w-5 text-white" />
                            </div>
                            <span className="text-xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                                Bank Sampah Digital
                            </span>
                        </div>

                        <div className="flex items-center gap-4">
                            {isAuthenticated ? (
                                <Link
                                    href="/dashboard"
                                    className="px-5 py-2 text-sm font-medium text-white bg-green-600 rounded-full hover:bg-green-700 transition-colors"
                                >
                                    Ke Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href="/login"
                                        className="px-5 py-2 text-sm font-medium text-slate-600 hover:text-green-600 transition-colors"
                                    >
                                        Masuk
                                    </Link>
                                    <Link
                                        href="/register"
                                        className="px-5 py-2 text-sm font-medium text-white bg-green-600 rounded-full hover:bg-green-700 transition-colors shadow-sm shadow-green-200"
                                    >
                                        Daftar Sekarang
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <div className="flex flex-col lg:flex-row items-center gap-12">
                    <div className="flex-1 text-center lg:text-left">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 border border-green-100 text-green-700 text-sm font-medium mb-6">
                            <span className="flex h-2 w-2 rounded-full bg-green-500"></span>
                            Platform Daur Ulang Modern
                        </div>
                        <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 mb-6 leading-tight">
                            Ubah Sampahmu <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-500">
                                Jadi Berkah
                            </span>
                        </h1>
                        <p className="text-lg text-slate-500 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                            Bergabunglah dengan ribuan masyarakat yang peduli lingkungan. Setor sampah, kumpulkan poin, dan tukarkan dengan pulsa, uang tunai, atau sembako untuk kebutuhan sehari-hari.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                            <Link
                                href={isAuthenticated ? "/dashboard" : "/login"}
                                className="w-full sm:w-auto px-8 py-3.5 text-base font-semibold text-white bg-green-600 rounded-full hover:bg-green-700 transition-all shadow-lg shadow-green-600/20 hover:shadow-green-600/30 flex items-center justify-center gap-2"
                            >
                                Mulai Menabung
                                <ArrowRight className="h-5 w-5" />
                            </Link>
                            <a
                                href="#features"
                                className="w-full sm:w-auto px-8 py-3.5 text-base font-semibold text-slate-700 bg-white border border-slate-200 rounded-full hover:bg-slate-50 hover:border-slate-300 transition-all flex items-center justify-center"
                            >
                                Pelajari Lebih Lanjut
                            </a>
                        </div>
                    </div>

                    <div className="flex-1 relative w-full max-w-lg lg:max-w-none">
                        <div className="absolute inset-0 bg-gradient-to-tr from-green-100 to-emerald-50 rounded-3xl transform rotate-3 scale-105 -z-10"></div>
                        <div className="bg-white p-2 rounded-3xl shadow-xl border border-slate-100 backdrop-blur-sm">
                            <div className="aspect-[4/3] rounded-2xl bg-slate-100 overflow-hidden relative flex items-center justify-center">
                                {/* Visual Placeholder for a nice environmental vector image or app preview */}
                                <div className="absolute inset-0 bg-gradient-to-br from-green-500 to-emerald-700 opacity-10"></div>
                                <div className="text-center p-8">
                                    <Recycle className="h-24 w-24 text-green-500 mx-auto mb-4 opacity-80" />
                                    <div className="h-4 w-48 bg-slate-200 rounded mx-auto mb-3"></div>
                                    <div className="h-4 w-32 bg-slate-200 rounded mx-auto"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Detailed Features Section */}
            <section id="features" className="py-24 bg-slate-50 border-t border-slate-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-20">
                        <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">Penjelasan Fitur Utama</h2>
                        <p className="text-lg text-slate-500 max-w-2xl mx-auto">Sistem cerdas di balik Bank Sampah Digital yang memastikan bahwa perjalanan daur ulang Anda praktis, aman, dan menguntungkan.</p>
                    </div>

                    <div className="space-y-24">
                        {/* Detail 1: Setor Mudah */}
                        <div className="flex flex-col md:flex-row items-center gap-12">
                            <div className="flex-1">
                                <div className="h-16 w-16 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mb-6">
                                    <Recycle className="h-8 w-8" />
                                </div>
                                <h3 className="text-3xl font-bold text-slate-900 mb-4">Setor Mudah tanpa Kertas</h3>
                                <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                                    Kumpulkan sampah bernilai ekonomi dari rumah Anda seperti plastik, besi, kardus, atau kaleng aluminium. Cukup bawa ke lokasi penimbangan kami dan biarkan Admin yang mengecek spesifikasinya.
                                </p>
                                <ul className="space-y-4">
                                    <li className="flex items-start gap-4 text-slate-700">
                                        <div className="flex-shrink-0 mt-1 h-6 w-6 bg-green-50 text-green-600 rounded-full flex items-center justify-center text-sm font-bold border border-green-200">1</div>
                                        <p>Bawa dan serahkan sampah kepada Admin penimbangan.</p>
                                    </li>
                                    <li className="flex items-start gap-4 text-slate-700">
                                        <div className="flex-shrink-0 mt-1 h-6 w-6 bg-green-50 text-green-600 rounded-full flex items-center justify-center text-sm font-bold border border-green-200">2</div>
                                        <p>Admin menginput kategori & berat ke sistem canggih kami.</p>
                                    </li>
                                </ul>
                            </div>
                            <div className="flex-1 w-full bg-white p-6 md:p-10 rounded-3xl shadow-lg border border-slate-100 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-green-50 rounded-bl-[100px] pointer-events-none"></div>
                                <div className="space-y-5 relative z-10">
                                    <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                                        <div className="font-semibold text-slate-800">Form Deposit (Simulasi Admin)</div>
                                    </div>
                                    <div className="space-y-3">
                                        <div className="h-10 bg-slate-50 rounded-lg flex items-center px-4 border border-slate-100"><span className="text-sm text-slate-400">Pilih Member: <span className="text-slate-700">Budi Santoso</span></span></div>
                                        <div className="h-10 bg-slate-50 rounded-lg flex items-center px-4 border border-slate-100"><span className="text-sm text-slate-400">Kategori: <span className="text-slate-700">Kardus / Kertas</span></span></div>
                                        <div className="flex gap-3">
                                            <div className="h-10 w-2/3 bg-slate-50 rounded-lg flex items-center px-4 border border-slate-100"><span className="text-sm text-slate-400">Berat: <span className="text-slate-700">5.5</span></span></div>
                                            <div className="h-10 w-1/3 bg-green-100 rounded-lg flex items-center justify-center font-bold text-green-700 text-sm">Kg</div>
                                        </div>
                                        <div className="h-12 bg-green-600 rounded-lg flex items-center justify-center text-white font-medium mt-2">Setor Sampah!</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Detail 2: Saldo Transparan */}
                        <div className="flex flex-col md:flex-row-reverse items-center gap-12">
                            <div className="flex-1">
                                <div className="h-16 w-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                                    <ShieldCheck className="h-8 w-8" />
                                </div>
                                <h3 className="text-3xl font-bold text-slate-900 mb-4">Saldo Transparan & Akurat</h3>
                                <p className="text-lg text-slate-600 leading-relaxed">
                                    Setiap 1 Gram sampah yang disetor akan otomatis dikalikan dengan harga per-kilo yang ter-update di sistem. Nilai tukar ini akan secara real-time langsung ditambahkan ke E-Wallet atau Saldo Profil Anda.
                                    <br /><br />
                                    Anda tidak perlu lagi membawa buku tabungan manual. Semua catatan uang masuk (kredit) dan ditarik (debit) tercatat abadi dan dapat Anda unduh laporannya di riwayat penukaran Dashboard Anda kapan pun diperlukan.
                                </p>
                            </div>
                            <div className="flex-1 w-full bg-slate-900 p-8 md:p-10 rounded-3xl shadow-2xl relative overflow-hidden">
                                <div className="absolute -left-10 -bottom-10 h-40 w-40 bg-emerald-500 rounded-full blur-3xl opacity-20"></div>
                                <div className="text-slate-400 text-sm mb-2">Total Saldo Member</div>
                                <div className="text-4xl lg:text-5xl font-extrabold text-white mb-8 tracking-tight">Rp 85.000</div>
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center bg-slate-800/80 p-4 rounded-xl border border-slate-700/50 backdrop-blur-sm">
                                        <div>
                                            <div className="text-white text-sm font-medium">Setoran Plastik & Besi</div>
                                            <div className="text-slate-400 text-xs mt-1">Hari Ini, 09:12 WIB</div>
                                        </div>
                                        <div className="text-emerald-400 font-bold">+ Rp 45.000</div>
                                    </div>
                                    <div className="flex justify-between items-center bg-slate-800/80 p-4 rounded-xl border border-slate-700/50 backdrop-blur-sm">
                                        <div>
                                            <div className="text-white text-sm font-medium">Tukar Pulsa Telkomsel</div>
                                            <div className="text-slate-400 text-xs mt-1">Kemarin, 14:30 WIB</div>
                                        </div>
                                        <div className="text-red-400 font-bold">- Rp 20.000</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Detail 3: Pilihan Hadiah */}
                        <div className="flex flex-col md:flex-row items-center gap-12">
                            <div className="flex-1">
                                <div className="h-16 w-16 bg-teal-100 text-teal-600 rounded-2xl flex items-center justify-center mb-6">
                                    <Gift className="h-8 w-8" />
                                </div>
                                <h3 className="text-3xl font-bold text-slate-900 mb-4">Ribuan Pilihan Hadiah</h3>
                                <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                                    Jangan biarkan uang deposit Anda terperangkap! Sistem ini meniadakan biaya admin sehingga saldo Poin murni bisa ditukar dengan pulsa seluler instan (ditenagai oleh Digiflazz) dalam hitungan detik. Atau jika saldo Anda berlimpah, ajukan pencairan tunai hingga beras langsung ke kasir (Admin) kami.
                                </p>
                            </div>
                            <div className="flex-1 w-full grid grid-cols-2 gap-4">
                                <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-100 flex flex-col items-center justify-center text-center transform transition duration-300 hover:scale-105 hover:shadow-xl">
                                    <div className="h-14 w-14 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mb-4 text-2xl">📱</div>
                                    <div className="font-bold text-slate-800">Beli Pulsa & Kuota</div>
                                    <div className="text-xs text-slate-500 mt-1">Otomatis / Real-Time</div>
                                </div>
                                <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-100 flex flex-col items-center justify-center text-center transform transition duration-300 hover:scale-105 hover:shadow-xl">
                                    <div className="h-14 w-14 bg-orange-50 text-orange-500 rounded-full flex items-center justify-center mb-4 text-2xl">🛒</div>
                                    <div className="font-bold text-slate-800">Paket Sembako</div>
                                    <div className="text-xs text-slate-500 mt-1">Tebus di Kantor Terdekat</div>
                                </div>
                                <div className="col-span-2 bg-gradient-to-r from-emerald-500 to-teal-500 p-6 rounded-2xl shadow-lg border border-transparent text-center transform transition duration-300 hover:scale-[1.02]">
                                    <div className="h-14 w-14 bg-white/20 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl backdrop-blur-md">💵</div>
                                    <div className="font-bold text-white text-lg">Cairkan Uang Tunai / Transfer Bank</div>
                                    <div className="text-sm text-emerald-100 mt-1">Penarikan fleksibel, bebas pajak tambahan</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-white border-t border-slate-100 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
                    <div className="flex items-center gap-2 mb-4">
                        <Leaf className="h-5 w-5 text-green-500" />
                        <span className="text-lg font-bold text-slate-900">Bank Sampah Digital</span>
                    </div>
                    <p className="text-slate-500 mb-6">Lingkungan Bersih, Masyarakat Sejahtera.</p>
                    <div className="text-sm text-slate-400">
                        &copy; {new Date().getFullYear()} Bank Sampah Digital. Seluruh hak cipta dilindungi.
                    </div>
                </div>
            </footer>
        </div>
    );
}
