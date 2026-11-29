import Link from "next/link";
import {
  ArrowRightIcon,
  CheckIcon,
  CompassIcon,
  CpuIcon,
  RocketIcon,
} from "@/components/icons/src";
import { siteConfig } from "@/data/site";

const architectureStages = [
  {
    step: "01 // ARQUITECTURA",
    title: "Alcance y modelo de datos",
    detail:
      "Definición de flujos críticos, esquema relacional y contratos de API antes de escribir código.",
    spec: "PostgreSQL · Esquemas tipados",
    icon: CompassIcon,
    active: false,
  },
  {
    step: "02 // CONSTRUCCIÓN",
    title: "Núcleo full-stack iterativo",
    detail:
      "Interfaz, autenticación, permisos e integraciones con demos funcionales cada semana.",
    spec: "Next.js · TypeScript · Node.js",
    icon: CpuIcon,
    active: false,
  },
  {
    step: "03 // PRODUCCIÓN",
    title: "Despliegue y operación real",
    detail:
      "Entorno productivo con dominio, monitoreo de errores y código 100% bajo tus cuentas.",
    spec: "CI/CD · Código documentado",
    icon: RocketIcon,
    active: true,
  },
];

export function Hero() {
  const { hero } = siteConfig;

  return (
    <section className="warm-hero-glow relative border-b border-border py-20 md:py-28">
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

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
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
              <span>Ver casos</span>
              <ArrowRightIcon size={15} className="text-accent" />
            </Link>
          </div>
        </div>

        <div className="mt-14 overflow-hidden rounded-xl border border-border bg-surface">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-background/60 px-5 py-3.5">
            <div className="flex items-center gap-2 font-mono text-xs text-foreground">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-accent"
              />
              <span>diegonzalezdev // arquitectura-a-produccion</span>
            </div>
            <span className="font-mono text-xs text-muted">
              Next.js · TypeScript · PostgreSQL · Node.js
            </span>
          </div>

          <div className="grid grid-cols-1 divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
            {architectureStages.map((stage) => {
              const StageIcon = stage.icon;
              return (
                <div
                  key={stage.step}
                  className={`flex flex-col justify-between p-6 md:p-7 ${
                    stage.active ? "bg-background/45" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs tracking-wider text-accent">
                        {stage.step}
                      </span>
                      <span
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${
                          stage.active
                            ? "border-accent/50 bg-accent/10 text-accent"
                            : "border-border bg-background text-muted"
                        }`}
                      >
                        <StageIcon size={16} />
                      </span>
                    </div>

                    <h2 className="mt-4 font-display text-xl font-bold text-foreground">
                      {stage.title}
                    </h2>

                    <p className="mt-2 font-sans text-sm leading-relaxed text-muted">
                      {stage.detail}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-2 border-t border-border pt-4 font-mono text-xs text-foreground">
                    <CheckIcon size={14} className="shrink-0 text-accent" />
                    <span>{stage.spec}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
