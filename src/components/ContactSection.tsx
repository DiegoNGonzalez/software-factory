import { ArrowUpRightIcon, CalendarIcon, MailIcon } from "@/components/icons/src";
import { InquiryForm } from "@/components/InquiryForm";
import { siteConfig } from "@/data/site";

export function ContactSection() {
  return (
    <section id="contacto" className="py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <span className="font-mono text-xs tracking-wider text-accent">
                04 {"//"} CONTACTO
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold text-foreground md:text-4xl">
                Cuéntame qué necesitas construir
              </h2>
              <p className="mt-4 max-w-[42ch] font-sans text-sm leading-relaxed text-muted">
                Compárteme el contexto de tu producto y te responderé con una propuesta de próximos pasos, alcance sugerido y disponibilidad.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-surface p-6 space-y-5 transition-colors hover:border-accent/50 md:p-8">
              <div>
                <span className="font-mono text-xs text-accent">
                  LLAMADA INICIAL
                </span>
                <p className="mt-2 font-display text-xl font-bold text-foreground">
                  ¿Prefieres conversarlo en vivo?
                </p>
                <p className="mt-2 max-w-[40ch] font-sans text-sm leading-relaxed text-muted">
                  Reserva una videollamada de 30 minutos para revisar tu idea, validar viabilidad técnica y definir cómo arrancar.
                </p>
                <div className="mt-5">
                  <a
                    href={siteConfig.calUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-amber-secondary px-4 py-2"
                  >
                    <CalendarIcon size={16} className="text-accent" />
                    <span>Agendar llamada de 30 minutos</span>
                    <ArrowUpRightIcon size={14} className="text-accent" />
                  </a>
                </div>
              </div>

              <div className="border-t border-border pt-5">
                <span className="font-mono text-xs text-muted">
                  CORREO DIRECTO
                </span>
                <div>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="mt-1.5 inline-flex items-center gap-2 font-mono text-sm text-foreground underline-offset-4 transition-colors hover:text-accent hover:underline"
                  >
                    <MailIcon size={15} className="text-accent" />
                    <span>{siteConfig.email}</span>
                  </a>
                </div>
                <p className="mt-3 font-sans text-xs text-muted">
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
