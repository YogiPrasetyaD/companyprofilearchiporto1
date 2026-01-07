"use client";
import React, { useState } from 'react';

const teamMembers = [
    {
        id: "01",
        name: "Sarah Jenkins",
        role: "Principal Architect",
        bio: "Sarah served as a partner at OMA before founding Archi Studio. Her work focuses on conceptual clarity and the rigorous elimination of the non-essential.",
        style: "Minimalist Constructivism",
        philosophy: "Architecture should be silent. It should form a quiet backdrop for the chaos of life, rather than screaming for attention.",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCLJViXQm7JhsAK_-eb-K4exiudz_J_xvCwTI7mGb8Qe8XnvwQOYUjOFy6CS_bNiu14uIg8QLC02jvSeMh54b56duVXdz608wDHGt4XyUjoKC0P8Oj7LE65x2ASlwx6zy_JRyvBfy1OzIzRMjuw1OHauUd-ZNYkXYookE1Nr0A_gqDfoyzczASOgtp-lhOFiUPuRbNMLVQMg4qY1QAeqBv0WmWGAGspW3vfmgP9cPIsFOLIjSL8FOKjQjqxGeccwi4dylBcxcfUYlmE"
    },
    {
        id: "02",
        name: "David Chen",
        role: "Design Director",
        bio: "With a background in material science, David leads the studio's research into sustainable tectonics. He believes in the honesty of materials and their ability to age.",
        style: "Material Honesty",
        philosophy: "A building should look better 20 years after it's built than on the day it opened. Patina is the truest form of beauty.",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCRzS-KjbsMwpzTKBySEA9qgzbKcRVBXUI7OvzyJyTAD2kDo1pfEmkFtxP-9wMwBFkSuWr1TRI5aikr0dV37TBUN9N6R4I5rWeS9G8DLxeTSjjTp30uHSl5-GkS1a_oGHbhp2aSQBDp0Osx0Pswzw_pmdloNNwQB6H_CGw1ZrJSuUSd0tpArP_BYq8SczKlUBWK4-Efk4bYTWRCEWcjzp1V5LZIYO-z14bM24RQ31nrYXUK70J877UPAdvgiOq-z7J7-AM3Kr_LDFJK"
    },
    {
        id: "03",
        name: "Elena Rossi",
        role: "Interior Lead",
        bio: "Elena specializes in creating sensory richness through light and textiles. Her interiors are designed to be felt as much as they are seen.",
        style: "Sensory Warmth",
        philosophy: "Light is the only material that matters. Without it, form is invisible. I sculpt with light first, then matter.",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCDFG1ljukI1A4J_Op8eFxZS6QwVlTh64kwn_zD6CbACx1qfMoBwbNXRzFa_1s3iMPGgGlv8CAtHvol3u8FGf2uJ2om4Q1q88H_74CjHAQfGxgJa5abX0vzuYumRgZc7-o_7wqNz-Pk5iY3_zl8W6b8FveeWPUjoXA6FiPEyHMFmmiGa6xMIkv5Bf65jlq69-JzZMNajoUkPnmh4AaTJogeBIEw15nSokokSvL7eQdVaOLUPZ4wxvT1mhY5KTmB-vxjhpU9yXXMFj3v"
    }
];

export default function TeamList() {
    const [activeId, setActiveId] = useState<string | null>(null);

    const toggleMember = (id: string) => {
        setActiveId(prev => prev === id ? null : id);
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="col-span-1 md:col-span-4">
                <h2 className="text-sm font-mono uppercase tracking-widest text-port-text-muted">The Team</h2>
            </div>
            <div className="col-span-1 md:col-span-8 flex flex-col gap-8">
                {teamMembers.map((member) => (
                    <div key={member.id} className="group border-b border-gray-100 dark:border-gray-800 pb-8 last:border-0">
                        {/* Header / Trigger */}
                        <div
                            onClick={() => toggleMember(member.id)}
                            className="cursor-pointer flex justify-between items-baseline hover:opacity-60 transition-opacity"
                        >
                            <h3 className={`text-4xl md:text-5xl font-light transition-colors duration-300 ${activeId === member.id ? 'text-port-primary underline decoration-1 underline-offset-8' : 'text-text-main dark:text-white'}`}>
                                {member.name}
                            </h3>
                            <span className="text-xs font-mono uppercase tracking-wider text-port-text-muted hidden md:block">
                                {member.role}
                            </span>
                        </div>

                        {/* Collapsible Content */}
                        <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${activeId === member.id ? 'max-h-[800px] opacity-100 mt-8' : 'max-h-0 opacity-0 mt-0'}`}>

                            {/* Image */}
                            <div className="aspect-[3/4] bg-gray-100 dark:bg-gray-800 relative overflow-hidden rounded-sm">
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 scale-105"
                                    style={{ backgroundImage: `url('${member.image}')` }}
                                ></div>
                            </div>

                            {/* Details */}
                            <div className="flex flex-col justify-between py-2">
                                <div className="space-y-6">
                                    <div>
                                        <h4 className="text-xs font-bold uppercase tracking-wider text-port-text-muted mb-2">Role & Style</h4>
                                        <p className="text-lg font-light">{member.role} — {member.style}</p>
                                    </div>

                                    <div>
                                        <h4 className="text-xs font-bold uppercase tracking-wider text-port-text-muted mb-2">Philosophy</h4>
                                        <blockquote className="text-xl font-light italic leading-relaxed text-port-text-muted">
                                            "{member.philosophy}"
                                        </blockquote>
                                    </div>

                                    <div>
                                        <h4 className="text-xs font-bold uppercase tracking-wider text-port-text-muted mb-2">Background</h4>
                                        <p className="text-base font-light leading-relaxed text-gray-600 dark:text-gray-400">
                                            {member.bio}
                                        </p>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
