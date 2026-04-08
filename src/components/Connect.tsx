import type { Dictionary } from "@/i18n";
import { ScrollReveal } from "./ScrollReveal";

export function Connect({ dict }: { dict: Dictionary }) {
  return (
    <section id="connect" className="relative">
      <div className="section-divider" />

      <div className="py-28 lg:py-40 px-6 lg:px-12">
        <div className="max-w-[1400px] mx-auto">
          {/* Full-bleed dark card */}
          <ScrollReveal>
            <div className="relative overflow-hidden bg-[var(--color-ink)] text-[var(--color-surface)] p-10 md:p-16 lg:p-24">
              {/* Geometric decorations */}
              <div className="absolute top-0 right-0 w-[300px] h-[300px] lg:w-[500px] lg:h-[500px]">
                <div className="absolute inset-0 border border-white/[0.04] rounded-full" />
                <div className="absolute inset-8 border border-white/[0.04] rounded-full" />
                <div className="absolute inset-16 border border-white/[0.04] rounded-full" />
                <div className="absolute inset-24 border border-white/[0.04] rounded-full" />
              </div>

              {/* Accent corner */}
              <div className="absolute top-0 left-0 w-24 h-24 lg:w-32 lg:h-32">
                <div className="absolute top-0 left-0 w-full h-[2px] bg-[var(--color-accent)]" />
                <div className="absolute top-0 left-0 h-full w-[2px] bg-[var(--color-accent)]" />
              </div>

              {/* Dot pattern */}
              <div className="absolute bottom-0 left-0 w-1/3 h-1/2 geo-dots opacity-[0.03]" />

              <div className="relative z-10">
                <ScrollReveal delay={100}>
                  <span className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] font-display font-semibold text-[var(--color-accent)]">
                    <span className="w-8 h-px bg-[var(--color-accent)]" />
                    {dict.connect.label}
                  </span>
                </ScrollReveal>

                <ScrollReveal delay={200}>
                  <h2 className="mt-8 font-display font-bold text-4xl md:text-5xl lg:text-7xl xl:text-8xl tracking-[-0.03em] leading-[1.05] max-w-4xl">
                    {dict.connect.title}
                    <br />
                    <span className="text-accent-gradient">
                      {dict.connect.titleAccent}
                    </span>
                  </h2>
                </ScrollReveal>

                <ScrollReveal delay={300}>
                  <p className="mt-8 text-lg lg:text-xl text-white/50 max-w-xl leading-relaxed">
                    {dict.connect.subtitle}
                  </p>
                </ScrollReveal>

                <ScrollReveal delay={400}>
                  <div className="mt-12 flex flex-col sm:flex-row items-start gap-6">
                    <a
                      href={`mailto:${dict.connect.emailPlaceholder}`}
                      className="group inline-flex items-center gap-4 px-10 py-5 bg-[var(--color-accent)] text-[var(--color-ink)] text-sm font-display font-bold uppercase tracking-[0.1em] hover:bg-[#22d3ee] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_-15px_rgba(6,182,212,0.4)]"
                    >
                      {dict.connect.cta}
                      <svg
                        className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                        />
                      </svg>
                    </a>

                    <span className="text-sm text-white/30 font-mono self-center">
                      {dict.connect.emailPlaceholder}
                    </span>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
