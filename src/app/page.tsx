"use client";

import { useEffect, useState } from "react";
import facebook from "@/../public/facebook.svg";
import github from "@/../public/github.svg";
import instagram from "@/../public/instagram.svg";
import Hero from "@/app/hero/Hero";
import Navbar from "@/app/navbar/Navbar";
import { useRouter } from "next/navigation";

const TYPED_TEXT = "nico — full-stack dev, PH";

const SOCIALS = [
  { src: facebook.src, alt: "Facebook", href: "https://facebook.com" },
  { src: github.src, alt: "GitHub", href: "https://github.com" },
  { src: instagram.src, alt: "Instagram", href: "https://instagram.com" },
];

export default function Home() {
  const [showContent, setShowContent] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [typed, setTyped] = useState("");
  const router = useRouter();

  // Typewriter effect for the terminal-style eyebrow on the splash screen
  useEffect(() => {
    if (showContent) return;
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setTyped(TYPED_TEXT.slice(0, i));
      if (i >= TYPED_TEXT.length) clearInterval(interval);
    }, 45);
    return () => clearInterval(interval);
  }, [showContent]);

 const handleContinue = () => {
    setIsExiting(true);

    setTimeout(() => {
        setShowContent(true);
        router.push("/home");
    }, 420);
};

  if (!showContent) {
    return (
      <div
        className={`relative flex min-h-[100vh] flex-col items-center justify-center overflow-hidden bg-[#0E1B16] px-6 text-center transition-all duration-500 ${
          isExiting ? "scale-[1.03] opacity-0" : "opacity-100"
        }`}
      >
        {/* faint dot-grid, nods to graph paper / chalkboard */}
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage: "radial-gradient(circle, #E9A23B 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* ambient glow, drifts slowly */}
        <div className="motion-safe:animate-[float_9s_ease-in-out_infinite] absolute -top-40 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[#E9A23B]/20 blur-[110px]" />

        <div className="relative z-10 flex flex-col items-center gap-5">
          <div className="motion-safe:animate-[fadeUp_0.6s_ease_both] flex items-center justify-center gap-4">
            {SOCIALS.map((icon) => (
              <a
                key={icon.alt}
                href={icon.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={icon.alt}
                className="group flex h-11 w-11 items-center justify-center rounded-full border border-[#F3EFE6]/15 transition-all duration-300 hover:-translate-y-1 hover:border-[#E9A23B]/60 hover:bg-[#E9A23B]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B]"
              >
                <img
                  src={icon.src}
                  alt=""
                  className="w-5 opacity-60 brightness-0 invert transition-opacity duration-300 group-hover:opacity-100"
                />
              </a>
            ))}
          </div>

          <p className="motion-safe:animate-[fadeUp_0.6s_ease_0.1s_both] font-mono text-xs tracking-widest text-[#7C9A82]">
            $ whoami
          </p>

          <p className="h-5 font-mono text-sm text-[#E9A23B]">
            {typed}
            <span className="ml-0.5 animate-pulse">▌</span>
          </p>

          <div className="motion-safe:animate-[fadeUp_0.7s_ease_0.25s_both] mt-2">
            <h1 className="text-4xl font-bold leading-[1.05] tracking-tight text-[#F3EFE6] sm:text-6xl">
              WELCOME TO MY
            </h1>
            <h1 className="text-4xl font-bold leading-[1.05] tracking-tight text-[#F3EFE6] sm:text-6xl">
              PORTFOLIO
            </h1>
          </div>

          <button
            onClick={handleContinue}
            className="motion-safe:animate-[fadeUp_0.7s_ease_0.4s_both] group relative mt-6 flex h-12 w-[220px] items-center justify-center rounded-full border border-[#E9A23B]/40 bg-[#E9A23B] text-sm font-semibold text-[#0E1B16] transition-colors duration-300 hover:bg-transparent hover:text-[#E9A23B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B]"
          >
            continue
          </button>
        </div>

        {/* Global keyframes — move these to globals.css once you're happy with them */}
        <style>{`
          @keyframes fadeUp {
            from { opacity: 0; transform: translateY(14px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes float {
            0%, 100% { transform: translate(-50%, 0); }
            50% { transform: translate(-50%, 26px); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <main>


    </main>
  );
}
