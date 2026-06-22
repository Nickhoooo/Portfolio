import Link from "next/link";
import Image from "next/image";
import { projects } from "@/data/projects";
import Navbar from "../navbar/Navbar";

export default function ProjectsPage() {
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative bg-[#0E1B16] py-28 overflow-hidden">

        <>
          <Navbar />
        </>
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
          // projects
        </p>
        <h2 className="mt-3 text-3xl font-bold text-[#F3EFE6]">
          Things I&apos;ve Built
        </h2>

        {/* Featured card — image left, content right */}
        {featured && (
          <div className="mt-10 group rounded-2xl border border-[#F3EFE6]/10 bg-[#F3EFE6]/[0.02] p-8 transition-all duration-300 hover:border-[#E9A23B]/40 hover:bg-[#E9A23B]/5 hover:-translate-y-1">
            <div className="flex flex-col sm:flex-row gap-8 items-start">

              {/* Left — Image */}
              <div className="w-full sm:w-[280px] flex-shrink-0 mt-6">
                {featured.image ? (
                  <Image
                    src={featured.image}
                    alt={featured.title}
                    width={280}
                    height={180}
                    className="rounded-xl object-cover w-full h-[180px] border border-[#F3EFE6]/10"
                  />
                ) : (
                  // Placeholder if no image yet
                  <div className="w-full h-[180px] rounded-xl border border-[#F3EFE6]/10 bg-[#F3EFE6]/5 flex items-center justify-center">
                    <span className="font-mono text-xs text-[#7C9A82]">screenshot coming soon</span>
                  </div>
                )}
              </div>

              {/* Right — Content */}
              <div className="flex-1">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E9A23B]/30 bg-[#E9A23B]/10 px-3 py-1 font-mono text-[10px] tracking-widest text-[#E9A23B]">
                  ✦ FEATURED PROJECT
                </span>

                <h3 className="mt-4 text-3xl font-bold text-[#F3EFE6]">
                  {featured.title}
                </h3>
                <p className="mt-3 text-[#F3EFE6]/60 leading-relaxed text-sm">
                  {featured.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {featured.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#7C9A82]/30 px-3 py-1 font-mono text-xs text-[#7C9A82]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex gap-4">
                  {featured.link && (
                    <a
                      href={featured.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn flex items-center gap-2 rounded-full bg-[#E9A23B] px-5 py-2 text-sm font-semibold text-[#0E1B16] transition-all duration-300 hover:bg-transparent hover:text-[#E9A23B] border border-[#E9A23B]"
                    >
                      Live demo
                      <span className="transition-transform duration-300 group-hover/btn:translate-x-0.5">↗</span>
                    </a>
                  )}
                  {featured.github && (
                    <a
                      href={featured.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-full border border-[#F3EFE6]/20 px-5 py-2 text-sm font-semibold text-[#F3EFE6] transition-all duration-300 hover:border-[#E9A23B]/40 hover:text-[#E9A23B]"
                    >
                      GitHub ↗
                    </a>
                  )}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Grid — rest of projects */}
        {rest.length > 0 && (
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {rest.map((project) => (
              <div
                key={project.slug}
                className="group rounded-2xl border border-[#F3EFE6]/10 bg-[#F3EFE6]/[0.02] p-6 transition-all duration-300 hover:border-[#E9A23B]/40 hover:bg-[#E9A23B]/5 hover:-translate-y-1"
              >
                {/* Small image on grid cards */}
                {project.image && (
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={400}
                    height={160}
                    className="rounded-xl object-cover w-full h-[140px] border border-[#F3EFE6]/10 mb-4"
                  />
                )}

                <h3 className="text-xl font-bold text-[#F3EFE6]">{project.title}</h3>
                <p className="mt-2 text-sm text-[#F3EFE6]/60 leading-relaxed">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#7C9A82]/30 px-3 py-1 font-mono text-xs text-[#7C9A82]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex gap-3">
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-[#E9A23B] hover:underline underline-offset-4"
                    >
                      Live ↗
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-[#F3EFE6]/50 hover:text-[#E9A23B] transition-colors duration-300"
                    >
                      GitHub ↗
                    </a>
                  )}
                  {!project.link && !project.github && (
                    <span className="font-mono text-xs text-[#7C9A82]">coming soon</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}