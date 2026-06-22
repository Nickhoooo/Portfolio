import Navbar from "@/app/navbar/Navbar";
import Hero from "../hero/Hero";
export default function home() {
    return (
        <main>
            <div>
                <Navbar />
            </div>
            <Hero />
        </main>
    );
}