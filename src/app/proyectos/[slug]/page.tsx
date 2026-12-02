import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
} from "@/components/icons/src";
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
          width: 1008,
          height: 567,
          alt: project.imageAlt,
        },
      ],
    },
  };
}

export default function CaseStudyPage({ params }: CaseStudyPageProps) {
  return (
    <>
      <Header />
      <main className="flex-1 bg-background py-14 md:py-20">
        <Suspense
          fallback={
            <div className="mx-auto max-w-6xl px-6 py-12 font-mono text-xs text-muted md:px-10">
              Cargando caso de estudio...
            </div>
          }
        >
          <CaseStudyContent params={params} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

async function CaseStudyContent({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getCaseStudyBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = caseStudies.findIndex((item) => item.slug === slug);
  const nextProject = caseStudies[(currentIndex + 1) % caseStudies.length];

  const metaItems = [
    { label: "CLIENTE", value: project.client, mono: false, tabular: false },
    { label: "SECTOR", value: project.sector, mono: false, tabular: false },
    ...(project.timeline
      ? [
          {
            label: "PLAZO",
            value: project.timeline,
            mono: false,
            tabular: true,
          },
        ]
      : []),
    { label: "ROL", value: project.role, mono: false, tabular: false },
    { label: "TECNOLOGÍAS", value: project.stack, mono: true, tabular: false },
  ];

  return (
    <article className="mx-auto max-w-6xl px-6 md:px-10">
          <Link
            href="/#proyectos"
            className="btn-amber-secondary px-3.5 py-2 font-mono text-xs"
          >
            <ArrowLeftIcon size={14} />
            <span>Volver a proyectos</span>
          </Link>

          <div className="mt-8 max-w-4xl">
            <span className="font-mono text-xs tracking-wider text-accent">
              CASO DE ESTUDIO {"//"} {project.sector.toUpperCase()}
            </span>
            <h1 className="mt-3 font-display text-[clamp(2.25rem,5vw,3.75rem)] font-black leading-[1.02] text-foreground">
              {project.title}
            </h1>
            <p className="mt-4 font-display text-xl font-bold leading-snug text-foreground/90 md:text-2xl">
              {project.headline}
            </p>
            <p className="mt-3 max-w-[62ch] font-sans text-base leading-relaxed text-muted">
              {project.intro}
            </p>

            {project.liveUrl || project.adminUrl ? (
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-amber-primary px-4 py-2"
                  >
                    <span>Ver sitio en vivo</span>
                    <ArrowUpRightIcon size={15} />
                  </a>
                ) : null}
                {project.adminUrl ? (
                  <a
                    href={project.adminUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-amber-secondary px-4 py-2"
                  >
                    <span>Probar panel /admin</span>
                    <ArrowUpRightIcon size={15} className="text-accent" />
                  </a>
                ) : null}
                {project.adminNote ? (
                  <span className="inline-flex items-center rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-xs text-muted">
                    {project.adminNote}
                  </span>
                ) : null}
              </div>
            ) : null}
          </div>

          <div className="mt-10 rounded-xl border border-border bg-surface p-2.5 md:p-3">
            <div className="relative aspect-16/9 w-full overflow-hidden rounded-lg bg-background">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                priority
                sizes="(max-width: 768px) 92vw, 1120px"
                className="object-cover object-top"
              />
            </div>
          </div>

          <dl
            className={`mt-6 grid grid-cols-1 divide-y divide-border rounded-xl border border-border bg-surface sm:grid-cols-2 lg:divide-y-0 lg:divide-x ${
              metaItems.length >= 5 ? "lg:grid-cols-5" : "lg:grid-cols-4"
            }`}
          >
            {metaItems.map((item) => (
              <div key={item.label} className="p-5">
                <dt className="font-mono text-xs text-accent">{item.label}</dt>
                <dd
                  className={`mt-1.5 ${
                    item.mono
                      ? "font-mono text-xs text-foreground"
                      : "font-sans text-sm font-medium text-foreground"
                  } ${item.tabular ? "tabular-nums" : ""}`}
                >
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-14 grid grid-cols-1 gap-10 border-b border-border pb-12 md:grid-cols-12">
            <div className="md:col-span-4">
              <span className="font-mono text-xs text-accent">01 {"//"} RETO</span>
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
                02 {"//"} SOLUCIÓN
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-foreground md:text-3xl">
                Qué se construyó
              </h2>
            </div>
            <div className="space-y-6 md:col-span-8 max-w-[62ch]">
              {project.solution.map((group) => (
                <div
                  key={group.title}
                  className="rounded-xl border border-border bg-surface p-5 md:p-6"
                >
                  <h3 className="font-display text-lg font-bold text-foreground">
                    {group.title}
                  </h3>
                  <ul className="mt-3.5 space-y-2.5">
                    {group.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 font-sans text-sm leading-relaxed text-muted md:text-base"
                      >
                        <CheckIcon
                          size={16}
                          className="mt-1 shrink-0 text-accent"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              {project.gallery?.map((item) => (
                <figure
                  key={item.src}
                  className="rounded-xl border border-border bg-surface p-2.5 md:p-3"
                >
                  <div className="overflow-hidden rounded-lg bg-background">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      width={item.width ?? 1008}
                      height={item.height ?? 567}
                      sizes="(max-width: 768px) 92vw, 720px"
                      className="h-auto w-full rounded-lg bg-background"
                    />
                  </div>
                  <figcaption className="mt-3 px-1 font-mono text-xs text-muted">
                    {item.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 border-b border-border pb-12 md:grid-cols-12">
            <div className="md:col-span-4">
              <span className="font-mono text-xs text-accent">
                03 {"//"} ARQUITECTURA
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-foreground md:text-3xl">
                Decisiones técnicas
              </h2>
            </div>
            <ul className="space-y-4 md:col-span-8 max-w-[62ch]">
              {project.technicalDecisions.map((decision) => (
                <li
                  key={decision.title}
                  className="flex items-start gap-3 font-sans text-base leading-relaxed text-muted"
                >
                  <CheckIcon size={16} className="mt-1 shrink-0 text-accent" />
                  <div>
                    <span className="font-semibold text-foreground">
                      {decision.title}:{" "}
                    </span>
                    <span>{decision.description}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 border-b border-border pb-12 md:grid-cols-12">
            <div className="md:col-span-4">
              <span className="font-mono text-xs text-accent">
                04 {"//"} IMPACTO
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-foreground md:text-3xl">
                Resultado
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
                    <CheckIcon size={16} className="mt-1 shrink-0 text-accent" />
                    <span>{result}</span>
                  </li>
                ))}
              </ul>
              {project.testimonial ? (
                <figure className="mt-6 rounded-xl border border-border border-l-2 border-l-accent bg-surface p-5">
                  <blockquote className="font-sans text-sm leading-relaxed text-foreground md:text-base">
                    “{project.testimonial.quote}”
                  </blockquote>
                  <figcaption className="mt-3 font-mono text-xs text-muted">
                    <span className="font-semibold text-foreground">
                      {project.testimonial.author}
                    </span>{" "}
                    · {project.testimonial.role}
                  </figcaption>
                </figure>
              ) : null}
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
                <span>Iniciar proyecto</span>
                <ArrowRightIcon size={16} />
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
                className="inline-flex items-center gap-2 font-mono text-sm text-foreground underline-offset-4 transition-colors hover:text-accent hover:underline"
              >
                <span>{nextProject.title}</span>
                <ArrowRightIcon size={15} />
              </Link>
            </div>
          ) : null}
        </article>
  );
}
