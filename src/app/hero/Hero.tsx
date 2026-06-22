import Link from "next/link"

export default function Hero() {
    return (
        <div>
            <div className="relative min-h-screen bg-[#0E1B16] pt-10">
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: "radial-gradient(circle, #E9A23B 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative mx-auto max-w-5xl px-6">
        <section className="motion-safe:animate-[fadeUp_0.6s_ease_both] py-24">
          <p className="font-mono text-xs tracking-widest text-[#7C9A82]">
            // based in Pasig City, PH
          </p>
          <h1 className="mt-4 max-w-2xl text-4xl font-bold leading-tight tracking-tight text-[#F3EFE6] sm:text-5xl">
            Full-stack developer building{" "}
            <span className="text-[#E9A23B]">AI-powered tools</span> for
            Philippine education.
          </h1>
          <p className="mt-4 max-w-xl text-[#F3EFE6]/60">
            Placeholder copy — swap this in the content phase.
          </p>
          <div className="mt-8 flex gap-4">
            <Link
              href="/projects"
              className="rounded-full bg-[#E9A23B] px-5 py-2.5 text-sm font-semibold text-[#0E1B16] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B]"
            >
              View projects
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-[#F3EFE6]/20 px-5 py-2.5 text-sm font-semibold text-[#F3EFE6] transition-colors duration-300 hover:border-[#E9A23B]/50 hover:text-[#E9A23B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B]"
            >
              Get in touch
            </Link>
          </div>
        </section>

        <section className="motion-safe:animate-[fadeUp_0.6s_ease_0.1s_both] pb-24">
          <h2 className="font-mono text-xs tracking-widest text-[#7C9A82]">
            FEATURED PROJECT
          </h2>

          <Link
            href="/projects"
            className="group mt-4 block rounded-2xl border border-[#F3EFE6]/10 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#E9A23B]/40 hover:bg-[#E9A23B]/5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-2xl font-bold text-[#F3EFE6]">LuminaPH</h3>
                <p className="mt-2 max-w-md text-sm text-[#F3EFE6]/60">
                  AI-powered LMS built for Philippine classrooms — Next.js,
                  Supabase, and Groq/Llama under the hood.
                </p>
                <div className="mt-4 flex gap-2 font-mono text-[11px] text-[#7C9A82]">
                  <span className="rounded-full border border-[#7C9A82]/30 px-2 py-1">
                    Next.js
                  </span>
                  <span className="rounded-full border border-[#7C9A82]/30 px-2 py-1">
                    Supabase
                  </span>
                  <span className="rounded-full border border-[#7C9A82]/30 px-2 py-1">
                    Groq
                  </span>
                </div>
              </div>
              <span className="text-[#E9A23B] transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </div>
          </Link>
        </section>
      </div>
    </div>
        </div>
    )
}