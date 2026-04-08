import type { Dictionary } from "@/i18n";
import { ScrollReveal, Marquee } from "./ScrollReveal";

export function Manifesto({ dict }: { dict: Dictionary }) {
  const stats = [
    { value: dict.manifesto.stat1Value, label: dict.manifesto.stat1Label },
    { value: dict.manifesto.stat2Value, label: dict.manifesto.stat2Label },
    { value: dict.manifesto.stat3Value, label: dict.manifesto.stat3Label },
  ];

  return (
    <section id="manifesto" className="relative">
      {/* Divider */}
      <div className="section-divider" />

      {/* Marquee band */}
      <div className="py-5 bg-[var(--color-ink)] overflow-hidden">
        <Marquee speed={25} className="text-[var(--color-surface)]">
          <span className="flex items-center gap-8 px-4 text-sm font-display font-semibold uppercase tracking-[0.2em] whitespace-nowrap">
            <span>Build</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" />
            <span>Design</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" />
            <span>Market</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" />
            <span>Lead</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" />
            <span>Ship</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" />
            <span>Repeat</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" />
          </span>
        </Marquee>
      </div>

      {/* Main manifesto content */}
      <div className="py-28 lg:py-40 px-6 lg:px-12">
        <div className="max-w-[1400px] mx-auto">
          {/* Label */}
          <ScrollReveal>
            <span className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] font-display font-semibold text-[var(--color-accent-deep)]">
              <span className="w-8 h-px bg-[var(--color-accent)]" />
              {dict.manifesto.label}
            </span>
          </ScrollReveal>

          {/* Heading */}
          <ScrollReveal delay={100}>
            <h2 className="mt-8 font-display font-bold text-4xl md:text-5xl lg:text-6xl xl:text-7xl tracking-[-0.03em] leading-[1.05] max-w-4xl">
              {dict.manifesto.title}
              <br />
              <span className="text-accent-gradient">
                {dict.manifesto.titleAccent}
              </span>
            </h2>
          </ScrollReveal>

          {/* Body — sits below heading, right-aligned on desktop */}
          <div className="mt-10 lg:mt-14 lg:ml-auto lg:max-w-xl">
            <ScrollReveal delay={200}>
              <p className="text-lg lg:text-xl text-[var(--color-ink-muted)] leading-[1.8] lg:leading-[1.9]">
                {dict.manifesto.body}
              </p>
            </ScrollReveal>
          </div>

          {/* Stats -- monumental, full-width */}
          <div className="mt-24 lg:mt-32">
            <div className="grid grid-cols-1 md:grid-cols-3">
              {stats.map((stat, i) => (
                <ScrollReveal key={i} delay={i * 150}>
                  <div className={`relative py-12 lg:py-16 ${
                    i < 2 ? "md:border-r border-[var(--color-divider)]" : ""
                  } ${i > 0 ? "border-t md:border-t-0 border-[var(--color-divider)]" : ""}`}>
                    <div className={`${i > 0 ? "md:pl-12 lg:pl-16" : ""} ${i < 2 ? "md:pr-12 lg:pr-16" : ""}`}>
                      <div className="stat-shimmer font-display font-bold text-6xl md:text-7xl lg:text-8xl tracking-[-0.03em]">
                        {stat.value}
                      </div>
                      <div className="mt-4 text-xs uppercase tracking-[0.2em] font-semibold text-[var(--color-ink-faint)]">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
