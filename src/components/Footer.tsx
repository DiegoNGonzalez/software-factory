import Link from "next/link";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/60 py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-display text-lg font-bold tracking-tight text-foreground transition-colors hover:text-accent"
            >
              <span className="font-mono text-sm text-accent">{"//"}</span>
              <span>{siteConfig.name}</span>
            </Link>
            <p className="mt-3 max-w-[46ch] font-sans text-sm leading-relaxed text-muted">
              {siteConfig.footerTagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 font-mono text-xs text-muted">
            <a
              href={`mailto:${siteConfig.email}`}
              className="underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              {siteConfig.email}
            </a>
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              GitHub -&gt;
            </a>
            <a
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              LinkedIn -&gt;
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 flex flex-col gap-2 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular-nums">
            {siteConfig.name} (@{siteConfig.handle}) // 2026
          </p>
          <p>{siteConfig.roleTitle}</p>
        </div>
      </div>
    </footer>
  );
}
