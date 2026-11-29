import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";

export function Hero() {
  const { hero } = siteConfig;

  return (
    <section className="warm-hero-glow relative border-b border-border py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <span className="font-mono text-xs tracking-wider text-accent">
            00 {"//"} FULL-STACK &amp; PRODUCTOS DIGITALES
          </span>

          <h1 className="mt-5 font-display text-[clamp(2.6rem,6vw,4.75rem)] font-black leading-[0.98] text-foreground">
            {hero.headline}
          </h1>

          <p className="mt-6 max-w-[54ch] font-sans text-base leading-relaxed text-muted md:text-lg">
            {hero.supportingCopy}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href={hero.ctaHref}
              className="btn-amber-primary px-6 py-3"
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
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>

            <Link
              href="#proyectos"
              className="font-mono text-xs text-muted underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              Ver proyectos -&gt;
            </Link>
          </div>
        </div>

        <div className="mt-14 rounded-xl border border-border bg-surface p-2 transition-colors hover:border-accent/40 md:p-3">
          <div className="relative aspect-16/9 w-full overflow-hidden rounded-lg bg-background">
            <Image
              src="/images/case-fintech-dark.jpg"
              alt="Interfaz oscura de plataforma web desarrollada a medida"
              fill
              priority
              sizes="(max-width: 768px) 92vw, 1120px"
              className="object-cover grayscale-[0.28] contrast-[1.05]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
