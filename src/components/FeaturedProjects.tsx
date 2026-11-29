import Image from "next/image";
import Link from "next/link";
import { caseStudies } from "@/data/site";

export function FeaturedProjects() {
  return (
    <section id="proyectos" className="bg-onyx-canvas py-[72px] md:py-[96px]">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="mercury-h2 max-w-[22ch]">
            Productos construidos para crecer
          </h2>
          <p className="mercury-body text-ash-text max-w-[44ch]">
            Cada proyecto resuelve un cuello de botella real de negocio, desde la validación inicial hasta operaciones diarias críticas.
          </p>
        </div>

        <div className="mt-12 space-y-6">
          {caseStudies.map((project, index) => {
            const reverseDesktop = index % 2 === 1;

            return (
              <article
                key={project.slug}
                className="graphite-card grid grid-cols-1 gap-8 p-6 md:p-8 lg:grid-cols-12 lg:items-center lg:gap-10"
              >
                <div
                  className={`lg:col-span-7 ${
                    reverseDesktop ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <Link
                    href={`/proyectos/${project.slug}`}
                    className="group block overflow-hidden rounded-[8px] bg-onyx-canvas"
                  >
                    <div className="relative aspect-16/9 w-full overflow-hidden">
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 92vw, 620px"
                        className="object-cover transition-transform duration-300 ease-calm group-hover:scale-[1.02]"
                      />
                    </div>
                  </Link>
                </div>

                <div
                  className={`flex flex-col lg:col-span-5 ${
                    reverseDesktop ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <h3 className="mercury-h3">
                    {project.title}
                  </h3>

                  <p className="mercury-body text-ash-text mt-3 max-w-[46ch]">
                    {project.outcomeHeadline}
                  </p>

                  <dl className="mt-6 border-t border-slate-border/25 mercury-body-sm">
                    <div className="flex items-baseline justify-between gap-4 border-b border-slate-border/25 py-3">
                      <dt className="text-ash-text">Sector</dt>
                      <dd className="text-ivory-text text-right">
                        {project.sector}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 border-b border-slate-border/25 py-3">
                      <dt className="text-ash-text">Plazo</dt>
                      <dd className="text-ivory-text tabular-nums text-right">
                        {project.timeline}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 border-b border-slate-border/25 py-3">
                      <dt className="text-ash-text">Tecnologías</dt>
                      <dd className="text-ivory-text text-right">
                        {project.stack}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-7">
                    <Link
                      href={`/proyectos/${project.slug}`}
                      className="btn-mercury-ghost px-5 py-2.5 text-[15px]"
                    >
                      <span>Ver caso completo</span>
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 16 16"
                        fill="none"
                        className="h-4 w-4"
                      >
                        <path
                          d="M3.5 8h9m0 0L9 4.5M12.5 8L9 11.5"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
