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
      <main className="flex-1 bg-background py-14 md:py-20">
        <article className="mx-auto max-w-6xl px-6 md:px-10">
          <Link
            href="/#proyectos"
            className="btn-amber-secondary px-3.5 py-2 font-mono text-xs"
          >
            &lt;- Volver a proyectos
          </Link>

          <div className="mt-8 max-w-4xl">
            <span className="font-mono text-xs tracking-wider text-accent">
              CASO DE ESTUDIO {"//"} {project.sector.toUpperCase()}
            </span>
            <h1 className="mt-3 font-display text-[clamp(2.25rem,5vw,3.75rem)] font-black leading-[1.02] text-foreground">
              {project.title}
            </h1>
            <p className="mt-5 max-w-[58ch] font-sans text-base leading-relaxed text-muted md:text-lg">
              {project.summary}
            </p>
          </div>

          <div className="mt-10 rounded-xl border border-border bg-surface p-2.5 md:p-3">
            <div className="relative aspect-16/9 w-full overflow-hidden rounded-lg bg-background">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                priority
                sizes="(max-width: 768px) 92vw, 1120px"
                className="object-cover grayscale-[0.25]"
              />
            </div>
          </div>

          <dl className="mt-6 grid grid-cols-1 rounded-xl border border-border bg-surface sm:grid-cols-2 lg:grid-cols-4">
            <div className="p-5 border-b border-border lg:border-b-0">
              <dt className="font-mono text-xs text-accent">SECTOR</dt>
              <dd className="mt-1.5 font-sans text-sm font-medium text-foreground">
                {project.sector}
              </dd>
            </div>
            <div className="p-5 border-b border-border lg:border-b-0 lg:border-l">
              <dt className="font-mono text-xs text-accent">PLAZO</dt>
              <dd className="mt-1.5 font-sans text-sm font-medium text-foreground tabular-nums">
                {project.timeline}
              </dd>
            </div>
            <div className="p-5 border-b border-border sm:border-b-0 lg:border-l">
              <dt className="font-mono text-xs text-accent">ROL</dt>
              <dd className="mt-1.5 font-sans text-sm font-medium text-foreground">
                {project.role}
              </dd>
            </div>
            <div className="p-5 sm:border-l border-border">
              <dt className="font-mono text-xs text-accent">TECNOLOGÍAS</dt>
              <dd className="mt-1.5 font-mono text-xs text-foreground">
                {project.stack}
              </dd>
            </div>
          </dl>

          <div className="mt-14 grid grid-cols-1 gap-10 border-b border-border pb-12 md:grid-cols-12">
            <div className="md:col-span-4">
              <span className="font-mono text-xs text-accent">01 // RETO</span>
              <h2 className="mt-2 font-display text-2xl font-bold text-foreground md:text-3xl">
                El desafío
              </h2>
            </div>
            <div className="space-y-4 md:col-span-8 max-w-[62ch]">
              {project.challenge.map((paragraph) => (
                <p
                  key={paragraph}
                  className="font-sans text-base leading-relaxed text-muted"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 border-b border-border pb-12 md:grid-cols-12">
            <div className="md:col-span-4">
              <span className="font-mono text-xs text-accent">
                02 // SOLUCIÓN
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-foreground md:text-3xl">
                Decisiones de arquitectura
              </h2>
            </div>
            <ul className="space-y-4 md:col-span-8 max-w-[62ch]">
              {project.architectureDecisions.map((decision) => (
                <li
                  key={decision}
                  className="flex items-start gap-3 font-sans text-base leading-relaxed text-muted"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="mt-1 h-4 w-4 shrink-0 text-accent"
                  >
                    <path
                      d="M3.5 8.5L6.5 11.5L12.5 5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>{decision}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 border-b border-border pb-12 md:grid-cols-12">
            <div className="md:col-span-4">
              <span className="font-mono text-xs text-accent">
                03 // IMPACTO
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-foreground md:text-3xl">
                Impacto y resultados
              </h2>
            </div>
            <div className="md:col-span-8 max-w-[62ch]">
              <p className="font-sans text-base font-medium leading-relaxed text-foreground">
                {project.outcomeHeadline}
              </p>
              <ul className="mt-5 space-y-3.5">
                {project.results.map((result) => (
                  <li
                    key={result}
                    className="flex items-start gap-3 font-sans text-base leading-relaxed text-muted"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      fill="none"
                      className="mt-1 h-4 w-4 shrink-0 text-accent"
                    >
                      <path
                        d="M3.5 8.5L6.5 11.5L12.5 5"
                        stroke="currentColor"
                        strokeWidth="1.6"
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

          <div className="mt-12 grid grid-cols-1 gap-8 rounded-xl border border-border bg-surface p-6 md:grid-cols-12 md:items-center md:p-8">
            <div className="md:col-span-8">
              <h2 className="font-display text-2xl font-bold text-foreground md:text-3xl">
                ¿Necesitas construir un producto con este nivel de claridad?
              </h2>
              <p className="mt-3 max-w-[52ch] font-sans text-sm leading-relaxed text-muted">
                Conversemos sobre el alcance de tu proyecto y definamos el primer entregable en producción.
              </p>
            </div>
            <div className="md:col-span-4 md:flex md:justify-end">
              <Link
                href="/#contacto"
                className="btn-amber-primary px-6 py-3"
              >
                Iniciar proyecto
              </Link>
            </div>
          </div>

          {nextProject && nextProject.slug !== project.slug ? (
            <div className="mt-12 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
              <span className="font-mono text-xs text-muted">
                SIGUIENTE CASO
              </span>
              <Link
                href={`/proyectos/${nextProject.slug}`}
                className="font-mono text-sm text-foreground underline-offset-4 transition-colors hover:text-accent hover:underline"
              >
                {nextProject.title} -&gt;
              </Link>
            </div>
          ) : null}
        </article>
      </main>
      <Footer />
    </>
  );
}
