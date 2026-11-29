import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { caseStudies, getCaseStudyBySlug, siteConfig } from "@/data/site";

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return caseStudies.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getCaseStudyBySlug(slug);

  if (!project) {
    return {
      title: "Proyecto no encontrado",
    };
  }

  return {
    title: `${project.title} | Caso de estudio`,
    description: project.summary,
    openGraph: {
      title: `${project.title} | ${siteConfig.name}`,
      description: project.summary,
      images: [
        {
          url: project.image,
          width: 1600,
          height: 900,
          alt: project.imageAlt,
        },
      ],
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getCaseStudyBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = caseStudies.findIndex((item) => item.slug === slug);
  const nextProject = caseStudies[(currentIndex + 1) % caseStudies.length];

  return (
    <>
      <Header />
      <main className="flex-1 bg-void py-16 md:py-24">
        <article className="mx-auto max-w-[1200px] px-6 md:px-10">
          <Link
            href="/#proyectos"
            className="btn-unicorn-ghost px-3.5 py-2"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              fill="none"
              className="h-4 w-4"
            >
              <path
                d="M12.5 8h-9m0 0L7 4.5M3.5 8L7 11.5"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Volver a proyectos</span>
          </Link>

          <div className="mt-10 max-w-4xl">
            <h1 className="unicorn-display">
              {project.title}
            </h1>
            <p className="unicorn-subheading mt-6 max-w-[58ch] text-fog">
              {project.summary}
            </p>
          </div>

          <div className="unicorn-card mt-10 p-3 md:p-4">
            <div className="relative aspect-16/9 w-full overflow-hidden rounded-[6px] bg-charcoal">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                priority
                sizes="(max-width: 768px) 92vw, 1120px"
                className="object-cover hue-rotate-[28deg] saturate-90"
              />
            </div>
          </div>

          <dl className="unicorn-card mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            <div className="p-6 border-b border-iron/60 lg:border-b-0">
              <dt className="unicorn-caption text-fog">Sector</dt>
              <dd className="mt-1.5 unicorn-body text-chalk">
                {project.sector}
              </dd>
            </div>
            <div className="p-6 border-b border-iron/60 lg:border-b-0 lg:border-l">
              <dt className="unicorn-caption text-fog">Plazo</dt>
              <dd className="mt-1.5 unicorn-body text-chalk tabular-nums">
                {project.timeline}
              </dd>
            </div>
            <div className="p-6 border-b border-iron/60 sm:border-b-0 lg:border-l">
              <dt className="unicorn-caption text-fog">Rol</dt>
              <dd className="mt-1.5 unicorn-body text-chalk">
                {project.role}
              </dd>
            </div>
            <div className="p-6 sm:border-l border-iron/60">
              <dt className="unicorn-caption text-fog">Tecnologías</dt>
              <dd className="mt-1.5 unicorn-body text-chalk">
                {project.stack}
              </dd>
            </div>
          </dl>

          <div className="mt-16 grid grid-cols-1 gap-10 border-b border-iron/60 pb-14 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="unicorn-h2">
                El desafío
              </h2>
            </div>
            <div className="space-y-5 md:col-span-8 max-w-[62ch]">
              {project.challenge.map((paragraph) => (
                <p key={paragraph} className="unicorn-body text-pearl">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-10 border-b border-iron/60 pb-14 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="unicorn-h2">
                Decisiones de arquitectura
              </h2>
            </div>
            <ul className="space-y-4 md:col-span-8 max-w-[62ch]">
              {project.architectureDecisions.map((decision) => (
                <li
                  key={decision}
                  className="flex items-start gap-3 unicorn-body text-pearl"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="mt-1 h-4 w-4 shrink-0 text-lavender-beam"
                  >
                    <path
                      d="M3.5 8.5L6.5 11.5L12.5 5"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>{decision}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-10 border-b border-iron/60 pb-14 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="unicorn-h2">
                Impacto y resultados
              </h2>
            </div>
            <div className="md:col-span-8 max-w-[62ch]">
              <p className="unicorn-body text-chalk">
                {project.outcomeHeadline}
              </p>
              <ul className="mt-6 space-y-4">
                {project.results.map((result) => (
                  <li
                    key={result}
                    className="flex items-start gap-3 unicorn-body text-pearl"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      fill="none"
                      className="mt-1 h-4 w-4 shrink-0 text-lavender-beam"
                    >
                      <path
                        d="M3.5 8.5L6.5 11.5L12.5 5"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>{result}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="unicorn-card mt-14 grid grid-cols-1 gap-8 p-6 md:grid-cols-12 md:items-center md:p-[30px]">
            <div className="md:col-span-8">
              <h2 className="unicorn-h2">
                ¿Necesitas construir un producto con este nivel de claridad?
              </h2>
              <p className="unicorn-body mt-4 max-w-[52ch] text-fog">
                Conversemos sobre el alcance de tu proyecto y definamos el primer entregable en producción.
              </p>
            </div>
            <div className="md:col-span-4 md:flex md:justify-end">
              <Link
                href="/#contacto"
                className="btn-unicorn-primary px-5 py-2.5"
              >
                Iniciar proyecto
              </Link>
            </div>
          </div>

          {nextProject && nextProject.slug !== project.slug ? (
            <div className="mt-12 flex flex-col gap-4 border-t border-iron/60 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <span className="unicorn-caption text-fog">Siguiente caso</span>
              <Link
                href={`/proyectos/${nextProject.slug}`}
                className="link-unicorn"
              >
                <span>{nextProject.title}</span>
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
          ) : null}
        </article>
      </main>
      <Footer />
    </>
  );
}
