import React from 'react';
import Link from 'next/link';
import PortfolioList from '@/components/PortfolioList';

import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Portfolio - Archi Studio',
    description: 'A curated selection of architectural works exploring space, light, and material honesty.',
};

export default function Portfolio() {
    return (
        <main className="bg-white dark:bg-background-dark text-text-main dark:text-white font-manrope pt-32 pb-20 fade-in-up">
            {/* Portfolio Header Section */}
            <section className="max-w-[1440px] mx-auto px-6 md:px-12 mb-24 md:mb-20">
                <div className="flex flex-col gap-6 md:gap-12">
                    <div className="w-12 h-[2px] bg-port-primary"></div>
                    <h1 className="text-6xl md:text-9xl font-light tracking-tighter text-text-main dark:text-white leading-[0.85]">
                        PORTFOLIO
                    </h1>
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-t border-gray-200 dark:border-gray-800 pt-6">
                        <p className="text-lg md:text-xl font-light text-port-text-muted max-w-md leading-relaxed">
                            A curated selection of architectural works exploring space, light, and material honesty.
                        </p>
                        <span className="font-mono text-xs text-port-text-muted uppercase tracking-widest">Selected Works 2024 — 2026</span>
                    </div>
                </div>
            </section>

            {/* Interactive Portfolio List */}
            <section className="max-w-[1440px] mx-auto px-6 md:px-12 mb-32">
                <PortfolioList />
            </section>

            {/* Navigation Footer */}
            <section className="max-w-[1440px] mx-auto px-6 md:px-12 mb-20 border-t border-gray-200 dark:border-gray-800 pt-20">
                <div className="flex flex-col md:flex-row justify-between items-center gap-12">
                    <Link href="/philosophy" className="group flex flex-col items-center md:items-start gap-2">
                        <span className="text-xs text-port-text-muted font-mono uppercase tracking-widest">Previous</span>
                        <span className="text-2xl font-light group-hover:text-port-primary transition-colors">Studio Profile</span>
                    </Link>
                    <div className="h-px w-24 bg-gray-200 dark:bg-gray-800 md:hidden"></div>
                    <Link href="/contact" className="group flex flex-col items-center md:items-end gap-2 text-right">
                        <span className="text-xs text-port-text-muted font-mono uppercase tracking-widest">Next</span>
                        <span className="text-2xl font-light group-hover:text-port-primary transition-colors">Contact Us</span>
                    </Link>
                </div>
            </section>
        </main>
    );
}
