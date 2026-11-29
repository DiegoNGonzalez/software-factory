"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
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

  return (
    <header className="relative z-40 border-b border-iron/40 bg-void">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-4 md:px-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 whitespace-nowrap font-display text-[1.125rem] font-medium tracking-[-0.03em] text-chalk transition-colors duration-180 ease-unicorn hover:text-lavender-beam"
          onClick={() => setMenuOpen(false)}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            className="h-5 w-5 text-lavender-beam"
          >
            <rect
              x="2.5"
              y="2.5"
              width="15"
              height="15"
              rx="2"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <path
              d="M7 13L13 7M13 7H8.5M13 7V11.5"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>{siteConfig.name}</span>
        </Link>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-5 md:flex"
        >
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="unicorn-caption font-medium text-pearl transition-colors duration-180 ease-unicorn hover:text-chalk whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/#contacto"
            className="hidden md:inline-flex btn-unicorn-primary px-3.5 py-2"
          >
            Iniciar proyecto
          </Link>

          <button
            type="button"
            className="btn-unicorn-ghost px-3.5 py-2 md:hidden"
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
          className="mx-6 mb-4 unicorn-card p-5 md:hidden"
        >
          <ul className="flex flex-col gap-2">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block rounded-[3px] px-3 py-2 unicorn-body text-pearl transition-colors duration-180 ease-unicorn hover:bg-slate hover:text-chalk"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-iron/60 pt-4">
            <Link
              href="/#contacto"
              onClick={() => setMenuOpen(false)}
              className="btn-unicorn-primary w-full py-2.5 text-center"
            >
              Iniciar proyecto
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
