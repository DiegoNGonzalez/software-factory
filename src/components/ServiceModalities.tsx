"use client";

import { useState, type KeyboardEvent } from "react";
import {
  ArrowRightIcon,
  CheckIcon,
  LayersIcon,
  RepeatIcon,
  RocketIcon,
  type Icon,
} from "@/components/icons/src";
import { serviceModalities } from "@/data/site";

const modalityIcons: Record<string, Icon> = {
  mvp: RocketIcon,
  custom: LayersIcon,
  retainer: RepeatIcon,
};

export function ServiceModalities() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = serviceModalities[activeIndex];
  const ActiveIcon = modalityIcons[active.id] ?? RocketIcon;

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
    <section id="servicios" className="border-b border-border py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono text-xs tracking-wider text-accent">
              02 {"//"} MODALIDADES DE SERVICIO
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-foreground md:text-4xl">
              Modalidades claras según la etapa de tu producto
            </h2>
          </div>
          <p className="max-w-[44ch] font-sans text-sm leading-relaxed text-muted">
            Trabajamos con alcance definido y plazos concretos. El presupuesto final se ajusta tras revisar tus objetivos en una llamada inicial.
          </p>
        </div>

        <div className="mt-10">
          <div
            role="tablist"
            aria-label="Modalidades de servicio"
            className="inline-flex w-full flex-col gap-1.5 rounded-xl border border-border bg-surface p-1.5 sm:w-auto sm:flex-row"
          >
            {serviceModalities.map((modality, index) => {
              const selected = index === activeIndex;
              const TabIcon = modalityIcons[modality.id] ?? RocketIcon;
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
                  className={`inline-flex items-center justify-start gap-2 rounded-lg px-4 py-2 text-sm transition-colors sm:justify-center ${
                    selected
                      ? "bg-accent font-semibold text-accent-foreground"
                      : "font-medium text-muted hover:text-foreground"
                  }`}
                >
                  <TabIcon size={16} />
                  <span>{modality.label}</span>
                </button>
              );
            })}
          </div>

          <div
            id={`panel-${active.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${active.id}`}
            className="mt-6 grid grid-cols-1 gap-8 rounded-xl border border-border bg-surface p-6 md:grid-cols-12 md:p-8"
          >
            <div className="flex flex-col justify-between md:col-span-6">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background text-accent">
                      <ActiveIcon size={18} />
                    </span>
                    <h3 className="font-display text-2xl font-bold text-foreground">
                      {active.label}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-accent tabular-nums">
                    {active.timeline}
                  </span>
                </div>

                <p className="mt-4 font-sans text-sm leading-relaxed text-muted">
                  {active.summary}
                </p>

                <div className="mt-6 border-t border-border pt-4">
                  <span className="font-mono text-xs text-accent">
                    IDEAL PARA
                  </span>
                  <p className="mt-1.5 font-sans text-sm text-foreground">
                    {active.idealFor}
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <a
                  href="#contacto"
                  onClick={handleSelectModalityCta}
                  className="btn-amber-primary px-5 py-2.5"
                >
                  <span>Consultar por {active.label.toLowerCase()}</span>
                  <ArrowRightIcon size={16} />
                </a>
              </div>
            </div>

            <div className="border-t border-border pt-6 md:col-span-6 md:border-t-0 md:border-l md:pl-8 md:pt-0">
              <span className="font-mono text-xs tracking-wider text-accent">
                ENTREGABLES INCLUIDOS
              </span>
              <ul className="mt-4 space-y-3.5">
                {active.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 font-sans text-sm leading-relaxed text-foreground"
                  >
                    <CheckIcon size={16} className="mt-0.5 shrink-0 text-accent" />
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
