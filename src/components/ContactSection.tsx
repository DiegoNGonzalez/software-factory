import { siteConfig } from "@/data/site";
import { InquiryForm } from "@/components/InquiryForm";

export function ContactSection() {
  return (
    <section id="contacto" className="bg-onyx-canvas py-[72px] md:py-[96px]">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <h2 className="mercury-h2">
                Cuéntame qué necesitas construir
              </h2>
              <p className="mercury-body text-ash-text mt-5 max-w-[42ch]">
                Compárteme el contexto de tu producto y te responderé con una propuesta de próximos pasos, alcance sugerido y disponibilidad.
              </p>
            </div>

            <div className="graphite-card p-6 md:p-8 space-y-6">
              <div>
                <p className="mercury-h3">
                  ¿Prefieres conversarlo en vivo?
                </p>
                <p className="mercury-body text-ash-text mt-2.5 max-w-[40ch]">
                  Reserva una videollamada de 30 minutos para revisar tu idea, validar viabilidad técnica y definir cómo arrancar.
                </p>
                <a
                  href={siteConfig.calUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-mercury-ghost mt-5 px-5 py-2.5 text-[15px]"
                >
                  <span>Agendar llamada de 30 minutos</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="h-4 w-4"
                  >
                    <path
                      d="M4.5 11.5L11.5 4.5m0 0H5.75m5.75 0v5.75"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>

              <div className="border-t border-slate-border/25 pt-5">
                <p className="mercury-body-sm text-ash-text">Correo directo</p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="mt-1 inline-block mercury-body text-ivory-text transition-colors duration-200 ease-calm hover:text-pure-white"
                >
                  {siteConfig.email}
                </a>
                <p className="mt-3 mercury-body-sm text-ash-text">
                  {siteConfig.location}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <InquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
}
