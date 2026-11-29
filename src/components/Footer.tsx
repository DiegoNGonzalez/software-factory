import Link from "next/link";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-slate-border/25 bg-onyx-canvas py-14 md:py-16">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Link
              href="/"
              className="font-display text-[1.125rem] font-medium tracking-[0.01em] text-ivory-text transition-colors duration-200 ease-calm hover:text-pure-white"
            >
              {siteConfig.name}
            </Link>
            <p className="mercury-body text-ash-text mt-3 max-w-[46ch]">
              {siteConfig.footerTagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 mercury-body-sm text-ivory-text">
            <a
              href={`mailto:${siteConfig.email}`}
              className="rounded-[40px] px-4 py-2 transition-colors duration-200 ease-calm hover:bg-obsidian-button"
            >
              {siteConfig.email}
            </a>
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-[40px] px-4 py-2 transition-colors duration-200 ease-calm hover:bg-obsidian-button"
            >
              GitHub
            </a>
            <a
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-[40px] px-4 py-2 transition-colors duration-200 ease-calm hover:bg-obsidian-button"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-border/25 pt-6 flex flex-col gap-2 mercury-caption text-ash-text sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular-nums">
            {siteConfig.name} (@{siteConfig.handle}), 2026
          </p>
          <p>{siteConfig.roleTitle}</p>
        </div>
      </div>
    </footer>
  );
}
