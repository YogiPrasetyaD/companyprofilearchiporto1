import Link from 'next/link';
import React from 'react';

export default function Footer() {
    return (
        <footer className="bg-white pt-20 pb-10 border-t border-gray-100">
            <div className="max-w-[1400px] mx-auto px-6 md:px-12">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 mb-20">
                    <div className="max-w-xs">
                        <Link href="/" className="text-2xl font-bold tracking-[0.05em] uppercase block mb-6">Archi Studio</Link>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            A multidisciplinary architecture and design studio based in New York, focused on creating spaces that breathe.
                        </p>
                    </div>
                    <div className="flex gap-8 md:gap-16">
                        <div className="flex flex-col gap-4">
                            <span className="text-xs font-bold text-gray-900 uppercase tracking-widest">Sitemap</span>
                            <Link href="/portfolio" className="text-sm text-gray-500 hover:text-primary transition-colors">Portfolio</Link>
                            <Link href="/#services" className="text-sm text-gray-500 hover:text-primary transition-colors">Services</Link>
                            <Link href="/philosophy" className="text-sm text-gray-500 hover:text-primary transition-colors">About</Link>
                            <Link href="/contact" className="text-sm text-gray-500 hover:text-primary transition-colors">Contact</Link>
                        </div>
                        <div className="flex flex-col gap-4">
                            <span className="text-xs font-bold text-gray-900 uppercase tracking-widest">Social</span>
                            <a href="#" className="text-sm text-gray-500 hover:text-primary transition-colors">Instagram</a>
                            <a href="#" className="text-sm text-gray-500 hover:text-primary transition-colors">LinkedIn</a>
                            <a href="#" className="text-sm text-gray-500 hover:text-primary transition-colors">Pinterest</a>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-100 text-xs text-gray-400">
                    <p>© 2024 Archi Studio. All rights reserved.</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
