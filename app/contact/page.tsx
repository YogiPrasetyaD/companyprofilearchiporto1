
import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Contact - Archi Studio',
    description: 'Get in touch to discuss your next project.',
};

export default function Contact() {
    return (
        <main className="bg-white dark:bg-background-dark text-text-main dark:text-white pt-32 md:pt-48 pb-32 fade-in-up">
            <div className="max-w-[1440px] mx-auto px-6 md:px-12">

                {/* Header */}
                <div className="mb-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-end">
                    <p className="text-port-text-muted text-lg max-w-md pb-2">
                        Whether you have a specific project in mind or just want to explore possibilities, we are here to listen.
                    </p>
                    <h1 className="text-4xl md:text-6xl font-light leading-tight tracking-tight">
                        Let's build something <br /> <span className="text-port-text-muted italic">extraordinary.</span>
                    </h1>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 border-t border-gray-100 dark:border-gray-800 pt-20">

                    {/* Contact Info Column */}
                    <div className="col-span-1 md:col-span-4 space-y-12">
                        <div>
                            <h3 className="text-xs font-mono uppercase tracking-widest text-port-text-muted mb-4">Visit Us</h3>
                            <a
                                href="https://www.google.com/maps/search/?api=1&query=123+Architecture+Lane,+New+York,+NY+10012"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xl md:text-2xl font-light leading-relaxed hover:text-port-primary transition-colors group block"
                            >
                                <span className="group-hover:underline decoration-1 underline-offset-4">
                                    Jl. Raya Seminyak No. 123<br />
                                    Bali, Indonesia
                                </span>
                                <span className="block mt-2 text-xs font-mono uppercase tracking-wider text-port-text-muted">Open in Maps ↗</span>
                            </a>
                        </div>

                        <div>
                            <h3 className="text-xs font-mono uppercase tracking-widest text-port-text-muted mb-4">Email</h3>
                            <a href="mailto:hello@archi.studio" className="text-xl md:text-2xl font-light hover:text-port-primary transition-colors">
                                hello@archi.studio
                            </a>
                        </div>

                        <div>
                            <h3 className="text-xs font-mono uppercase tracking-widest text-port-text-muted mb-4">Studio</h3>
                            <p className="text-xl md:text-2xl font-light">
                                +1 (212) 555-0123
                            </p>
                        </div>
                    </div>

                    {/* Simple Form Column */}
                    <div className="col-span-1 md:col-span-6 md:col-start-7 bg-gray-50 dark:bg-white/5 p-8 md:p-12 rounded-sm">
                        <form className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="group">
                                    <label htmlFor="name" className="block text-xs font-bold uppercase tracking-widest mb-2 text-port-text-muted">Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        className="w-full border-b border-gray-300 dark:border-gray-600 focus:border-port-primary outline-none py-2 text-sm bg-transparent transition-colors placeholder-gray-400"
                                        placeholder="Your Name"
                                    />
                                </div>
                                <div className="group">
                                    <label htmlFor="email" className="block text-xs font-bold uppercase tracking-widest mb-2 text-port-text-muted">Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        className="w-full border-b border-gray-300 dark:border-gray-600 focus:border-port-primary outline-none py-2 text-sm bg-transparent transition-colors placeholder-gray-400"
                                        placeholder="email@example.com"
                                    />
                                </div>
                            </div>

                            <div className="group">
                                <label htmlFor="subject" className="block text-xs font-bold uppercase tracking-widest mb-2 text-port-text-muted">Interest</label>
                                <select
                                    id="subject"
                                    className="w-full border-b border-gray-300 dark:border-gray-600 focus:border-port-primary outline-none py-2 text-sm bg-transparent transition-colors text-gray-600 dark:text-gray-300"
                                >
                                    <option>New Project Inquiry</option>
                                    <option>Press & Media</option>
                                    <option>Careers</option>
                                    <option>General</option>
                                </select>
                            </div>

                            <div className="group">
                                <label htmlFor="message" className="block text-xs font-bold uppercase tracking-widest mb-2 text-port-text-muted">Message</label>
                                <textarea
                                    id="message"
                                    rows={4}
                                    className="w-full border-b border-gray-300 dark:border-gray-600 focus:border-port-primary outline-none py-2 text-sm bg-transparent transition-colors placeholder-gray-400 resize-none"
                                    placeholder="Tell us about your project..."
                                ></textarea>
                            </div>

                            <div className="pt-4">
                                <button type="submit" className="w-full bg-text-main dark:bg-white text-white dark:text-black py-4 text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-opacity">
                                    Send Message
                                </button>
                            </div>
                        </form>
                    </div>

                </div>
            </div>
        </main>
    );
}
