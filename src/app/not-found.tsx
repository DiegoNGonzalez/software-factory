import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ArrowLeftIcon } from "@/components/icons/src";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-background py-24">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <div className="max-w-2xl rounded-xl border border-border bg-surface p-8">
            <span className="font-mono text-xs text-accent">404 {"//"} RUTA NO ENCONTRADA</span>
            <h1 className="mt-3 font-display text-4xl font-bold text-foreground">
              Esta página no existe
            </h1>
            <p className="mt-4 max-w-[46ch] font-sans text-sm leading-relaxed text-muted">
              El enlace puede haber cambiado o el caso de estudio fue movido. Puedes volver al inicio para revisar los proyectos y servicios disponibles.
            </p>
            <div className="mt-8">
              <Link href="/" className="btn-amber-primary px-5 py-2.5">
                <ArrowLeftIcon size={16} />
                <span>Volver al inicio</span>
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
