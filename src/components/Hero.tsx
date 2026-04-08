import type { Dictionary, Locale } from "@/i18n";

export function Hero({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  return (
    <section className="relative min-h-screen flex flex-col justify-end overflow-hidden pb-12 lg:pb-20">
      {/* Geometric background */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Dot grid on the right */}
        <div className="absolute top-0 right-0 w-1/2 h-full geo-dots opacity-40" />
        {/* Accent line */}
        <div className="absolute top-[45%] left-0 w-full h-px bg-[var(--color-divider)]" />
        {/* Vertical accent */}
        <div className="absolute top-0 left-[8%] w-px h-full bg-[var(--color-divider)] hidden lg:block" />
        <div className="absolute top-0 right-[8%] w-px h-full bg-[var(--color-divider)] hidden lg:block" />
        {/* Cyan accent block */}
        <div className="absolute top-[15%] right-[5%] w-24 h-24 lg:w-40 lg:h-40 border-2 border-[var(--color-accent)] opacity-20 anim-float delay-300" />
        <div className="absolute bottom-[20%] left-[3%] w-16 h-16 lg:w-24 lg:h-24 bg-[var(--color-accent)] opacity-[0.06] anim-float delay-700" />
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-[1400px] mx-auto w-full px-6 lg:px-12">
        {/* Top label row */}
        <div className="pt-28 lg:pt-36 mb-8 lg:mb-12">
          <div className="flex items-center gap-4 anim-hero-slide delay-200">
            <div className="w-12 h-px bg-[var(--color-accent)]" />
            <span className="text-xs uppercase tracking-[0.3em] font-medium text-[var(--color-accent-deep)] font-display">
              {dict.hero.subtitle}
            </span>
          </div>
        </div>

        {/* Name -- massive, left-aligned, bleeds */}
        <div className="overflow-hidden">
          <h1 className="font-display font-bold tracking-[-0.04em] leading-[0.85] text-[clamp(3.5rem,12vw,11rem)] anim-hero-rise delay-300">
            {locale === "en" ? (
              <>
                <span className="block">Jimin</span>
                <span className="block text-outline">Kang</span>
              </>
            ) : (
              <>
                <span className="block">강지민</span>
                <span className="block text-outline text-[clamp(3rem,10vw,9rem)]">
                  Builder
                </span>
              </>
            )}
          </h1>
        </div>

        {/* Accent line */}
        <div className="mt-8 lg:mt-12 anim-line-grow delay-600 w-full max-w-md h-[2px] bg-[var(--color-accent)]" />

        {/* Bottom row -- split tagline + CTA */}
        <div className="mt-8 lg:mt-12 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div className="max-w-lg anim-hero-fade delay-700">
            <p className="text-lg lg:text-xl text-[var(--color-ink-muted)] leading-relaxed">
              {dict.hero.tagline}
            </p>
            <p className="mt-2 text-lg lg:text-xl font-semibold text-[var(--color-accent-deep)]">
              {dict.hero.tagline2}
            </p>
          </div>

          <div className="anim-hero-fade delay-1000 flex items-center gap-6">
            <a
              href="#manifesto"
              className="btn-primary inline-flex items-center gap-3 px-8 py-4 bg-[var(--color-ink)] text-[var(--color-surface)] text-sm font-display font-semibold uppercase tracking-[0.1em]"
            >
              <span>{dict.hero.cta}</span>
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </a>
          </div>
        </div>

        {/* Scroll indicator -- bottom left */}
        <div className="mt-16 lg:mt-24 anim-hero-fade delay-1200 flex items-center gap-3">
          <div className="relative w-5 h-8 border border-[var(--color-ink-faint)] rounded-full flex justify-center">
            <div className="w-[2px] h-2 bg-[var(--color-ink-faint)] rounded-full mt-1.5 animate-[float_2s_ease-in-out_infinite]" />
          </div>
          <span className="text-[11px] uppercase tracking-[0.2em] text-[var(--color-ink-faint)] font-medium">
            {dict.hero.scroll}
          </span>
        </div>
      </div>
    </section>
  );
}
