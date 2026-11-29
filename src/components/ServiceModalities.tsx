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
    <section id="servicios" className="bg-onyx-canvas py-[72px]">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="mercury-h2 max-w-[24ch]">
            Modalidades claras según la etapa de tu producto
          </h2>
          <p className="mercury-body text-ash-text max-w-[44ch]">
            Trabajamos con alcance definido y plazos concretos. El presupuesto final se ajusta tras revisar tus objetivos en una llamada inicial.
          </p>
        </div>

        <div className="mt-10">
          <div
            role="tablist"
            aria-label="Modalidades de servicio"
            className="inline-flex w-full flex-col gap-1 rounded-[24px] bg-obsidian-button p-1.5 sm:w-auto sm:flex-row sm:rounded-[40px]"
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
                  className={`rounded-[20px] px-5 py-2.5 text-left mercury-body-sm transition-colors duration-200 ease-calm sm:rounded-[40px] sm:text-center ${
                    selected
                      ? "bg-ivory-text text-onyx-canvas font-medium"
                      : "text-ash-text hover:text-ivory-text"
                  }`}
                >
                  {modality.label}
                </button>
              );
            })}
          </div>

          <div
            id={`panel-${active.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${active.id}`}
            className="graphite-card mt-6 grid grid-cols-1 gap-10 p-6 md:grid-cols-12 md:p-8"
          >
            <div className="flex flex-col justify-between md:col-span-6">
              <div>
                <h3 className="mercury-h3">
                  {active.label}
                </h3>
                <p className="mercury-body text-ash-text mt-4 max-w-[48ch]">
                  {active.summary}
                </p>

                <dl className="mt-8 border-t border-slate-border/25 mercury-body-sm">
                  <div className="flex flex-col gap-1 border-b border-slate-border/25 py-3.5 sm:flex-row sm:items-baseline sm:justify-between">
                    <dt className="text-ash-text">Plazo estimado</dt>
                    <dd className="text-ivory-text tabular-nums">
                      {active.timeline}
                    </dd>
                  </div>
                  <div className="flex flex-col gap-1.5 border-b border-slate-border/25 py-3.5">
                    <dt className="text-ash-text">Ideal para</dt>
                    <dd className="text-ivory-text">
                      {active.idealFor}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8">
                <a
                  href="#contacto"
                  onClick={handleSelectModalityCta}
                  className="btn-mercury-cobalt px-7 py-3.5"
                >
                  <span>Consultar por {active.label.toLowerCase()}</span>
                </a>
              </div>
            </div>

            <div className="border-t border-slate-border/25 pt-8 md:col-span-6 md:border-t-0 md:border-l md:pl-10 md:pt-0">
              <p className="mercury-h3">
                Qué incluye el ciclo de trabajo
              </p>
              <ul className="mt-5 space-y-4">
                {active.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 mercury-body text-ash-text"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      fill="none"
                      className="mt-1 h-4 w-4 shrink-0 text-ivory-text"
                    >
                      <path
                        d="M3.5 8.5L6.5 11.5L12.5 5"
                        stroke="currentColor"
                        strokeWidth="1.5"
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
      </div>
    </section>
  );
}
