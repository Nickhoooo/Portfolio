"use client";

import { useState } from "react";
import Navbar from "../navbar/Navbar";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("nico@email.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="relative bg-[#0E1B16] py-28 overflow-hidden">

      <>
        <Navbar/>
      </>

      {/* Ambient glow — same as splash screen */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[400px] w-[600px] rounded-full bg-[#E9A23B]/10 blur-[120px] pointer-events-none" />

      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, #E9A23B 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative mx-auto max-w-5xl px-6">

        {/* Label */}
        <p className="font-mono text-xs tracking-widest text-[#7C9A82]">
          // contact
        </p>

        {/* Hero text */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#F3EFE6] leading-tight">
            Let&apos;s build something <br />
            <span className="text-[#E9A23B]">together.</span>
          </h2>
          <p className="text-[#F3EFE6]/40 text-sm font-mono">
            Based in Metro Manila · Available for internship
          </p>
        </div>

        {/* Info cards */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">

          {/* Location */}
          <div className="group rounded-2xl border border-[#7C9A82]/30 bg-[#F3EFE6]/[0.02] p-5 transition-all duration-300 hover:border-[#E9A23B]/40 hover:bg-[#E9A23B]/5 hover:-translate-y-1">
            <p className="font-mono text-[10px] tracking-widest text-[#7C9A82]">LOCATION</p>
            <p className="mt-2 text-lg font-bold text-[#F3EFE6]">Metro Manila</p>
            <p className="text-sm text-[#F3EFE6]/50">Philippines 🇵🇭</p>
          </div>

          {/* Status */}
          <div className="group rounded-2xl border border-[#7C9A82]/30 bg-[#F3EFE6]/[0.02] p-5 transition-all duration-300 hover:border-[#E9A23B]/40 hover:bg-[#E9A23B]/5 hover:-translate-y-1">
            <p className="font-mono text-[10px] tracking-widest text-[#7C9A82]">STATUS</p>
            <div className="mt-2 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#E9A23B] animate-pulse" />
              <p className="text-lg font-bold text-[#F3EFE6]">Open to Work</p>
            </div>
            <p className="text-sm text-[#F3EFE6]/50">Available for internship</p>
          </div>

          {/* Response */}
          <div className="group rounded-2xl border border-[#7C9A82]/30 bg-[#F3EFE6]/[0.02] p-5 transition-all duration-300 hover:border-[#E9A23B]/40 hover:bg-[#E9A23B]/5 hover:-translate-y-1">
            <p className="font-mono text-[10px] tracking-widest text-[#7C9A82]">RESPONSE TIME</p>
            <p className="mt-2 text-lg font-bold text-[#F3EFE6]">&lt; 24 hours</p>
            <p className="text-sm text-[#F3EFE6]/50">I don&apos;t ghost</p>
          </div>

        </div>

        {/* Divider */}
        <div className="mt-12 border-t border-[#F3EFE6]/10" />

        {/* Links row */}
        <div className="mt-8 flex flex-wrap gap-4">
          {[
            { label: "GitHub", value: "https://github.com/Nickhooo", href: "https://github.com/Nickhooo" },
            { label: "LinkedIn", value: "https://linkedin.com/in/nico-jay", href: "https://linkedin.com/in/dumayas-nico-jay" },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-full border border-[#F3EFE6]/10 px-5 py-2.5 transition-all duration-300 hover:border-[#E9A23B]/40 hover:bg-[#E9A23B]/5"
            >
              <span className="font-mono text-xs text-[#7C9A82]">{link.label}</span>
              <span className="text-sm text-[#F3EFE6]/70 group-hover:text-[#E9A23B] transition-colors duration-300">
                {link.value}
              </span>
              <span className="text-[#E9A23B] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                ↗
              </span>
            </a>
          ))}

          {/* Email — copy to clipboard */}
          <button
            onClick={copyEmail}
            className="group flex items-center gap-3 rounded-full border border-[#F3EFE6]/10 px-5 py-2.5 transition-all duration-300 hover:border-[#E9A23B]/40 hover:bg-[#E9A23B]/5"
          >
            <span className="font-mono text-xs text-[#7C9A82]">Email</span>
            <span className="text-sm text-[#F3EFE6]/70 group-hover:text-[#E9A23B] transition-colors duration-300">
             dumayasnick@gmail.com
            </span>
            <span className="font-mono text-[10px] text-[#E9A23B] transition-all duration-300">
              {copied ? "✓ copied!" : "copy"}
            </span>
          </button>
        </div>

        {/* Message form */}
        

      </div>
    </section>
  );
}