"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { siteConfig } from "@/data/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-200 ease-calm ${
        scrolled || menuOpen
          ? "border-b border-slate-border/25 bg-onyx-canvas/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-[1200px] items-center justify-between px-6 md:px-10">
        <Link
          href="/"
          className="inline-flex items-center gap-3 whitespace-nowrap font-display text-[1.125rem] font-medium tracking-[0.01em] text-ivory-text transition-colors duration-200 ease-calm hover:text-pure-white"
          onClick={() => setMenuOpen(false)}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            className="h-6 w-6 text-ivory-text"
          >
            <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.35" />
            <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.35" />
            <circle cx="12" cy="12" r="1.5" fill="currentColor" />
          </svg>
          <span>{siteConfig.name}</span>
        </Link>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-1 md:flex"
        >
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-[40px] px-4 py-2 mercury-body-sm text-ivory-text/90 transition-colors duration-200 ease-calm hover:bg-obsidian-button hover:text-ivory-text whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/#contacto"
            className="hidden md:inline-flex btn-mercury-cobalt px-5 py-2.5 text-[14px]"
          >
            Iniciar proyecto
          </Link>

          <button
            type="button"
            className="btn-mercury-ghost px-4 py-2 text-[14px] md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? "Cerrar" : "Menú"}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Navegación móvil"
          className="mx-6 mb-5 rounded-[12px] bg-graphite-card p-5 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block rounded-[40px] px-4 py-2.5 mercury-body text-ivory-text transition-colors duration-200 ease-calm hover:bg-obsidian-button"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 pt-4 border-t border-slate-border/25">
            <Link
              href="/#contacto"
              onClick={() => setMenuOpen(false)}
              className="btn-mercury-cobalt w-full py-3 text-center"
            >
              Iniciar proyecto
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
