"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRightIcon,
  CloseIcon,
  MenuIcon,
  MoonIcon,
  SunIcon,
} from "@/components/icons/src";
import { siteConfig } from "@/data/site";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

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

  function toggleTheme() {
    const root = document.documentElement;
    const nextDark = !root.classList.contains("dark");
    root.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem("theme", nextDark ? "dark" : "light");
    } catch {
      // ignore storage failures in restricted contexts
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 whitespace-nowrap font-display text-lg font-bold tracking-tight text-foreground transition-colors hover:text-accent"
          onClick={() => setMenuOpen(false)}
        >
          <span className="font-mono text-sm text-accent">{"//"}</span>
          <span>{siteConfig.name}</span>
        </Link>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-6 lg:flex"
        >
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted transition-colors hover:text-foreground whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Cambiar tema claro u oscuro"
            title="Cambiar tema claro u oscuro"
            className="btn-amber-secondary h-9 w-9 p-0"
          >
            <SunIcon size={18} className="hidden dark:block" />
            <MoonIcon size={18} className="block dark:hidden" />
          </button>

          <Link
            href="/#contacto"
            className="hidden lg:inline-flex btn-amber-primary whitespace-nowrap px-4 py-2"
          >
            <span>Iniciar proyecto</span>
            <ArrowRightIcon size={16} />
          </Link>

          <button
            type="button"
            className="btn-amber-secondary h-9 w-9 p-0 lg:hidden"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Navegación móvil"
          className="border-t border-border bg-surface px-6 py-5 lg:hidden"
        >
          <ul className="flex flex-col gap-2">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block rounded-lg px-3 py-2 text-base font-medium text-foreground transition-colors hover:bg-background hover:text-accent"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-border pt-4">
            <Link
              href="/#contacto"
              onClick={() => setMenuOpen(false)}
              className="btn-amber-primary w-full py-2.5 text-center"
            >
              <span>Iniciar proyecto</span>
              <ArrowRightIcon size={16} />
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
