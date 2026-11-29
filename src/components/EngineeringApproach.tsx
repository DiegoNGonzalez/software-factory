import { approachPillars } from "@/data/site";

export function EngineeringApproach() {
  return (
    <section
      id="forma-de-trabajo"
      className="border-t border-iron/40 bg-charcoal py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <h2 className="unicorn-h2">
            Ingeniería directa, entregas verificables cada semana
          </h2>
          <p className="unicorn-subheading mt-5 text-fog">
            Sin capas intermedias ni reuniones innecesarias. Trabajas directamente con la persona que diseña la arquitectura, escribe el código y despliega tu producto.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
          {approachPillars.map((pillar) => (
            <div
              key={pillar.title}
              className="unicorn-card p-6 md:p-[30px]"
            >
              <div className="mb-5 inline-flex h-8 w-8 items-center justify-center rounded-[3px] border border-iron bg-charcoal text-fog">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="h-4 w-4"
                >
                  <path
                    d="M3 8.5L6.25 11.75L13 5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="unicorn-h3">
                {pillar.title}
              </h3>
              <p className="unicorn-body mt-3 max-w-[54ch] text-fog">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
