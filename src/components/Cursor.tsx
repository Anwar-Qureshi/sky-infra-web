"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function Cursor() {
    const [isVisible, setIsVisible] = useState(false);
    const [isHovering, setIsHovering] = useState(false);

    // useMotionValue tracks the physical mouse exact position
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // smooth spring values for the ring to lag slightly behind for that premium feel
    const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
    const ringX = useSpring(mouseX, springConfig);
    const ringY = useSpring(mouseY, springConfig);

    useEffect(() => {
        // Only show custom cursor on desktop correctly
        if (window.innerWidth < 768) return;
        setIsVisible(true);

        const updateMousePosition = (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);

            // Check if hovering over clickable elements
            const target = e.target as HTMLElement;
            if (target.closest("a, button, [role='button'], .hover-trigger")) {
                setIsHovering(true);
            } else {
                setIsHovering(false);
            }
        };

        window.addEventListener("mousemove", updateMousePosition);
        return () => {
            window.removeEventListener("mousemove", updateMousePosition);
        };
    }, [mouseX, mouseY]);

    if (!isVisible) return null;

    return (
        <>
            {/* The instant small dot */}
            <motion.div
                className="fixed top-0 left-0 w-3 h-3 bg-accent rounded-full pointer-events-none z-[100000]"
                style={{
                    x: mouseX,
                    y: mouseY,
                    translateX: "-50%",
                    translateY: "-50%",
                }}
            />

            {/* The lagging hollow ring */}
            <motion.div
                className="fixed top-0 left-0 border border-accent rounded-full pointer-events-none z-[99999]"
                style={{
                    x: ringX,
                    y: ringY,
                    translateX: "-50%",
                    translateY: "-50%",
                }}
                animate={{
                    width: isHovering ? 64 : 40,
                    height: isHovering ? 64 : 40,
                    opacity: isHovering ? 1 : 0.3,
                }}
                transition={{ duration: 0.2, ease: "easeOut" }}
            />
        </>
    );
}
