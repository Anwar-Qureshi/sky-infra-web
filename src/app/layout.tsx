import type { Metadata } from "next";
import { Inter, Playfair_Display, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";
import SmoothScroll from "@/components/SmoothScroll";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

export const metadata: Metadata = {
    title: "Sky Square Infra | Invisible Luxury",
    description: "A modern engineering powerhouse delivering excellence in the Telangana growth corridors.",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className={`${inter.variable} ${playfair.variable} ${jetbrains.variable}`}>
            <body className="relative overflow-x-hidden w-full">
                <SmoothScroll>
                    <div className="bg-noise pointer-events-none" />
                    <Cursor />
                    <Header />
                    {children}
                    <Footer />
                </SmoothScroll>
            </body>
        </html>
    );
}
