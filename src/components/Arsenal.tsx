import type { Dictionary } from "@/i18n";
import { ScrollReveal } from "./ScrollReveal";

export function Arsenal({ dict }: { dict: Dictionary }) {
  const items = [
    { key: "build" as const, num: "01" },
    { key: "design" as const, num: "02" },
    { key: "market" as const, num: "03" },
    { key: "lead" as const, num: "04" },
  ];

  return (
    <section id="arsenal" className="relative">
      <div className="section-divider" />

      <div className="py-28 lg:py-40 px-6 lg:px-12">
        <div className="max-w-[1400px] mx-auto">
          {/* Header -- left-aligned, distinct */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8">
              <ScrollReveal>
                <span className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] font-display font-semibold text-[var(--color-accent-deep)]">
                  <span className="w-8 h-px bg-[var(--color-accent)]" />
                  {dict.arsenal.label}
                </span>
              </ScrollReveal>

              <ScrollReveal delay={100}>
                <h2 className="mt-8 font-display font-bold text-4xl md:text-5xl lg:text-6xl xl:text-7xl tracking-[-0.03em] leading-[1.05]">
                  {dict.arsenal.title}{" "}
                  <span className="text-accent-gradient">
                    {dict.arsenal.titleAccent}
                  </span>
                </h2>
              </ScrollReveal>

              <ScrollReveal delay={200}>
                <p className="mt-6 text-lg text-[var(--color-ink-muted)] max-w-xl">
                  {dict.arsenal.subtitle}
                </p>
              </ScrollReveal>
            </div>
          </div>

          {/* Staggered card layout */}
          <div className="mt-20 lg:mt-28 space-y-0">
            {items.map(({ key, num }, i) => (
              <ScrollReveal key={key} delay={i * 100}>
                <div className={`group relative border-t border-[var(--color-divider)] ${
                  i === items.length - 1 ? "border-b" : ""
                }`}>
                  <div className={`grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 py-10 lg:py-14 items-center`}>
                    {/* Number */}
                    <div className="lg:col-span-1">
                      <span className="font-display text-sm font-bold text-[var(--color-ink-faint)] tracking-wider">
                        {num}
                      </span>
                    </div>

                    {/* Title */}
                    <div className={`lg:col-span-3 ${i % 2 === 0 ? "lg:col-start-2" : "lg:col-start-2"}`}>
                      <h3 className="font-display font-bold text-3xl lg:text-4xl tracking-[-0.02em] group-hover:text-[var(--color-accent-deep)] transition-colors duration-300">
                        {dict.arsenal[key].title}
                      </h3>
                    </div>

                    {/* Description */}
                    <div className={`lg:col-span-5 ${i % 2 === 0 ? "lg:col-start-6" : "lg:col-start-6"}`}>
                      <p className="text-[var(--color-ink-muted)] leading-relaxed lg:text-lg">
                        {dict.arsenal[key].desc}
                      </p>
                    </div>

                    {/* Accent element */}
                    <div className="hidden lg:flex lg:col-span-2 lg:col-start-11 justify-end">
                      <div className="w-10 h-10 border border-[var(--color-divider)] group-hover:border-[var(--color-accent)] group-hover:bg-[var(--color-accent)] transition-all duration-300 flex items-center justify-center">
                        <svg
                          className="w-4 h-4 text-[var(--color-ink-faint)] group-hover:text-white transition-colors duration-300 -rotate-45 group-hover:rotate-0"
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

                  {/* Hover accent line */}
                  <div className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full bg-[var(--color-accent)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
