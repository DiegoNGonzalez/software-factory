import Link from "next/link";
import { siteConfig } from "@/data/site";

export function Hero() {
  const { hero } = siteConfig;

  return (
    <section className="relative flex min-h-[84svh] items-center justify-center overflow-hidden bg-void py-24 md:py-32">
      <div
        aria-hidden="true"
        className="unicorn-aurora-glow pointer-events-none absolute inset-0"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid grid-cols-6 md:grid-cols-12"
      >
        {Array.from({ length: 12 }).map((_, index) => (
          <div
            key={index}
            className="h-full border-r border-pearl/[0.04] bg-void/25 backdrop-blur-[2px]"
          />
        ))}
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-charcoal to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-[3px] border border-pearl/25 bg-graphite/80 px-3 py-1 unicorn-caption text-pearl">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-[3px] bg-lavender-beam"
            />
            <span>{siteConfig.roleTitle}</span>
          </div>

          <h1 className="unicorn-display mt-7">
            {hero.headline}
          </h1>

          <p className="unicorn-subheading mt-6 max-w-[52ch] text-fog">
            {hero.supportingCopy}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href={hero.ctaHref}
              className="btn-unicorn-primary px-5 py-2.5"
            >
              <span>{hero.ctaLabel}</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                fill="none"
                className="h-4 w-4"
              >
                <path
                  d="M3.5 8h9m0 0L9 4.5M12.5 8L9 11.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>

            <Link
              href="#proyectos"
              className="btn-unicorn-ghost px-5 py-2.5"
            >
              Ver casos de estudio
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
