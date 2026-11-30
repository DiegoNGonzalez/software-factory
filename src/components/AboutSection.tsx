import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/icons/src";
import { aboutConfig, siteConfig } from "@/data/site";

export function AboutSection() {
  return (
    <section id="sobre-mi" className="border-b border-border py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-5">
            <div className="mx-auto w-full max-w-sm rounded-xl border border-border bg-surface p-2.5 transition-colors hover:border-accent/50 md:p-3 lg:max-w-none">
              <div className="relative aspect-4/5 w-full overflow-hidden rounded-lg bg-background">
                <Image
                  src={aboutConfig.image}
                  alt={aboutConfig.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 90vw, 420px"
                  className="object-cover object-top brightness-[0.93] contrast-[1.06] saturate-[0.82] sepia-[0.08] transition-all duration-300"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[#1c1610]/10 mix-blend-multiply dark:bg-[#1c1610]/20"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-30 transition-opacity dark:opacity-100"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 38%, transparent 44%, rgba(17, 17, 16, 0.58) 100%)",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-surface/75 via-surface/20 to-transparent"
                />
              </div>
              <div className="mt-3 flex items-center justify-between gap-3 px-1.5 font-mono text-xs">
                <span className="inline-flex items-center gap-1.5 text-foreground">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-accent"
                  />
                  <span>@{siteConfig.handle}</span>
                </span>
                <span className="text-muted">{aboutConfig.locationTag}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="font-mono text-xs tracking-wider text-accent">
              04 {"//"} SOBRE MÍ
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-foreground md:text-4xl">
              {aboutConfig.headline}
            </h2>

            <div className="mt-5 max-w-[58ch] space-y-4">
              {aboutConfig.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="font-sans text-base leading-relaxed text-muted"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <dl className="mt-8 grid grid-cols-1 divide-y divide-border rounded-xl border border-border bg-surface sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {aboutConfig.highlights.map((item) => (
                <div key={item.label} className="p-4 md:p-5">
                  <dt className="font-mono text-xs text-accent">{item.label}</dt>
                  <dd className="mt-1.5 font-sans text-sm font-medium text-foreground">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Link href="/#contacto" className="btn-amber-primary px-5 py-2.5">
                <span>{aboutConfig.ctaLabel}</span>
                <ArrowRightIcon size={16} />
              </Link>
              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-muted underline-offset-4 transition-colors hover:text-foreground hover:underline"
              >
                <span>GitHub</span>
                <ArrowUpRightIcon size={14} />
              </a>
              <a
                href={siteConfig.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-muted underline-offset-4 transition-colors hover:text-foreground hover:underline"
              >
                <span>LinkedIn</span>
                <ArrowUpRightIcon size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
