"use client";

import { motion } from "framer-motion";

export default function Services() {
    const services = [
        {
            id: "01",
            title: "Infrastructure",
            desc: "Precision at Scale. Executing government contracts with zero-margin error.",
        },
        {
            id: "02",
            title: "Land Development",
            desc: "Curating Space. Transforming raw landscape into high-value gated communities.",
        },
        {
            id: "03",
            title: "Construction",
            desc: "Built for Generations. Residential masterpieces engineered for longevity.",
        }
    ];

    return (
        <section id="services" className="w-full py-32 bg-surface px-8 selection:bg-accent selection:text-white">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 overflow-hidden">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                    >
                        <p className="font-mono text-accent text-xs tracking-widest uppercase mb-4">Core Competencies</p>
                        <h2 className="text-4xl md:text-6xl font-serif text-foreground">Our Expertise</h2>
                    </motion.div>
                    
                    <motion.p 
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="font-sans text-foreground/60 max-w-sm text-sm mt-8 md:mt-0"
                    >
                        A tripartite approach to structural excellence across the public and private sectors.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-y-12 md:gap-x-12 lg:gap-x-24 border-t border-foreground/10 pt-16">
                    {services.map((s, index) => (
                        <motion.div 
                            key={s.id} 
                            className="group"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.8, delay: index * 0.2 }}
                        >
                            <span className="font-mono text-accent/30 text-6xl block mb-6 font-light transition-colors duration-500 group-hover:text-accent">
                                {s.id}
                            </span>
                            <h3 className="text-2xl font-serif text-foreground mb-4">{s.title}</h3>
                            <p className="font-sans text-foreground/70 leading-relaxed text-sm">
                                {s.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
