import Hero from "@/components/Hero";
import Ethos from "@/components/Ethos";
import Services from "@/components/Services";
import Archive from "@/components/Archive";

export default function Home() {
    return (
        <main className="flex min-h-screen flex-col items-center w-full">
            <Hero />
            <Ethos />
            <Archive />
            <Services />
        </main>
    );
}
