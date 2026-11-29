"use client";

import { useEffect, useState, type FormEvent } from "react";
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

  useEffect(() => {
    const onSelectType = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      if (detail && inquiryConfig.projectTypes.includes(detail)) {
        setProjectType(detail);
      }
    };
    const onPrefillEmail = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      if (detail) {
        setEmail(detail);
      }
    };
    window.addEventListener("select-project-type", onSelectType);
    window.addEventListener("prefill-contact-email", onPrefillEmail);
    return () => {
      window.removeEventListener("select-project-type", onSelectType);
      window.removeEventListener("prefill-contact-email", onPrefillEmail);
    };
  }, []);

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
      className="graphite-card p-6 md:p-8"
    >
      <div className="space-y-7">
        <div>
          <span
            id="label-project-type"
            className="block mercury-body-sm text-ash-text"
          >
            Tipo de proyecto
          </span>
          <div
            role="radiogroup"
            aria-labelledby="label-project-type"
            className="mt-3 grid grid-cols-1 gap-1.5 rounded-[24px] bg-obsidian-button p-1.5 sm:grid-cols-2"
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
                  className={`rounded-[20px] px-4 py-2.5 text-center mercury-body-sm transition-colors duration-200 ease-calm ${
                    checked
                      ? "bg-ivory-text text-onyx-canvas font-medium"
                      : "text-ash-text hover:text-ivory-text"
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
            className="block mercury-body-sm text-ash-text"
          >
            Plazo objetivo
          </span>
          <div
            role="radiogroup"
            aria-labelledby="label-timeline"
            className="mt-3 grid grid-cols-2 gap-1.5 rounded-[24px] bg-obsidian-button p-1.5 sm:grid-cols-4 sm:rounded-[32px]"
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
                  className={`rounded-[20px] px-3 py-2.5 text-center mercury-body-sm tabular-nums transition-colors duration-200 ease-calm sm:rounded-[32px] ${
                    checked
                      ? "bg-ivory-text text-onyx-canvas font-medium"
                      : "text-ash-text hover:text-ivory-text"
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
              className="block mercury-body-sm text-ash-text"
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
              className="mt-2 w-full rounded-[32px] border border-slate-border/60 bg-onyx-canvas px-5 py-3 text-[16px] text-ivory-text placeholder:text-ash-text/65 transition-colors duration-200 ease-calm focus:border-mist-border focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block mercury-body-sm text-ash-text"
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
              className="mt-2 w-full rounded-[32px] border border-slate-border/60 bg-onyx-canvas px-5 py-3 text-[16px] text-ivory-text placeholder:text-ash-text/65 transition-colors duration-200 ease-calm focus:border-mist-border focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block mercury-body-sm text-ash-text"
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
            className="mt-2 w-full rounded-[16px] border border-slate-border/60 bg-onyx-canvas px-5 py-3.5 text-[16px] text-ivory-text placeholder:text-ash-text/65 transition-colors duration-200 ease-calm focus:border-mist-border focus:outline-none"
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
            className="btn-mercury-cobalt px-7 py-3.5"
          >
            {submitState.status === "submitting"
              ? "Enviando consulta..."
              : "Enviar consulta"}
          </button>

          <p className="mercury-body-sm text-ash-text">
            Respuesta habitual en menos de 24 horas hábiles.
          </p>
        </div>

        <div aria-live="polite" className="min-h-6">
          {submitState.status === "error" ? (
            <p className="rounded-[12px] border border-mist-border/35 bg-onyx-canvas px-4 py-3 mercury-body-sm text-ivory-text">
              {submitState.message}
            </p>
          ) : null}

          {submitState.status === "success" ? (
            <p className="rounded-[12px] border border-cobalt/70 bg-onyx-canvas px-4 py-3 mercury-body-sm text-ivory-text">
              {submitState.message}
            </p>
          ) : null}
        </div>
      </div>
    </form>
  );
}
