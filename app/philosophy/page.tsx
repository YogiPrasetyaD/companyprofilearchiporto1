import React from 'react';
import TeamList from '@/components/TeamList';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Philosophy - Archi Studio',
    description: 'Our approach to architecture, rooted in subtraction, light, and material honesty.',
};

export default function Philosophy() {
    return (
        <main className="bg-white dark:bg-background-dark text-text-main dark:text-white pt-32 md:pt-48 pb-32 fade-in-up">

            {/* Minimalist Hero Quote */}
            <section className="max-w-[1440px] mx-auto px-6 md:px-12 mb-32 md:mb-56">
                <div className="max-w-4xl">
                    <span className="text-xs font-mono text-port-text-muted uppercase tracking-widest mb-8 block">Our Belief</span>
                    <h1 className="text-5xl md:text-8xl font-light leading-[1.1] tracking-tight">
                        Architecture is the art of <span className="text-port-text-muted">shaping the void.</span>
                    </h1>
                </div>
            </section>

            {/* Asymmetric Content Grid */}
            <div className="max-w-[1440px] mx-auto px-6 md:px-12 space-y-32 md:space-y-48">

                {/* Section 1: The Essence */}
                <section className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 border-t border-gray-100 dark:border-gray-800 pt-12">
                    <div className="col-span-1 md:col-span-4">
                        <h2 className="text-sm font-mono uppercase tracking-widest text-port-text-muted">01 / The Essence</h2>
                    </div>
                    <div className="col-span-1 md:col-span-6 md:col-start-6">
                        <p className="text-xl md:text-3xl font-light leading-relaxed text-text-main dark:text-gray-200">
                            We believe that space is not merely a container for human activity, but an active participant in our lives. It shapes our moods, our interactions, and our memories.
                        </p>
                        <div className="mt-12 text-port-text-muted text-lg font-light leading-relaxed max-w-xl">
                            <p>
                                Our approach is rooted in subtraction. We remove the unnecessary to reveal the essential. By focusing on light, volume, and material honesty, we create environments that feel timeless and serene.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Full Width Visual Break */}
                <section className="w-full h-[60vh] md:h-[80vh] bg-gray-100 dark:bg-gray-800 relative overflow-hidden rounded-sm">
                    <div
                        className="absolute inset-0 bg-cover bg-center grayscale opacity-90 transition-transform duration-[2s] hover:scale-105"
                        aria-label="Studio atmosphere"
                        style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB4AaZYPe2I2cBvGPpeVKRHH852t7PDi08eeXCffhuprjrFKiOYoXPAGzynCz31VueuRZ-44DnPogs2Z1nwT5VS2Xytyprhp_C207-GytWkr-ZzlMszESxWFabZRzj25vVqka2E5yJj8g322pK5xFWm3VRPv8QZMasHuZaOYDsEugNkdepV7TV9fCehMQKQCzGj3ZWwL9Fea-rXOTkfLKVaw4BiLR26mHb71gOz4AZqXPxqt0NbWtBn1NDFEb4ZzHxgLrLZ_uN0xs0H')" }}
                    ></div>
                </section>

                {/* Section 2: Sustainability */}
                <section className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 border-t border-gray-100 dark:border-gray-800 pt-12">
                    <div className="col-span-1 md:col-span-4">
                        <h2 className="text-sm font-mono uppercase tracking-widest text-port-text-muted">02 / Sustainability</h2>
                    </div>
                    <div className="col-span-1 md:col-span-6 md:col-start-6">
                        <p className="text-xl md:text-3xl font-light leading-relaxed text-text-main dark:text-gray-200">
                            True sustainability goes beyond energy efficiency. It is about building structures that last and age gracefully.
                        </p>
                        <div className="mt-12 text-port-text-muted text-lg font-light leading-relaxed max-w-xl">
                            <p>
                                We collaborate closely with local craftsmen and utilize locally sourced materials whenever possible. This not only reduces our carbon footprint but creates a tactile connection between the building and its landscape.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Team List (Interactive) */}
                <section className="border-t border-gray-100 dark:border-gray-800 pt-12">
                    <TeamList />
                </section>

            </div>
        </main>
    );
}
