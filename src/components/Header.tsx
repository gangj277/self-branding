"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import type { Dictionary, Locale } from "@/i18n";

export function Header({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const otherLocale = locale === "en" ? "ko" : "en";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "#manifesto", label: dict.header.about },
    { href: "#arsenal", label: dict.header.arsenal },
    { href: "#projects", label: dict.header.projects },
    { href: "#harnesses", label: dict.header.harnesses },
    { href: "#connect", label: dict.header.contact },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[var(--color-surface)]/90 backdrop-blur-xl border-b border-[var(--color-divider)]"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-[1400px] px-6 lg:px-12 py-5 flex items-center justify-between">
        {/* Monogram */}
        <Link
          href={`/${locale}`}
          className="font-display text-xl font-bold tracking-tight relative group"
        >
          <span className="relative z-10">
            {locale === "en" ? "JK" : "강"}
          </span>
          <span className="absolute -bottom-0.5 left-0 w-full h-[3px] bg-[var(--color-accent)] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative px-4 py-2 text-[13px] uppercase tracking-[0.15em] font-medium text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors duration-200 group"
            >
              {link.label}
              <span className="absolute bottom-1 left-4 right-4 h-px bg-[var(--color-accent)] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </a>
          ))}

          <div className="w-px h-5 bg-[var(--color-divider)] mx-3" />

          <Link
            href={`/${otherLocale}`}
            className="text-[13px] font-semibold tracking-wide px-3 py-1.5 border border-[var(--color-ink)] text-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-surface)] transition-all duration-200"
          >
            {locale === "en" ? "KO" : "EN"}
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 relative w-10 h-10 flex items-center justify-center"
          aria-label="Toggle menu"
        >
          <span
            className={`absolute block w-5 h-[1.5px] bg-[var(--color-ink)] transition-all duration-300 ${
              menuOpen ? "rotate-45" : "-translate-y-1.5"
            }`}
          />
          <span
            className={`absolute block w-5 h-[1.5px] bg-[var(--color-ink)] transition-all duration-300 ${
              menuOpen ? "opacity-0 scale-x-0" : ""
            }`}
          />
          <span
            className={`absolute block w-5 h-[1.5px] bg-[var(--color-ink)] transition-all duration-300 ${
              menuOpen ? "-rotate-45" : "translate-y-1.5"
            }`}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          menuOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-[var(--color-surface)] border-t border-[var(--color-divider)] px-6 py-8 flex flex-col gap-1">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="py-3 text-lg font-display font-semibold text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] border-b border-[var(--color-divider)] transition-colors"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              {link.label}
            </a>
          ))}
          <Link
            href={`/${otherLocale}`}
            className="mt-4 inline-flex self-start text-sm font-semibold tracking-wide px-4 py-2 border border-[var(--color-ink)] text-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-surface)] transition-all"
          >
            {locale === "en" ? "한국어로 보기" : "View in English"}
          </Link>
        </div>
      </div>
    </header>
  );
}
