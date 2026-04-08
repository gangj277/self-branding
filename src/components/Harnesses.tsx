import type { Dictionary } from "@/i18n";
import { ScrollReveal } from "./ScrollReveal";

const categoryIcons = [
  // Creative Production
  <svg key="creative" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 01-1.125-1.125M3.375 19.5h1.5C5.496 19.5 6 18.996 6 18.375m-2.625 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125m1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125m0 3.75h-1.5A1.125 1.125 0 0118 18.375M20.625 4.5H3.375m17.25 0c.621 0 1.125.504 1.125 1.125M20.625 4.5h-1.5C18.504 4.5 18 5.004 18 5.625m3.75 0v1.5c0 .621-.504 1.125-1.125 1.125M3.375 4.5c-.621 0-1.125.504-1.125 1.125M3.375 4.5h1.5C5.496 4.5 6 5.004 6 5.625m-3.75 0v1.5c0 .621.504 1.125 1.125 1.125m0 0h1.5m-1.5 0c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125m1.5-3.75C5.496 8.25 6 7.746 6 7.125v-1.5M4.875 8.25C5.496 8.25 6 8.754 6 9.375v1.5m0-5.25v5.25m0-5.25C6 5.004 6.504 4.5 7.125 4.5h9.75c.621 0 1.125.504 1.125 1.125m1.125 2.625h1.5m-1.5 0A1.125 1.125 0 0118 7.125v-1.5m1.125 2.625c-.621 0-1.125.504-1.125 1.125v1.5m2.625-2.625c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125M18 5.625v5.25M7.125 12h9.75m-9.75 0A1.125 1.125 0 016 10.875M7.125 12C6.504 12 6 12.504 6 13.125m0-2.25C6 11.496 5.496 12 4.875 12M18 10.875c0 .621-.504 1.125-1.125 1.125M18 10.875c0 .621.504 1.125 1.125 1.125m-2.25 0c.621 0 1.125.504 1.125 1.125m-12 5.25v-5.25m0 5.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125m-12 0v-1.5c0-.621-.504-1.125-1.125-1.125M18 18.375v-5.25m0 5.25v-1.5c0-.621.504-1.125 1.125-1.125M18 13.125v1.5c0 .621.504 1.125 1.125 1.125M18 13.125c0-.621.504-1.125 1.125-1.125M6 13.125v1.5c0 .621-.504 1.125-1.125 1.125M6 13.125C6 12.504 5.496 12 4.875 12m-1.5 0h1.5m-1.5 0c-.621 0-1.125-.504-1.125-1.125v-1.5c0-.621.504-1.125 1.125-1.125m1.5 0h1.5m-1.5 0c-.621 0-1.125-.504-1.125-1.125v-1.5" />
  </svg>,
  // Research
  <svg key="research" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
  </svg>,
  // Marketing
  <svg key="marketing" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.34 15.84c-.688-.06-1.386-.09-2.09-.09H7.5a4.5 4.5 0 110-9h.75c.704 0 1.402-.03 2.09-.09m0 9.18c.253.962.584 1.892.985 2.783.247.55.06 1.21-.463 1.511l-.657.38c-.551.318-1.26.117-1.527-.461a20.845 20.845 0 01-1.44-4.282m3.102.069a18.03 18.03 0 01-.59-4.59c0-1.586.205-3.124.59-4.59m0 9.18a23.848 23.848 0 018.835 2.535M10.34 6.66a23.847 23.847 0 008.835-2.535m0 0A23.74 23.74 0 0018.795 3m.38 1.125a23.91 23.91 0 011.014 5.395m-1.014 8.855c-.118.38-.245.754-.38 1.125m.38-1.125a23.91 23.91 0 001.014-5.395m0-3.46c.495.413.811 1.035.811 1.73 0 .695-.316 1.317-.811 1.73m0-3.46a24.347 24.347 0 010 3.46" />
  </svg>,
  // Infrastructure
  <svg key="infra" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17l-5.384 3.06A1.5 1.5 0 014.5 17.018V6.982a1.5 1.5 0 011.536-1.212l5.384 3.061m0 6.34v-6.34m0 6.34L17.25 12l-5.83-3.17" />
  </svg>,
];

export function Harnesses({ dict }: { dict: Dictionary }) {
  const categories = dict.harnesses.categories;

  return (
    <section id="harnesses" className="relative">
      <div className="section-divider" />

      <div className="py-28 lg:py-40 px-6 lg:px-12 bg-[var(--color-ink)]">
        <div className="max-w-[1400px] mx-auto">
          {/* Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <ScrollReveal>
                <span className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] font-display font-semibold text-[var(--color-accent)]">
                  <span className="w-8 h-px bg-[var(--color-accent)]" />
                  {dict.harnesses.label}
                </span>
              </ScrollReveal>

              <ScrollReveal delay={100}>
                <h2 className="mt-8 font-display font-bold text-4xl md:text-5xl lg:text-6xl xl:text-7xl tracking-[-0.03em] leading-[1.05] text-[var(--color-surface)]">
                  {dict.harnesses.title}
                  <br />
                  <span className="text-accent-gradient">
                    {dict.harnesses.titleAccent}
                  </span>
                </h2>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-4 lg:col-start-9 flex flex-col items-start lg:items-end gap-4">
              <ScrollReveal delay={150}>
                <div className="flex items-baseline gap-3">
                  <span className="stat-shimmer font-display font-bold text-5xl lg:text-6xl tracking-tight">
                    {dict.harnesses.count}
                  </span>
                  <span className="text-xs uppercase tracking-[0.2em] text-white/30 font-semibold">
                    {dict.harnesses.countLabel}
                  </span>
                </div>
              </ScrollReveal>
            </div>
          </div>

          <ScrollReveal delay={200}>
            <p className="mt-8 text-lg lg:text-xl text-white/40 max-w-3xl leading-relaxed">
              {dict.harnesses.subtitle}
            </p>
          </ScrollReveal>

          {/* Category grid */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-px bg-white/[0.06]">
            {categories.map((cat, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="bg-[var(--color-ink)] p-8 lg:p-10 group hover:bg-white/[0.03] transition-colors duration-300">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-10 h-10 border border-white/10 flex items-center justify-center text-[var(--color-accent)]">
                      {categoryIcons[i]}
                    </div>
                    <h3 className="font-display font-bold text-lg text-[var(--color-surface)] tracking-tight">
                      {cat.name}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill, j) => (
                      <span
                        key={j}
                        className="inline-block px-3 py-1.5 text-[11px] font-mono text-white/50 border border-white/[0.08] hover:border-[var(--color-accent)]/40 hover:text-[var(--color-accent)] transition-colors duration-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Footer note */}
          <ScrollReveal delay={500}>
            <div className="mt-12 flex items-center gap-4">
              <div className="flex-1 h-px bg-white/[0.06]" />
              <p className="text-xs text-white/25 font-mono tracking-wide text-center max-w-lg">
                {dict.harnesses.footer}
              </p>
              <div className="flex-1 h-px bg-white/[0.06]" />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
