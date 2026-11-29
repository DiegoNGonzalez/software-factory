"use client";

import { useState, type FormEvent } from "react";
import { inquiryConfig } from "@/data/site";

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string; mode?: string }
  | { status: "error"; message: string };

export function InquiryForm() {
  const [projectType, setProjectType] = useState(inquiryConfig.projectTypes[0]);
  const [timeline, setTimeline] = useState(inquiryConfig.timelines[1]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setSubmitState({
        status: "error",
        message: "Ingresa tu nombre para saber con quién hablar.",
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setSubmitState({
        status: "error",
        message: "Ingresa un correo electrónico válido para poder responderte.",
      });
      return;
    }

    if (trimmedMessage.length < 10) {
      setSubmitState({
        status: "error",
        message:
          "Cuéntame brevemente qué quieres construir (al menos 10 caracteres).",
      });
      return;
    }

    setSubmitState({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          projectType,
          timeline,
          message: trimmedMessage,
          website,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        mode?: string;
        message?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setSubmitState({
          status: "error",
          message:
            data.error ||
            "No se pudo enviar la consulta en este momento. Intenta nuevamente.",
        });
        return;
      }

      setSubmitState({
        status: "success",
        mode: data.mode,
        message:
          data.message ||
          "Consulta recibida. Te responderé en menos de 24 horas hábiles.",
      });
      setName("");
      setEmail("");
      setMessage("");
      setWebsite("");
    } catch {
      setSubmitState({
        status: "error",
        message:
          "Ocurrió un problema de red al enviar el formulario. Puedes escribirme directo por correo.",
      });
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="unicorn-card p-6 md:p-[30px]"
    >
      <div className="space-y-6">
        <div>
          <span
            id="label-project-type"
            className="block unicorn-caption text-fog"
          >
            Tipo de proyecto
          </span>
          <div
            role="radiogroup"
            aria-labelledby="label-project-type"
            className="mt-2.5 grid grid-cols-1 gap-1 rounded-[3px] border border-iron bg-charcoal p-1 sm:grid-cols-2"
          >
            {inquiryConfig.projectTypes.map((option) => {
              const checked = projectType === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={checked}
                  onClick={() => setProjectType(option)}
                  className={`rounded-[3px] px-3.5 py-2 text-center unicorn-caption font-medium transition-colors duration-180 ease-unicorn ${
                    checked
                      ? "bg-chalk text-void"
                      : "text-fog hover:bg-slate hover:text-pearl"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <span
            id="label-timeline"
            className="block unicorn-caption text-fog"
          >
            Plazo objetivo
          </span>
          <div
            role="radiogroup"
            aria-labelledby="label-timeline"
            className="mt-2.5 grid grid-cols-2 gap-1 rounded-[3px] border border-iron bg-charcoal p-1 sm:grid-cols-4"
          >
            {inquiryConfig.timelines.map((option) => {
              const checked = timeline === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={checked}
                  onClick={() => setTimeline(option)}
                  className={`rounded-[3px] px-3 py-2 text-center unicorn-caption font-medium tabular-nums transition-colors duration-180 ease-unicorn ${
                    checked
                      ? "bg-chalk text-void"
                      : "text-fog hover:bg-slate hover:text-pearl"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block unicorn-caption text-fog"
            >
              Nombre
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Tu nombre o el de tu equipo"
              className="mt-2 w-full rounded-[3px] border border-fog/60 bg-charcoal px-3.5 py-2.5 text-[14px] text-chalk placeholder:text-ash transition-colors duration-180 ease-unicorn focus:border-lavender-beam focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block unicorn-caption text-fog"
            >
              Correo electrónico
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="nombre@empresa.com"
              className="mt-2 w-full rounded-[3px] border border-fog/60 bg-charcoal px-3.5 py-2.5 text-[14px] text-chalk placeholder:text-ash transition-colors duration-180 ease-unicorn focus:border-lavender-beam focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block unicorn-caption text-fog"
          >
            Contexto del proyecto
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            required
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Qué problema resuelve tu producto, en qué etapa está hoy y qué necesitas lograr."
            className="mt-2 w-full rounded-[3px] border border-fog/60 bg-charcoal px-3.5 py-2.5 text-[14px] text-chalk placeholder:text-ash transition-colors duration-180 ease-unicorn focus:border-lavender-beam focus:outline-none"
          />
        </div>

        <div className="sr-only" aria-hidden="true">
          <label htmlFor="contact-website">Sitio web</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
          />
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={submitState.status === "submitting"}
            className="btn-unicorn-primary px-5 py-2.5"
          >
            {submitState.status === "submitting"
              ? "Enviando consulta..."
              : "Enviar consulta"}
          </button>

          <p className="unicorn-caption text-fog">
            Respuesta habitual en menos de 24 horas hábiles.
          </p>
        </div>

        <div aria-live="polite" className="min-h-6">
          {submitState.status === "error" ? (
            <p className="rounded-[3px] border border-pearl/35 bg-charcoal px-4 py-2.5 unicorn-caption text-chalk">
              {submitState.message}
            </p>
          ) : null}

          {submitState.status === "success" ? (
            <p className="rounded-[3px] border border-lavender-beam bg-charcoal px-4 py-2.5 unicorn-caption text-chalk">
              {submitState.message}
            </p>
          ) : null}
        </div>
      </div>
    </form>
  );
}
