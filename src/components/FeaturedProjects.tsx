import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/icons/src";
import { caseStudies } from "@/data/site";

export function FeaturedProjects() {
  const featuredTestimonials = caseStudies.filter((p) => p.testimonial);

  return (
    <section id="proyectos" className="border-b border-border py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono text-xs tracking-wider text-accent">
              01 {"//"} PROYECTOS SELECCIONADOS
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-foreground md:text-4xl">
              Productos construidos para operar y crecer.
            </h2>
          </div>
          <p className="max-w-[44ch] font-sans text-sm leading-relaxed text-muted">
            Cada proyecto resuelve un cuello de botella real de negocio, desde eliminar intermediarios hasta la autogestión diaria.
          </p>
        </div>

        <div className="mt-12 space-y-6">
          {caseStudies.map((project, index) => {
            const reverseDesktop = index % 2 === 1;
            const indexLabel = String(index + 1).padStart(2, "0");

            return (
              <article
                key={project.slug}
                className="grid grid-cols-1 gap-8 rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent/50 md:p-8 lg:grid-cols-12 lg:items-center lg:gap-10"
              >
                <div
                  className={`lg:col-span-7 ${
                    reverseDesktop ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <Link
                    href={`/proyectos/${project.slug}`}
                    className="group block overflow-hidden rounded-lg border border-border bg-background"
                  >
                    <div className="relative aspect-16/9 w-full overflow-hidden">
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 92vw, 620px"
                        className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                  </Link>
                </div>

                <div
                  className={`flex flex-col lg:col-span-5 ${
                    reverseDesktop ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs tracking-wider text-accent">
                      {indexLabel} {"//"} {project.sector.toUpperCase()}
                    </span>
                    {project.timeline ? (
                      <span className="font-mono text-xs text-muted tabular-nums">
                        {project.timeline}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold text-foreground">
                    {project.title}
                  </h3>

                  <p className="mt-1 font-mono text-xs text-muted">
                    {project.client}
                  </p>

                  <p className="mt-3 font-sans text-sm leading-relaxed text-muted">
                    {project.summary}
                  </p>

                  <div className="mt-5 border-t border-border pt-4">
                    <p className="font-mono text-xs text-muted">
                      {project.stack}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-4">
                    <Link
                      href={`/proyectos/${project.slug}`}
                      className="btn-amber-primary px-4 py-2"
                    >
                      <span>Ver caso de estudio</span>
                      <ArrowRightIcon size={16} />
                    </Link>
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-muted underline-offset-4 transition-colors hover:text-foreground hover:underline"
                      >
                        <span>Ver sitio en vivo</span>
                        <ArrowUpRightIcon size={14} />
                      </a>
                    ) : (
                      <Link
                        href="/#contacto"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-muted underline-offset-4 transition-colors hover:text-foreground hover:underline"
                      >
                        <span>Quiero algo similar</span>
                        <ArrowUpRightIcon size={14} />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {featuredTestimonials.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {featuredTestimonials.map((project) => (
              <figure
                key={project.slug}
                className="flex flex-col justify-between rounded-xl border border-border border-l-2 border-l-accent bg-surface p-6"
              >
                <blockquote className="font-sans text-sm leading-relaxed text-foreground">
                  “{project.testimonial?.quote}”
                </blockquote>
                <figcaption className="mt-4 flex items-center justify-between gap-4 border-t border-border pt-3.5">
                  <div>
                    <p className="font-display text-sm font-bold text-foreground">
                      {project.testimonial?.author}
                    </p>
                    <p className="font-mono text-xs text-muted">
                      {project.testimonial?.role}
                    </p>
                  </div>
                  <Link
                    href={`/proyectos/${project.slug}`}
                    className="font-mono text-xs text-accent underline-offset-4 hover:underline"
                  >
                    {project.title}
                  </Link>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
