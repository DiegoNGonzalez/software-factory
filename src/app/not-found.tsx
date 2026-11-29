import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-void py-28">
        <div className="mx-auto max-w-[1200px] px-6 md:px-10">
          <div className="unicorn-card max-w-2xl p-6 md:p-[30px]">
            <h1 className="unicorn-display">
              Esta página no existe
            </h1>
            <p className="unicorn-body mt-5 max-w-[46ch] text-fog">
              El enlace puede haber cambiado o el caso de estudio fue movido. Puedes volver al inicio para revisar los proyectos y servicios disponibles.
            </p>
            <div className="mt-8">
              <Link
                href="/"
                className="btn-unicorn-primary px-5 py-2.5"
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
