import type { Metadata } from 'next';
import { Inter, Manrope } from 'next/font/google';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Archi Studio - Architecture Portfolio',
  description: 'Designing Spaces That Breathe. Creating timeless environments through light, void, and material honesty.',
  keywords: ['Architecture', 'Interior Design', 'Minimalist', 'Next.js Portfolio'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="light">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className={`${inter.variable} ${manrope.variable} font-display antialiased selection:bg-gray-200 selection:text-black`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
