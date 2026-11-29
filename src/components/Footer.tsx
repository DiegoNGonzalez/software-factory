import Link from "next/link";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-iron/40 bg-void py-14 md:py-16">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Link
              href="/"
              className="font-display text-[1.125rem] font-medium tracking-[-0.03em] text-chalk transition-colors duration-180 ease-unicorn hover:text-lavender-beam"
            >
              {siteConfig.name}
            </Link>
            <p className="unicorn-body mt-3 max-w-[46ch] text-fog">
              {siteConfig.footerTagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 unicorn-caption text-pearl">
            <a
              href={`mailto:${siteConfig.email}`}
              className="border-b border-transparent pb-0.5 transition-[color,border-color] duration-180 ease-unicorn hover:border-lavender-beam hover:text-chalk"
            >
              {siteConfig.email}
            </a>
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="border-b border-transparent pb-0.5 transition-[color,border-color] duration-180 ease-unicorn hover:border-lavender-beam hover:text-chalk"
            >
              GitHub
            </a>
            <a
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="border-b border-transparent pb-0.5 transition-[color,border-color] duration-180 ease-unicorn hover:border-lavender-beam hover:text-chalk"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-iron/40 pt-6 flex flex-col gap-2 unicorn-caption text-ash sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular-nums">
            {siteConfig.name} (@{siteConfig.handle}), 2026
          </p>
          <p>{siteConfig.roleTitle}</p>
        </div>
      </div>
    </footer>
  );
}
