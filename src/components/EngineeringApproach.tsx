import { approachPillars } from "@/data/site";

export function EngineeringApproach() {
  return (
    <section
      id="forma-de-trabajo"
      className="border-b border-border py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono text-xs tracking-wider text-accent">
              03 {"//"} FORMA DE TRABAJO
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-foreground md:text-4xl">
              Ingeniería directa, entregas verificables cada semana
            </h2>
          </div>
          <p className="max-w-[44ch] font-sans text-sm leading-relaxed text-muted">
            Sin capas intermedias ni reuniones innecesarias. Trabajas directamente con la persona que diseña la arquitectura, escribe el código y despliega tu producto.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {approachPillars.map((pillar, index) => {
            const num = String(index + 1).padStart(2, "0");
            return (
              <div
                key={pillar.title}
                className="rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent/50 md:p-8"
              >
                <span className="font-mono text-xs tracking-wider text-accent">
                  {num} {"//"} PRINCIPIO
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-foreground md:text-2xl">
                  {pillar.title}
                </h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-muted">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
