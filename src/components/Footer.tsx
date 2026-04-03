import Link from "next/link";
import { Instagram } from "lucide-react";

export default function Footer() {
    return (
        <footer className="w-full bg-foreground text-surface py-24 px-8 mt-32 relative z-10 overflow-hidden">
            {/* The Massive Typographic Background Watermark */}
            <div className="absolute inset-0 flex items-end justify-center pointer-events-none select-none overflow-hidden opacity-5 z-0">
                <span className="font-serif font-bold text-[20vw] leading-[0.75] whitespace-nowrap text-surface">
                    SKY SQUARE
                </span>
            </div>

            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 relative z-10">
                <div className="col-span-12 md:col-span-6 flex flex-col justify-between">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-serif mb-6 text-surface">Built for Generations.</h2>
                        <p className="text-surface/70 font-sans max-w-md text-lg">
                            We bridge the gap between visionary planning and grounded reality across the Telangana growth corridors.
                        </p>
                    </div>
                </div>

                <div className="col-span-12 md:col-span-3">
                    <h4 className="font-mono text-accent text-sm mb-6 uppercase tracking-widest">Offices</h4>
                    <address className="not-italic font-sans text-surface/80 leading-relaxed text-sm">
                        Sky Square Infra Head Office<br />
                        Pillar no -213 , Attapur<br />
                        Hyderabad, Telangana<br />
                        India
                    </address>
                </div>

                <div className="col-span-12 md:col-span-3">
                    <h4 className="font-mono text-accent text-sm mb-6 uppercase tracking-widest">Connect</h4>
                    <ul className="flex flex-col gap-4 font-sans text-surface/80 text-sm">
                        <li>
                            <Link href="mailto:info@skysquareinfra.com" className="hover-trigger hover:text-accent transition-colors">
                                info@skysquareinfra.com
                            </Link>
                        </li>
                        <li>
                            <Link href="tel:+919553299745" className="hover-trigger hover:text-accent transition-colors">
                                +91 95532 99745
                            </Link>
                        </li>
                        <li className="mt-4 flex gap-4">
                            {/* Instagram Label */}
                            <Link 
                                href="https://www.instagram.com/skysquare_infra?igsh=MThmdTF0ZnJlcW01eg==" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                title="Instagram"
                                className="hover-trigger group flex items-center justify-center w-12 h-12 rounded-full border border-surface/30 hover:border-accent hover:bg-accent/10 transition-all duration-500"
                            >
                                <Instagram className="w-5 h-5 text-surface group-hover:text-accent transition-colors duration-500 group-hover:scale-110" />
                            </Link>
                            {/* WhatsApp Label */}
                            <Link 
                                href="https://wa.me/919553299745?text=Hi%20Sky%20Square%20Infra%20Team!%20I%20am%20interested%20in%20a%20project%20consultation." 
                                target="_blank" 
                                rel="noopener noreferrer"
                                title="WhatsApp"
                                className="hover-trigger group flex items-center justify-center w-12 h-12 rounded-full border border-surface/30 hover:border-accent hover:bg-accent/10 transition-all duration-500"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16" className="text-surface group-hover:text-accent transition-colors duration-500 group-hover:scale-110">
                                    <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"/>
                                </svg>
                            </Link>
                        </li>
                    </ul>
                </div>
                
                <div className="col-span-12 mt-12 md:mt-24 font-mono text-xs uppercase tracking-widest text-surface/30">
                    © {new Date().getFullYear()} Sky Square Infra. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
