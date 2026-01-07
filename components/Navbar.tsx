"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 z-50 w-full transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm' : 'bg-transparent'}`}>
            <div className="max-w-[1400px] mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 group">
                    <span className="material-symbols-outlined text-2xl group-hover:rotate-90 transition-transform duration-500">grid_view</span>
                    <span className="text-lg font-bold tracking-[0.05em] uppercase">Archi Studio</span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-10">
                    <Link href="/portfolio" className="text-sm font-medium hover-underline-animation opacity-80 hover:opacity-100">Portfolio</Link>
                    <Link href="/#services" className="text-sm font-medium hover-underline-animation opacity-80 hover:opacity-100">Services</Link>
                    <Link href="/philosophy" className="text-sm font-medium hover-underline-animation opacity-80 hover:opacity-100">Philosophy</Link>
                    <Link href="/contact" className="text-sm font-medium hover-underline-animation opacity-80 hover:opacity-100">Contact</Link>
                </div>

                {/* CTA */}
                <Link href="/contact" className="hidden md:flex bg-primary text-white text-xs font-bold uppercase tracking-widest px-6 py-3 rounded hover:bg-opacity-90 transition-opacity">
                    Start a Project
                </Link>

                {/* Mobile Menu Icon */}
                <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                    <span className="material-symbols-outlined">menu</span>
                </button>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-gray-100 p-6 flex flex-col gap-4 shadow-lg">
                    <Link href="/portfolio" className="text-sm font-medium" onClick={() => setMobileMenuOpen(false)}>Portfolio</Link>
                    <Link href="/#services" className="text-sm font-medium" onClick={() => setMobileMenuOpen(false)}>Services</Link>
                    <Link href="/philosophy" className="text-sm font-medium" onClick={() => setMobileMenuOpen(false)}>Philosophy</Link>
                    <Link href="/contact" className="text-sm font-medium" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
                    <hr className="border-gray-100" />
                    <Link href="/contact" className="text-center bg-primary text-white text-xs font-bold uppercase tracking-widest px-6 py-3 rounded" onClick={() => setMobileMenuOpen(false)}>
                        Start a Project
                    </Link>
                </div>
            )}
        </nav>
    );
}
