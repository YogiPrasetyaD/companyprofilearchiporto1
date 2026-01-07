"use client";
import React, { useState, useRef, useEffect } from 'react';

type LayoutType = 'full' | 'center' | 'left' | 'right';

interface GalleryItem {
    image: string;
    text?: string;
    layout: LayoutType;
}

interface Project {
    id: string;
    title: string;
    location: string;
    year: string;
    type: string;
    area?: string;
    photographer?: string;
    description: string;
    gallery: GalleryItem[];
}

const projects: Project[] = [
    {
        id: "01",
        title: "The Split House",
        location: "Kyoto, Japan",
        year: "2023",
        type: "Residential",
        area: "240 m²",
        photographer: "Kenji Sato",
        description: "A modern interpretation of traditional Kyoto townhouse architecture. The design focuses on the interplay of light and privacy, creating an inner sanctuary within a dense urban fabric.",
        gallery: [
            {
                layout: 'full',
                text: "The main facade uses charred timber cladding, a traditional technique known as Yakisugi, to ensure durability against the elements while blending with the historic neighborhood.",
                image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD8fZmSMugw5OysFI2nFM7tiL7xmjhyMjii0l_PGRs3RmA4qzMfZ_kgd9i5RQ3wLVNL05ZOdgDKjjthmsZhBWI2tyBaoZ_zGdPe6LXKSUZR_3FzHDNiUdapQBkPTLNWh3ZlDOLMhSTPyLtiuWeR6nFvtuAX5-ZSTrH0GbBuOotkTp3oB8d-04UeJ0dhTGfqXEIEGLXhnsgTYG9HKtMGgCNxLJjWK7ZxnTfEAVt50gWgp2eMIHat7g5dsYDbOOi9rPytXetMKTKheYSt"
            },
            {
                layout: 'right',
                text: "Detailed joinery visible in the entrance hall showcases the craftsmanship of local artisans.",
                image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCLJViXQm7JhsAK_-eb-K4exiudz_J_xvCwTI7mGb8Qe8XnvwQOYUjOFy6CS_bNiu14uIg8QLC02jvSeMh54b56duVXdz608wDHGt4XyUjoKC0P8Oj7LE65x2ASlwx6zy_JRyvBfy1OzIzRMjuw1OHauUd-ZNYkXYookE1Nr0A_gqDfoyzczASOgtp-lhOFiUPuRbNMLVQMg4qY1QAeqBv0WmWGAGspW3vfmgP9cPIsFOLIjSL8FOKjQjqxGeccwi4dylBcxcfUYlmE"
            },
            {
                layout: 'left',
                text: "The living space is defined by its verticality, pulling the eye upwards towards the skylights that flood the interior with natural light.",
                image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCRzS-KjbsMwpzTKBySEA9qgzbKcRVBXUI7OvzyJyTAD2kDo1pfEmkFtxP-9wMwBFkSuWr1TRI5aikr0dV37TBUN9N6R4I5rWeS9G8DLxeTSjjTp30uHSl5-GkS1a_oGHbhp2aSQBDp0Osx0Pswzw_pmdloNNwQB6H_CGw1ZrJSuUSd0tpArP_BYq8SczKlUBWK4-Efk4bYTWRCEWcjzp1V5LZIYO-z14bM24RQ31nrYXUK70J877UPAdvgiOq-z7J7-AM3Kr_LDFJK"
            },
            {
                layout: 'center',
                text: "The tea room opens up to a private courtyard garden, blurring the lines between interior and exterior.",
                image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCDFG1ljukI1A4J_Op8eFxZS6QwVlTh64kwn_zD6CbACx1qfMoBwbNXRzFa_1s3iMPGgGlv8CAtHvol3u8FGf2uJ2om4Q1q88H_74CjHAQfGxgJa5abX0vzuYumRgZc7-o_7wqNz-Pk5iY3_zl8W6b8FveeWPUjoXA6FiPEyHMFmmiGa6xMIkv5Bf65jlq69-JzZMNajoUkPnmh4AaTJogeBIEw15nSokokSvL7eQdVaOLUPZ4wxvT1mhY5KTmB-vxjhpU9yXXMFj3v"
            }
        ]
    },
    {
        id: "02",
        title: "Urban Loft Conversion",
        location: "Berlin, Germany",
        year: "2022",
        type: "Interior Design",
        area: "180 m²",
        photographer: "Hans Muller",
        description: "An industrial conversion in the heart of Berlin. We stripped back years of renovations to reveal the original raw concrete structure, then introduced warm timber accents and soft textiles.",
        gallery: [
            {
                layout: 'full',
                image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA_Bf9FO8MLqBY5IyfIJAtJvVILejQpi-p5_VP_FAhaMO6Adw7sUvJDkRYpuTZnulNKvgo6mozFizBa3A50EeGLlUd4V8mQUhofS36-WJB8aCRjtk2YN1w1TQXmd261FLunGWRpYt1_BXBpa88f2aUfkKiM5syMYsUk3s4bulsTJUdAdqLs9-G9bx3PyBfxh3XDSBqUIjT4CiJXzGPTyZizCojDkVVi0jRdY8xTdtZA60uLbMZaODyJp9Ck_Vy8j0CyirCQPrtsU0uY"
            },
            {
                layout: 'center',
                text: "Custom millwork defines the living areas without the use of walls, maintaining the open plan feel.",
                image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCRzS-KjbsMwpzTKBySEA9qgzbKcRVBXUI7OvzyJyTAD2kDo1pfEmkFtxP-9wMwBFkSuWr1TRI5aikr0dV37TBUN9N6R4I5rWeS9G8DLxeTSjjTp30uHSl5-GkS1a_oGHbhp2aSQBDp0Osx0Pswzw_pmdloNNwQB6H_CGw1ZrJSuUSd0tpArP_BYq8SczKlUBWK4-Efk4bYTWRCEWcjzp1V5LZIYO-z14bM24RQ31nrYXUK70J877UPAdvgiOq-z7J7-AM3Kr_LDFJK"
            }
        ]
    },
    {
        id: "03",
        title: "Nordic Pavilion",
        location: "Oslo, Norway",
        year: "2021",
        type: "Public",
        area: "1200 m²",
        description: "A public space designed to foster community interaction. The structure uses translucent materials to maximize daylight penetration.",
        gallery: [
            {
                layout: 'full',
                image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDBBDqB-JqwrILKSITDpFouBE7Uu0DRIdh5zeLEujTBfGi90D8fUB2N3XA1hrg9nDa9Ln0rtmRP9ic6FD8ePK5R2qMrkFu9Y4tY_6W9I9Ks7BgEAyLlCG2bsfLFv7VEISbd-3OyusMbnbQ_j6blSviB6yn41Sfd-zzTELbEaeN7j9wjcff_0lyx4ujrbtLdjPzBXhEUlv_vnCA0VT_Vbjz2PdY9yiSNPMgRUGq3pg69n7K9Dx6qmjMjOHBGlEAfjqgZyaZeQYf9ahtm"
            }
        ]
    },
    {
        id: "04",
        title: "Civic Center Hall",
        location: "London, UK",
        year: "2021",
        type: "Cultural",
        area: "3500 m²",
        description: "A grand civic gesture connecting the historic city center with the new financial district.",
        gallery: [
            {
                layout: 'full',
                image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAL5Amq147t_1IGA2aONKfX1GMpkjGxJXcBpp6CVLmbIJ9VIh5Oa3a-4W67nqXcDoIHXB5hVqMU0sBezPgAYpHNmSvu-McRHsorE2cHYxlsk5-6rHBjbd0TKMoZbC22kH9eQMfIZcQ2dYD4TE5myjbPVcwlEzG9ObHlQlS8PKafB5QG-4SDPpgDR2FOIxh3aJNpx5TIWoskK2cDJ4bGINqTkOtOAzmS7bbd9LJtw9wqUrbgxykgsFM3MuZeKnvbigHP3gROob_jrun4"
            }
        ]
    },
    {
        id: "05",
        title: "Brutalist Retreat",
        location: "Swiss Alps",
        year: "2020",
        type: "Hospitality",
        area: "850 m²",
        description: "Nestled in the Swiss Alps, this retreat is designed to disappear into the landscape during winter.",
        gallery: [
            {
                layout: 'full',
                image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDrVibZEQ4DkNS9814lq2YvDLyqqMHmEWkyBtVGzcc7OYxPRnU0oLnKxxk995ZLzqO65-n4B1vQ0yUU-07KrzIuZR-bVjWBwEZgV-aJRsLt7aMyV-1EPu9yVxix7HLC5OwsmG9ytj68113krKJRfveWWRCS5fozVLnDea7pwNTzzQiWDMJAccrmwf6Ge1MVAN0tJj28FTYLU2ETVd3zX_xbewll240yRd43bdnnZam3rxHrpB7eMHhLnPBKw_O-3IkANmGHdHiXaHwK"
            }
        ]
    }
];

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
