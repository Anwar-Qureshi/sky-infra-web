"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
    const [isIntro, setIsIntro] = useState(true);

    useEffect(() => {
        // Hold the logo in the center for 2.5 seconds, then trigger the slide-away animation
        const timer = setTimeout(() => setIsIntro(false), 2500);
        return () => clearTimeout(timer);
    }, []);

    // Ensure we don't cause hydration errors by running animation only on mount
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);

    if (!mounted) return null;

    return (
        <>
            {/* The Intro Splash Screen */}
            <AnimatePresence>
                {isIntro && (
                    <motion.div 
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8, ease: "easeInOut" }}
                        className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center isolate"
                    >
                        <motion.img 
                            layoutId="company-logo"
                            src="/images/logo-01.png" 
                            alt="Sky Square Infra Logo" 
                            className="h-32 md:h-48 w-auto object-contain mix-blend-multiply" 
                        />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* The Actual Nav Header */}
            <header className="fixed top-0 left-0 w-full z-50 py-6 px-8 flex justify-between items-center backdrop-blur-md bg-background/80 border-b border-foreground/5 transition-all duration-700">
                <Link href="/" className="relative flex items-center gap-4 group hover-trigger">
                    <motion.img 
                        layoutId="company-logo"
                        src="/images/logo-01.png" 
                        alt="Sky Square Infra Logo" 
                        className="h-10 md:h-12 w-auto object-contain transition-transform duration-500 group-hover:-translate-y-1 mix-blend-multiply" 
                        transition={{ duration: 0.8, ease: "easeInOut" }}
                    />
                    
                    {/* The Company Name text appearing next to the logo as requested */}
                    {!isIntro && (
                        <motion.span 
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.8, duration: 0.5 }}
                            className="font-serif font-bold text-xl md:text-2xl tracking-tight text-foreground hidden sm:block"
                        >
                            Sky Square Infra
                        </motion.span>
                    )}
                </Link>

                <div className="flex items-center gap-6 font-mono text-xs uppercase tracking-widest text-foreground/80">
                    <nav className="hidden md:flex items-center gap-8">
                        <Link href="#work" className="hover-trigger hover:text-accent transition-colors">Projects</Link>
                        <Link href="#about" className="hover-trigger hover:text-accent transition-colors">About</Link>
                        <Link href="#services" className="hover-trigger hover:text-accent transition-colors">Services</Link>
                    </nav>

                    <Link
                        href="https://wa.me/919553299745?text=Hi%20Sky%20Square%20Infra%20Team!%20I%20am%20interested%20in%20a%20project%20consultation."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover-trigger px-4 py-2 md:px-6 md:py-3 border border-foreground/30 hover:border-accent hover:text-accent transition-all duration-300 rounded-sm text-[10px] md:text-xs"
                    >
                        <span className="hidden sm:inline">Request Consultation</span>
                        <span className="sm:hidden">Consult</span>
                    </Link>
                </div>
            </header>
        </>
    );
}
