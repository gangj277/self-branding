import type { Dictionary } from "@/i18n";
import { ScrollReveal } from "./ScrollReveal";

const gradients = [
  "from-[#083344] to-[#0e7490]",
  "from-[#1e1b4b] to-[#4338ca]",
  "from-[#292524] to-[#57534e]",
  "from-[#164e63] to-[#334155]",
  "from-[#1a2e05] to-[#4d7c0f]",
  "from-[#3b0764] to-[#7e22ce]",
  "from-[#7c2d12] to-[#c2410c]",
  "from-[#0c4a6e] to-[#075985]",
];

export function Projects({ dict }: { dict: Dictionary }) {
  const items = dict.projects.items;

  return (
    <section id="projects" className="relative">
      <div className="section-divider" />

      <div className="py-28 lg:py-40 px-6 lg:px-12">
        <div className="max-w-[1400px] mx-auto">
          {/* Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <ScrollReveal>
                <span className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] font-display font-semibold text-[var(--color-accent-deep)]">
                  <span className="w-8 h-px bg-[var(--color-accent)]" />
                  {dict.projects.label}
                </span>
              </ScrollReveal>

              <ScrollReveal delay={100}>
                <h2 className="mt-8 font-display font-bold text-4xl md:text-5xl lg:text-6xl xl:text-7xl tracking-[-0.03em] leading-[1.05]">
                  {dict.projects.title}{" "}
                  <span className="text-accent-gradient">
                    {dict.projects.titleAccent}
                  </span>
                </h2>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-4 lg:col-start-9 flex flex-col items-start lg:items-end gap-4">
              <ScrollReveal delay={150}>
                <div className="flex items-baseline gap-3">
                  <span className="stat-shimmer font-display font-bold text-5xl lg:text-6xl tracking-tight">
                    {dict.projects.totalCount}
                  </span>
                  <span className="text-xs uppercase tracking-[0.2em] text-[var(--color-ink-faint)] font-semibold">
                    {dict.projects.totalLabel}
                  </span>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={200}>
                <p className="text-[var(--color-ink-muted)] leading-relaxed lg:text-lg lg:text-right">
                  {dict.projects.subtitle}
                </p>
              </ScrollReveal>
            </div>
          </div>

          {/* Featured project — large card */}
          <div className="mt-16 lg:mt-20">
            <ScrollReveal>
              <div className="group relative overflow-hidden cursor-pointer aspect-[16/7] min-h-[300px]">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${gradients[0]} transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105`}
                />
                <div className="absolute inset-0 geo-dots opacity-10" />
                <div className="absolute inset-0 project-overlay" />

                <div className="absolute top-6 left-6 lg:top-10 lg:left-10">
                  <span className="inline-block px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-display font-semibold text-white/60 border border-white/20">
                    {items[0].tag}
                  </span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-10">
                  <div className="max-w-2xl">
                    <div className="font-display font-bold text-3xl lg:text-5xl text-white tracking-tight">
                      {items[0].name}
                    </div>
                    <p className="mt-3 text-sm lg:text-base text-white/50 leading-relaxed max-w-lg">
                      {items[0].desc}
                    </p>
                  </div>
                </div>

                <div className="absolute bottom-6 right-6 lg:bottom-10 lg:right-10">
                  <div className="w-12 h-12 border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:border-white transition-all duration-300">
                    <svg
                      className="w-5 h-5 text-white/60 group-hover:text-[var(--color-ink)] -rotate-45 group-hover:rotate-0 transition-all duration-300"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Grid — remaining projects */}
          <div className="mt-4 lg:mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
            {items.slice(1).map((project, i) => (
              <ScrollReveal key={i} delay={(i + 1) * 100}>
                <div className="group relative overflow-hidden cursor-pointer aspect-[4/3]">
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${gradients[(i + 1) % gradients.length]} transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105`}
                  />
                  <div className="absolute inset-0 geo-dots opacity-10" />
                  <div className="absolute inset-0 project-overlay" />

                  <div className="absolute top-5 left-5">
                    <span className="inline-block px-2.5 py-1 text-[9px] uppercase tracking-[0.2em] font-display font-semibold text-white/60 border border-white/20">
                      {project.tag}
                    </span>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <div className="font-display font-bold text-xl lg:text-2xl text-white tracking-tight">
                      {project.name}
                    </div>
                    <p className="mt-2 text-xs text-white/40 leading-relaxed line-clamp-2">
                      {project.desc}
                    </p>
                  </div>

                  <div className="absolute bottom-5 right-5">
                    <div className="w-9 h-9 border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:border-white transition-all duration-300">
                      <svg
                        className="w-3.5 h-3.5 text-white/60 group-hover:text-[var(--color-ink)] -rotate-45 group-hover:rotate-0 transition-all duration-300"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
