import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-onyx-canvas pt-36 pb-24">
        <div className="mx-auto max-w-[1200px] px-6 md:px-10">
          <div className="graphite-card max-w-2xl p-8">
            <h1 className="mercury-display">
              Esta página no existe
            </h1>
            <p className="mercury-body text-ash-text mt-5 max-w-[46ch]">
              El enlace puede haber cambiado o el caso de estudio fue movido. Puedes volver al inicio para revisar los proyectos y servicios disponibles.
            </p>
            <div className="mt-8">
              <Link
                href="/"
                className="btn-mercury-cobalt px-7 py-3.5"
              >
                Volver al inicio
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
