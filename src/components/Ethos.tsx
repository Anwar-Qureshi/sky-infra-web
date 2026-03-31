"use client";

import { motion } from "framer-motion";

export default function Ethos() {
    return (
        <section id="about" className="w-full py-32 bg-background overflow-hidden relative selection:bg-accent selection:text-white">
            
            {/* The infinite marquee background fill */}
            <div className="absolute top-1/2 -translate-y-1/2 left-0 w-full z-0 opacity-[0.03] pointer-events-none select-none overflow-hidden flex">
                <div className="animate-marquee font-serif font-bold text-[15vw] leading-none whitespace-nowrap">
                    <span>LEGACY • INNOVATION • PRECISION • LEGACY • INNOVATION • PRECISION • LEGACY • INNOVATION • PRECISION •&nbsp;</span>
                    <span>LEGACY • INNOVATION • PRECISION • LEGACY • INNOVATION • PRECISION • LEGACY • INNOVATION • PRECISION •&nbsp;</span>
                </div>
            </div>

            <div className="max-w-5xl mx-auto flex flex-col items-center text-center px-8 relative z-10">
                <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="font-mono text-accent text-xs tracking-widest uppercase mb-8"
                >
                    The Ethos
                </motion.p>
                
                <motion.h2 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="text-3xl md:text-5xl font-serif leading-tight text-foreground max-w-4xl"
                >
                    &quot;A modern engineering powerhouse committed to delivering excellence in construction, land development, and government contract projects.&quot;
                </motion.h2>
                
                <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    whileInView={{ opacity: 1, height: 96 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1, delay: 0.4 }}
                    className="w-[1px] bg-foreground/20 mt-16" 
                />
                
                <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="font-sans text-lg text-foreground/70 max-w-2xl mt-16 leading-relaxed"
                >
                    With a strong foundation in quality, innovation, and reliability, we specialize in transforming raw land into well-planned, high-value developments. Our expertise covers residential and commercial construction, ensuring precision and superior standards in every build.
                </motion.p>
            </div>
        </section>
    );
}
