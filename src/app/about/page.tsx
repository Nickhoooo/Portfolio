import Navbar from "../navbar/Navbar";

export default function About() {
  return (

    <>
    <>
        <Navbar/>
    </>
    

    <section id="about" className="bg-[#0E1B16] py-34">

      <div className="mx-auto max-w-5xl px-6">

        {/* Section label */}
        <p className="font-mono text-xs tracking-widest text-[#7C9A82]">
          // about me
        </p>

        {/* Bio + Photo */}
        <div className="mt-8 flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          
          {/* Left — Bio */}
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold text-[#F3EFE6]">
              Hi, I&apos;m Nico Jay.
            </h2>
            <p className="mt-4 text-[#F3EFE6]/70 leading-relaxed">
              I&apos;m a Computer Science student based in Metro Manila, PH, focused on
              building full-stack web applications. I love turning real problems into
              working products — from architecture decisions down to the last pixel.
              Currently looking for a Web Developer Intern role where I can contribute
              to real products and keep learning fast.
            </p>

            {/* Status badge */}
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#E9A23B]/30 bg-[#E9A23B]/10 px-4 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#E9A23B] animate-pulse" />
              <span className="font-mono text-xs text-[#E9A23B]">
                Open to internship opportunities
              </span>
            </div>
          </div>

          {/* Right — Photo placeholder */}
          <div className="flex-shrink-0">
            <div className="h-48 w-48 rounded-2xl border border-[#F3EFE6]/10 bg-[#F3EFE6]/5 flex items-center justify-center text-[#7C9A82] text-sm font-mono">
             <img src="/Nico.jpg" alt="Nico Jay" className="h-48 w-48 rounded-2xl object-cover" />
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="mt-16">
          <p className="font-mono text-xs tracking-widest text-[#7C9A82]">
            // skills
          </p>
          <div className="mt-6 grid gap-8 sm:grid-cols-3">
            
            <div>
              <h3 className="text-sm font-semibold text-[#E9A23B] mb-3">Frontend</h3>
              <div className="flex flex-wrap gap-2">
                {["Next.js", "React", "Tailwind CSS", "TypeScript"].map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[#7C9A82]/30 px-3 py-1 font-mono text-xs text-[#F3EFE6]/70"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[#E9A23B] mb-3">Backend</h3>
              <div className="flex flex-wrap gap-2">
                {["Supabase", "PostgreSQL", "REST APIs", "RLS / Auth"].map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[#7C9A82]/30 px-3 py-1 font-mono text-xs text-[#F3EFE6]/70"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[#E9A23B] mb-3">Tools / Infra</h3>
              <div className="flex flex-wrap gap-2">
                {["Git", "Vercel", "Groq / Llama", "VS Code"].map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[#7C9A82]/30 px-3 py-1 font-mono text-xs text-[#F3EFE6]/70"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Education */}
        <div className="mt-16">
          <p className="font-mono text-xs tracking-widest text-[#7C9A82]">
            // education
          </p>
          <div className="mt-6 rounded-2xl border border-[#F3EFE6]/10 p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-[#F3EFE6]">
                  Bachelor of Science in Computer Science
                </h3>
                <p className="mt-1 text-[#F3EFE6]/60 text-sm">
                  Arellano University, Pasig City, PH
                </p>
              </div>
              <span className="font-mono text-xs text-[#7C9A82] whitespace-nowrap">
                Expected 2028
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
    </>
    
  );
}