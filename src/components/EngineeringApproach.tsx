import { approachPillars } from "@/data/site";

export function EngineeringApproach() {
  return (
    <section
      id="forma-de-trabajo"
      className="bg-onyx-canvas py-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="mercury-h2 max-w-[24ch]">
            Ingeniería directa, entregas verificables cada semana
          </h2>
          <p className="mercury-body text-ash-text max-w-[44ch]">
            Sin capas intermedias ni reuniones innecesarias. Trabajas directamente con la persona que diseña la arquitectura, escribe el código y despliega tu producto.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
          {approachPillars.map((pillar) => (
            <div
              key={pillar.title}
              className="graphite-card p-6 md:p-8"
            >
              <h3 className="mercury-h3">
                {pillar.title}
              </h3>
              <p className="mercury-body text-ash-text mt-3 max-w-[54ch]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
