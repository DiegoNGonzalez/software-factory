import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons/src";
import { siteConfig } from "@/data/site";

export function Hero() {
  const { hero } = siteConfig;

  return (
    <section className="warm-hero-glow relative border-b border-border py-24 md:py-36">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <span className="font-mono text-xs tracking-wider text-accent">
            00 {"//"} FULL-STACK &amp; PRODUCTO
          </span>

          <h1 className="mt-5 font-display text-[clamp(2.6rem,6vw,4.75rem)] font-black leading-[0.98] text-foreground">
            {hero.headline}
          </h1>

          <p className="mt-6 max-w-[54ch] font-sans text-base leading-relaxed text-muted md:text-lg">
            {hero.supportingCopy}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href={hero.ctaHref}
              className="btn-amber-primary px-6 py-3"
            >
              <span>{hero.ctaLabel}</span>
              <ArrowRightIcon size={16} />
            </Link>

            <Link
              href="#proyectos"
              className="btn-amber-secondary px-6 py-3"
            >
              <span>Ver proyectos</span>
              <ArrowRightIcon size={15} className="text-accent" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
