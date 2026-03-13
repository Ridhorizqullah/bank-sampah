import './globals.css';
import { Inter } from 'next/font/google';
import { Toaster } from 'react-hot-toast';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
    title: 'Digital Waste Bank',
    description: 'Dashboard for Waste Bank Management System',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className={`${inter.className} bg-slate-50 text-slate-900 antialiased`}>
                {children}
                <Toaster position="top-right" />
            </body>
        </html>
    );
}
