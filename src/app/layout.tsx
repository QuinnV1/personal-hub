import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { AppProvider } from '@/context/AppContext';

const inter = Inter({ subsets: ['latin', 'cyrillic'] });

export const metadata: Metadata = {
  title: 'Личный календарь и новости',
  description: 'Персональный кабинет с привычками, календарём, развлечениями и адаптивной лентой новостей',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={`${inter.className} bg-slate-100 text-slate-900 antialiased min-h-screen`}>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}