import Image from "next/image";

export default function Hero() {
    return (
        <section className="relative w-full min-h-[100svh] md:h-screen flex flex-col md:flex-row pt-24 md:pt-0">
            <div className="w-full md:w-[60%] h-[50vh] md:h-full relative overflow-hidden">
                {/* Placeholder image for architecture/geometry/drone shot */}
                <div className="absolute inset-0 bg-foreground/20 z-10 mix-blend-multiply transition-colors duration-700" />
                <Image
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
                    alt="Sky Square Infra Architectural Drone Shot"
                    fill
                    className="object-cover grayscale hover:grayscale-0 transition-all duration-1000 hover:scale-105"
                    priority
                />
            </div>

            <div className="w-full md:w-[40%] flex-1 md:h-full flex flex-col justify-center py-12 md:py-0 px-8 md:px-16 lg:px-24 bg-surface text-foreground relative z-20 overflow-hidden">
                <div className="max-w-md">
                    <p className="font-mono text-accent text-sm tracking-widest uppercase mb-6">Sky Square Infra</p>
                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-medium leading-[1.1] mb-8">
                        Defining the <br />
                        <span className="italic text-foreground/80">Hyderabad Horizon.</span>
                    </h1>
                    <p className="font-sans text-lg text-foreground/70 leading-relaxed mb-12">
                        From government-grade infrastructure to luxury land development. We bridge the gap between visionary planning and grounded reality.
                    </p>
                    <a href="#work" className="hover-trigger group flex items-center gap-4 w-fit border-b border-foreground/30 pb-2 hover:border-accent transition-colors duration-300 relative z-10">
                        <span className="font-mono text-xs uppercase tracking-widest group-hover:text-accent transition-colors">Explore Archive</span>
                        <span className="group-hover:translate-x-2 transition-transform duration-300 text-accent">→</span>
                    </a>
                </div>

                {/* The "Invisible Luxury" Watermark filling the empty space */}
                <div className="absolute -bottom-16 -right-8 text-[40vw] md:text-[25vw] font-serif leading-none text-foreground/[0.02] select-none pointer-events-none z-0 overflow-hidden">
                    01
                </div>
            </div>
        </section>
    );
}
