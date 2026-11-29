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
      <main className="flex-1 bg-onyx-canvas pt-28 pb-[72px] md:pt-36 md:pb-[96px]">
        <article className="mx-auto max-w-[1200px] px-6 md:px-10">
          <Link
            href="/#proyectos"
            className="btn-mercury-ghost px-4 py-2 text-[14px]"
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
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Volver a proyectos</span>
          </Link>

          <div className="mt-8 max-w-4xl">
            <h1 className="mercury-display">
              {project.title}
            </h1>
            <p className="mt-6 max-w-[58ch] text-[18px] leading-[1.45] text-ash-text">
              {project.summary}
            </p>
          </div>

          <div className="graphite-card mt-10 p-3 md:p-4">
            <div className="relative aspect-16/9 w-full overflow-hidden rounded-[8px] bg-onyx-canvas">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                priority
                sizes="(max-width: 768px) 92vw, 1120px"
                className="object-cover"
              />
            </div>
          </div>

          <dl className="graphite-card mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            <div className="p-6 border-b border-slate-border/25 lg:border-b-0">
              <dt className="mercury-body-sm text-ash-text">Sector</dt>
              <dd className="mt-1.5 mercury-body text-ivory-text">
                {project.sector}
              </dd>
            </div>
            <div className="p-6 border-b border-slate-border/25 lg:border-b-0 lg:border-l">
              <dt className="mercury-body-sm text-ash-text">Plazo</dt>
              <dd className="mt-1.5 mercury-body text-ivory-text tabular-nums">
                {project.timeline}
              </dd>
            </div>
            <div className="p-6 border-b border-slate-border/25 sm:border-b-0 lg:border-l">
              <dt className="mercury-body-sm text-ash-text">Rol</dt>
              <dd className="mt-1.5 mercury-body text-ivory-text">
                {project.role}
              </dd>
            </div>
            <div className="p-6 sm:border-l border-slate-border/25">
              <dt className="mercury-body-sm text-ash-text">Tecnologías</dt>
              <dd className="mt-1.5 mercury-body text-ivory-text">
                {project.stack}
              </dd>
            </div>
          </dl>

          <div className="mt-16 grid grid-cols-1 gap-10 border-b border-slate-border/25 pb-14 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="mercury-h2">
                El desafío
              </h2>
            </div>
            <div className="space-y-5 md:col-span-8 max-w-[62ch]">
              {project.challenge.map((paragraph) => (
                <p key={paragraph} className="mercury-body text-ash-text">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-10 border-b border-slate-border/25 pb-14 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="mercury-h2">
                Decisiones de arquitectura
              </h2>
            </div>
            <ul className="space-y-4 md:col-span-8 max-w-[62ch]">
              {project.architectureDecisions.map((decision) => (
                <li
                  key={decision}
                  className="flex items-start gap-3 mercury-body text-ash-text"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="mt-1 h-4 w-4 shrink-0 text-ivory-text"
                  >
                    <path
                      d="M3.5 8.5L6.5 11.5L12.5 5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>{decision}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-10 border-b border-slate-border/25 pb-14 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="mercury-h2">
                Impacto y resultados
              </h2>
            </div>
            <div className="md:col-span-8 max-w-[62ch]">
              <p className="mercury-body text-ivory-text">
                {project.outcomeHeadline}
              </p>
              <ul className="mt-6 space-y-4">
                {project.results.map((result) => (
                  <li
                    key={result}
                    className="flex items-start gap-3 mercury-body text-ash-text"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      fill="none"
                      className="mt-1 h-4 w-4 shrink-0 text-ivory-text"
                    >
                      <path
                        d="M3.5 8.5L6.5 11.5L12.5 5"
                        stroke="currentColor"
                        strokeWidth="1.5"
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

          <div className="graphite-card mt-14 grid grid-cols-1 gap-8 p-6 md:grid-cols-12 md:items-center md:p-8">
            <div className="md:col-span-8">
              <h2 className="mercury-h2">
                ¿Necesitas construir un producto con este nivel de claridad?
              </h2>
              <p className="mercury-body text-ash-text mt-4 max-w-[52ch]">
                Conversemos sobre el alcance de tu proyecto y definamos el primer entregable en producción.
              </p>
            </div>
            <div className="md:col-span-4 md:flex md:justify-end">
              <Link
                href="/#contacto"
                className="btn-mercury-cobalt px-7 py-3.5"
              >
                Iniciar proyecto
              </Link>
            </div>
          </div>

          {nextProject && nextProject.slug !== project.slug ? (
            <div className="mt-12 flex flex-col gap-4 border-t border-slate-border/25 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <span className="mercury-body-sm text-ash-text">Siguiente caso</span>
              <Link
                href={`/proyectos/${nextProject.slug}`}
                className="btn-mercury-ghost px-5 py-2.5 text-[15px]"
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
                    strokeWidth="1.5"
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
