import type { Dictionary } from "@/i18n";

export function Footer({ dict }: { dict: Dictionary }) {
  return (
    <footer className="border-t border-[var(--color-divider)]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-10 lg:py-14">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          {/* Left -- monogram + copyright */}
          <div className="flex items-center gap-6">
            <span className="font-display text-2xl font-bold tracking-tight text-[var(--color-ink)]">
              JK
            </span>
            <div className="w-px h-5 bg-[var(--color-divider)]" />
            <p className="text-xs text-[var(--color-ink-faint)] tracking-wide">
              {dict.footer.copyright}
            </p>
          </div>

          {/* Right */}
          <p className="text-xs text-[var(--color-ink-faint)] font-mono tracking-wide">
            {dict.footer.builtWith}
          </p>
        </div>
      </div>
    </footer>
  );
}
