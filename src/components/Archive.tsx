"use client";

import { useState } from "react";
import projectsData from "@/data/projects.json";

type Project = {
    id: string;
    title: string;
    location: string;
    status: string;
    category: string;
    metrics: string[];
    description: string;
    image: string;
    isBlueprint?: boolean;
};

export default function Archive() {
    const [filter, setFilter] = useState<"all" | "ongoing" | "completed">("all");

    const filteredProjects = projectsData.filter((p) =>
        filter === "all" ? true : p.status === filter
    ) as Project[];

    return (
        <section id="work" className="w-full py-32 bg-background px-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16">
                    <div>
                        <p className="font-mono text-accent text-xs tracking-widest uppercase mb-4">Project Portfolio</p>
                        <h2 className="text-4xl md:text-5xl font-serif text-foreground">The Archive</h2>
                    </div>

                    <div className="flex gap-6 mt-8 md:mt-0 font-mono text-xs uppercase tracking-widest">
                        <button
                            onClick={() => setFilter("all")}
                            className={`transition-colors py-2 ${filter === "all" ? "text-accent border-b border-accent" : "text-foreground/50 hover:text-foreground"}`}
                        >
                            All
                        </button>
                        <button
                            onClick={() => setFilter("ongoing")}
                            className={`transition-colors py-2 ${filter === "ongoing" ? "text-accent border-b border-accent" : "text-foreground/50 hover:text-foreground"}`}
                        >
                            Ongoing
                        </button>
                        <button
                            onClick={() => setFilter("completed")}
                            className={`transition-colors py-2 ${filter === "completed" ? "text-accent border-b border-accent" : "text-foreground/50 hover:text-foreground"}`}
                        >
                            Completed
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {filteredProjects.map((project, index) => (
                        <div
                            key={project.id}
                            className={`group relative overflow-hidden bg-[#1A1A1B] rounded-sm ${index === 0 ? 'md:col-span-2 md:h-[600px] h-[450px]' : 'h-[450px]'}`}
                        >
                            {/* Background Image / Blueprint styling */}
                            <div className="absolute inset-0 w-full h-full">
                                <img 
                                    src={project.image} 
                                    alt={project.title} 
                                    className={`object-cover w-full h-full transition-transform duration-1000 group-hover:scale-110 ${project.isBlueprint ? 'invert opacity-[0.6] contrast-125 sepia-[0.3] hue-rotate-[-30deg]' : 'opacity-90'}`}
                                />
                                {project.isBlueprint && (
                                    <div className="absolute inset-0 bg-foreground/40 mix-blend-overlay" />
                                )}
                            </div>

                            {/* Blueprint special badge if it's the layout phase one */}
                            {project.isBlueprint && (
                                <div className="absolute top-6 right-6 z-20 backdrop-blur-md bg-accent/20 border border-accent/40 text-accent px-4 py-1.5 uppercase tracking-widest text-[10px] font-mono rounded-sm shadow-xl">
                                    Architectural Blueprint
                                </div>
                            )}

                            {/* Gradient Overlay (always visible but darkens on hover) */}
                            <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/60 md:via-foreground/40 to-transparent opacity-80 md:opacity-70 group-hover:opacity-90 transition-opacity duration-700 z-10" />

                            {/* Content sliding panel */}
                            <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 z-20 transform translate-y-32 group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] flex flex-col justify-end h-full">
                                
                                <div className="mb-4">
                                    <h3 className="text-3xl md:text-4xl font-serif text-white mb-3 group-hover:-translate-y-1 transition-transform duration-700">
                                        {project.title}
                                    </h3>
                                    <div className="flex gap-4 items-center">
                                        <span className="font-mono text-xs tracking-widest uppercase text-white/80">
                                            {project.location}
                                        </span>
                                        <div className="w-1 h-1 rounded-full bg-accent" />
                                        <span className="font-mono text-xs tracking-widest uppercase text-white/80">
                                            {project.category}
                                        </span>
                                    </div>
                                </div>

                                {/* Details that appear on hover */}
                                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">
                                    <p className="text-white/80 font-sans text-sm md:text-base leading-relaxed max-w-xl mb-6">
                                        {project.description}
                                    </p>
                                    
                                    <div className="flex flex-wrap gap-x-8 gap-y-4 font-mono text-xs tracking-widest uppercase text-white/60 border-t border-white/20 pt-6 mt-6">
                                        {project.metrics.map((metric, i) => (
                                            <div key={i} className="flex flex-col gap-1">
                                                <span className="text-accent/90 text-[10px]">Metric {i + 1}</span>
                                                <span className="text-white">{metric}</span>
                                            </div>
                                        ))}
                                        <div className="flex flex-col gap-1">
                                            <span className="text-accent/90 text-[10px]">Status</span>
                                            <div className="flex items-center gap-2">
                                                <span className={`w-1.5 h-1.5 rounded-full ${project.status === 'ongoing' ? 'bg-accent' : 'bg-white/80'}`} />
                                                <span className="text-white capitalize">{project.status}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    ))}
                    {filteredProjects.length === 0 && (
                        <div className="py-24 col-span-full text-center font-mono text-sm text-foreground/50 uppercase tracking-widest">
                            No projects found in this category.
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
