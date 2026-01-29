"use client";
import React, { useState, useRef, useEffect } from 'react';

import { projects, LayoutType } from '@/data/data';

export default function PortfolioList() {
    const [activeId, setActiveId] = useState<string | null>("01");
    const [activeSlideIndex, setActiveSlideIndex] = useState(0);
    const scrollRef = useRef<HTMLDivElement>(null);
    const observerRef = useRef<IntersectionObserver | null>(null);

    const toggleProject = (id: string) => {
        if (activeId === id) {
            setActiveId(null);
        } else {
            setActiveId(id);
            setActiveSlideIndex(0);
        }
    };

    // Setup observer for scrolling
    useEffect(() => {
        if (!activeId || !scrollRef.current) return;

        const container = scrollRef.current;

        // Clear previous observer
        if (observerRef.current) {
            observerRef.current.disconnect();
        }

        const options = {
            root: container,
            rootMargin: '0px',
            threshold: 0.5
        };

        observerRef.current = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const index = parseInt(entry.target.getAttribute('data-index') || '0');
                    setActiveSlideIndex(index);
                }
            });
        }, options);

        const slides = container.querySelectorAll('.gallery-slide');
        slides.forEach((slide) => {
            if (observerRef.current) observerRef.current.observe(slide);
        });

        return () => {
            if (observerRef.current) observerRef.current.disconnect();
        };
    }, [activeId]);

    const activeProject = projects.find(p => p.id === activeId);
    const currentDescription = activeProject?.gallery[activeSlideIndex]?.text || activeProject?.description;

    // Scroll to specific slide
    const scrollToSlide = (index: number) => {
        if (!scrollRef.current) return;
        const slides = scrollRef.current.querySelectorAll('.gallery-slide');
        if (slides[index]) {
            slides[index].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
            setActiveSlideIndex(index);
        }
    };

    // Helper to determine image layout styles
    const getLayoutStyles = (layout: LayoutType) => {
        switch (layout) {
            case 'full':
                return {
                    container: 'justify-center items-center px-0',
                    image: 'w-full h-full object-cover'
                };
            case 'center':
                return {
                    container: 'justify-center items-center px-8 md:px-24',
                    image: 'w-full md:w-[80%] aspect-[4/3] object-cover shadow-lg'
                };
            case 'left':
                return {
                    container: 'justify-start items-center px-8 md:px-24',
                    image: 'w-[85%] md:w-[70%] aspect-[3/4] object-cover shadow-lg mr-auto'
                };
            case 'right':
                return {
                    container: 'justify-end items-center px-8 md:px-24',
                    image: 'w-[85%] md:w-[70%] aspect-[3/4] object-cover shadow-lg ml-auto'
                };
            default:
                return {
                    container: 'justify-center items-center',
                    image: 'w-full h-full object-cover'
                };
        }
    };

    return (
        <div className="bg-port-bg-light dark:bg-white/5 rounded-sm overflow-hidden min-h-[50vh]">
            {/* Table Header */}
            <div className="hidden md:grid grid-cols-12 gap-4 px-8 md:px-12 py-4 border-b border-gray-300 dark:border-gray-700 text-port-text-muted font-medium text-xs uppercase tracking-widest">
                <div className="col-span-1">No.</div>
                <div className="col-span-6">Project Name</div>
                <div className="col-span-3">Location</div>
                <div className="col-span-2 text-right">Year</div>
            </div>

            {projects.map((project) => (
                <div key={project.id} className="border-b border-gray-200 dark:border-gray-800 last:border-0 relative">

                    {/* Header Row */}
                    <div
                        onClick={() => toggleProject(project.id)}
                        className={`grid grid-cols-1 md:grid-cols-12 gap-y-4 md:gap-y-0 px-8 md:px-12 py-6 cursor-pointer transition-colors duration-300 group hover:bg-white/40 dark:hover:bg-black/20 ${activeId === project.id ? 'bg-white/40 dark:bg-black/10' : ''}`}
                    >
                        <div className={`col-span-1 font-mono text-sm md:text-base ${activeId === project.id ? 'text-port-primary' : 'text-port-text-muted group-hover:text-port-primary'}`}>
                            {project.id}
                        </div>
                        <div className={`col-span-6 font-medium text-xl md:text-base transition-colors ${activeId === project.id ? 'text-port-primary' : 'text-text-main group-hover:text-port-primary'}`}>
                            {project.title}
                        </div>
                        <div className="col-span-3 text-sm md:text-base text-port-text-muted">
                            {project.location}
                        </div>
                        <div className="col-span-2 text-sm md:text-base text-right font-mono text-port-text-muted">
                            {project.year}
                        </div>
                    </div>

                    {/* Expanded Horizontal Gallery */}
                    <div className={`transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] overflow-hidden ${activeId === project.id ? 'max-h-[1200px] opacity-100' : 'max-h-0 opacity-0'}`}>
                        <div className="flex flex-col xl:flex-row h-auto xl:h-[600px] border-t border-gray-100 dark:border-gray-800">

                            {/* Horizontal Scroll Area (Images) */}
                            <div
                                ref={activeId === project.id ? scrollRef : null}
                                className="xl:w-3/4 w-full h-[50vh] xl:h-full order-2 flex overflow-x-auto snap-x snap-mandatory no-scrollbar"
                            >
                                {project.gallery.map((item, idx) => {
                                    const styles = getLayoutStyles(item.layout);
                                    return (
                                        <div
                                            key={idx}
                                            data-index={idx}
                                            className={`gallery-slide min-w-full h-full snap-center flex ${styles.container} bg-gray-50 dark:bg-black/20`}
                                        >
                                            <div
                                                className={`${styles.image} transition-transform duration-700`}
                                                style={{ backgroundImage: `url('${item.image}')`, backgroundPosition: 'center', backgroundSize: 'cover' }}
                                            ></div>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Sticky Info Panel */}
                            <div className="xl:w-1/4 w-full h-auto xl:h-full order-1 xl:order-2 border-l border-gray-100 dark:border-gray-800 p-6 md:p-12 flex flex-col justify-between bg-white dark:bg-background-dark z-10">
                                <div className="flex flex-col gap-6 mb-8 xl:mb-0">
                                    <div className="flex items-center gap-4">
                                        <h3 className="text-2xl font-light">{project.title}</h3>
                                    </div>

                                    {/* Dynamic Description with Fade Effect */}
                                    <div className="relative min-h-[100px] md:min-h-[120px]">
                                        {project.gallery.map((item, idx) => (
                                            <p
                                                key={idx}
                                                className={`
                                        text-port-text-muted leading-relaxed editorial-text text-sm md:text-base absolute top-0 left-0 w-full transition-opacity duration-500
                                        ${activeSlideIndex === idx ? 'opacity-100 z-10' : 'opacity-0 z-0'}
                                    `}
                                            >
                                                {item.text || project.description}
                                            </p>
                                        ))}
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-100 dark:border-gray-800 mt-auto">
                                    <div>
                                        <span className="block text-xs font-bold uppercase tracking-wider text-port-text-muted mb-1">Type</span>
                                        <span className="text-sm">{project.type}</span>
                                    </div>
                                    {project.area && (
                                        <div>
                                            <span className="block text-xs font-bold uppercase tracking-wider text-port-text-muted mb-1">Area</span>
                                            <span className="text-sm">{project.area}</span>
                                        </div>
                                    )}
                                    <div className="col-span-2 md:col-span-1">
                                        <span className="block text-xs font-bold uppercase tracking-wider text-port-text-muted mb-1">Slide</span>
                                        <div className="flex gap-2">
                                            <span className="text-sm font-mono">{activeSlideIndex + 1} / {project.gallery.length}</span>
                                            {/* Interactive dots/controls */}
                                            <div className="flex gap-1 ml-2">
                                                <button onClick={(e) => { e.stopPropagation(); scrollToSlide(Math.max(0, activeSlideIndex - 1)); }} className="hover:text-port-primary disabled:opacity-30 p-1" disabled={activeSlideIndex === 0}>←</button>
                                                <button onClick={(e) => { e.stopPropagation(); scrollToSlide(Math.min(project.gallery.length - 1, activeSlideIndex + 1)); }} className="hover:text-port-primary disabled:opacity-30 p-1" disabled={activeSlideIndex === project.gallery.length - 1}>→</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>
            ))}
        </div>
    );
}
