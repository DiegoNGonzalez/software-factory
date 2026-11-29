import Image from "next/image";
import Link from "next/link";
import { caseStudies } from "@/data/site";

export function FeaturedProjects() {
  return (
    <section
      id="proyectos"
      className="border-t border-iron/40 bg-charcoal py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <h2 className="unicorn-h2">
            Productos construidos para crecer
          </h2>
          <p className="unicorn-subheading mt-5 text-fog">
            Cada proyecto resuelve un cuello de botella real de negocio, desde la validación inicial hasta operaciones diarias críticas.
          </p>
        </div>

        <div className="mt-14 space-y-6">
          {caseStudies.map((project, index) => {
            const reverseDesktop = index % 2 === 1;

            return (
              <article
                key={project.slug}
                className="unicorn-card grid grid-cols-1 gap-8 p-6 md:p-[30px] lg:grid-cols-12 lg:items-center lg:gap-10"
              >
                <div
                  className={`lg:col-span-7 ${
                    reverseDesktop ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <Link
                    href={`/proyectos/${project.slug}`}
                    className="group block overflow-hidden rounded-[6px] border border-iron/70 bg-void"
                  >
                    <div className="relative aspect-16/9 w-full overflow-hidden">
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 92vw, 620px"
                        className="object-cover hue-rotate-[28deg] saturate-90 transition-transform duration-300 ease-unicorn group-hover:scale-[1.02]"
                      />
                    </div>
                  </Link>
                </div>

                <div
                  className={`flex flex-col lg:col-span-5 ${
                    reverseDesktop ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <h3 className="unicorn-h3">
                    {project.title}
                  </h3>

                  <p className="unicorn-body mt-4 text-fog">
                    {project.outcomeHeadline}
                  </p>

                  <dl className="mt-6 border-t border-iron/60 unicorn-caption">
                    <div className="flex items-baseline justify-between gap-4 border-b border-iron/60 py-3">
                      <dt className="text-fog">Sector</dt>
                      <dd className="text-pearl text-right">
                        {project.sector}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 border-b border-iron/60 py-3">
                      <dt className="text-fog">Plazo</dt>
                      <dd className="text-pearl tabular-nums text-right">
                        {project.timeline}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 border-b border-iron/60 py-3">
                      <dt className="text-fog">Tecnologías</dt>
                      <dd className="text-pearl text-right">
                        {project.stack}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-7">
                    <Link
                      href={`/proyectos/${project.slug}`}
                      className="link-unicorn"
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
                          strokeWidth="1.4"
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
