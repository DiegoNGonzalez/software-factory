"use client";

import { useState, type KeyboardEvent } from "react";
import { serviceModalities } from "@/data/site";

export function ServiceModalities() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = serviceModalities[activeIndex];

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      setActiveIndex((index + 1) % serviceModalities.length);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      setActiveIndex(
        (index - 1 + serviceModalities.length) % serviceModalities.length
      );
    } else if (event.key === "Home") {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActiveIndex(serviceModalities.length - 1);
    }
  };

  const handleSelectModalityCta = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("select-project-type", {
          detail: active.recommendedProjectType,
        })
      );
    }
  };

  return (
    <section
      id="servicios"
      className="border-t border-iron/40 bg-void py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <h2 className="unicorn-h2">
            Modalidades claras según la etapa de tu producto
          </h2>
          <p className="unicorn-subheading mt-5 text-fog">
            Trabajamos con alcance definido y plazos concretos. El presupuesto final se ajusta tras revisar tus objetivos en una llamada inicial.
          </p>
        </div>

        <div className="mt-12 flex justify-center">
          <div
            role="tablist"
            aria-label="Modalidades de servicio"
            className="inline-flex w-full flex-col gap-1 rounded-[3px] border border-iron bg-graphite p-1 sm:w-auto sm:flex-row"
          >
            {serviceModalities.map((modality, index) => {
              const selected = index === activeIndex;
              return (
                <button
                  key={modality.id}
                  id={`tab-${modality.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`panel-${modality.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveIndex(index)}
                  onKeyDown={(event) => handleKeyDown(event, index)}
                  className={`rounded-[3px] px-4 py-2 text-left unicorn-caption font-medium transition-colors duration-180 ease-unicorn sm:text-center ${
                    selected
                      ? "bg-chalk text-void"
                      : "text-fog hover:bg-slate hover:text-pearl"
                  }`}
                >
                  {modality.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          id={`panel-${active.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${active.id}`}
          className="unicorn-card mt-6 grid grid-cols-1 gap-10 p-6 md:grid-cols-12 md:p-[30px]"
        >
          <div className="flex flex-col justify-between md:col-span-6">
            <div>
              <h3 className="unicorn-h3">
                {active.label}
              </h3>
              <p className="unicorn-body mt-4 max-w-[48ch] text-fog">
                {active.summary}
              </p>

              <dl className="mt-8 border-t border-iron/60 unicorn-caption">
                <div className="flex flex-col gap-1 border-b border-iron/60 py-3 sm:flex-row sm:items-baseline sm:justify-between">
                  <dt className="text-fog">Plazo estimado</dt>
                  <dd className="text-chalk tabular-nums">
                    {active.timeline}
                  </dd>
                </div>
                <div className="flex flex-col gap-1 border-b border-iron/60 py-3">
                  <dt className="text-fog">Ideal para</dt>
                  <dd className="text-pearl">
                    {active.idealFor}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8">
              <a
                href="#contacto"
                onClick={handleSelectModalityCta}
                className="btn-unicorn-primary px-5 py-2.5"
              >
                Consultar por {active.label.toLowerCase()}
              </a>
            </div>
          </div>

          <div className="border-t border-iron/60 pt-8 md:col-span-6 md:border-t-0 md:border-l md:pl-10 md:pt-0">
            <p className="unicorn-h3">
              Qué incluye el ciclo de trabajo
            </p>
            <ul className="mt-5 space-y-4">
              {active.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 unicorn-body text-pearl"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="mt-1 h-4 w-4 shrink-0 text-lavender-beam"
                  >
                    <path
                      d="M3.5 8.5L6.5 11.5L12.5 5"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
