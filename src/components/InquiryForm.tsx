"use client";

import { useEffect, useState, type FormEvent } from "react";
import { SendIcon } from "@/components/icons/src";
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
  const [website, setWebsite] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });

  useEffect(() => {
    const onSelectType = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      if (detail && inquiryConfig.projectTypes.includes(detail)) {
        setProjectType(detail);
      }
    };
    window.addEventListener("select-project-type", onSelectType);
    return () => window.removeEventListener("select-project-type", onSelectType);
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedWebsite = website.trim();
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
          website: trimmedWebsite,
          message: trimmedMessage,
          honeypot,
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
          "Consulta recibida. Te responderé en menos de 24 h hábiles.",
      });
      setName("");
      setEmail("");
      setWebsite("");
      setMessage("");
      setHoneypot("");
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
      className="rounded-xl border border-border bg-surface p-6 md:p-8"
    >
      <div className="space-y-6">
        <div>
          <span
            id="label-project-type"
            className="block font-mono text-xs tracking-wider text-muted"
          >
            TIPO DE PROYECTO
          </span>
          <div
            role="radiogroup"
            aria-labelledby="label-project-type"
            className="mt-2.5 grid grid-cols-1 gap-1.5 rounded-xl border border-border bg-background p-1.5 sm:grid-cols-2"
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
                  className={`rounded-lg px-3.5 py-2 text-center text-sm transition-colors ${
                    checked
                      ? "bg-accent font-semibold text-accent-foreground"
                      : "font-medium text-muted hover:text-foreground"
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
            className="block font-mono text-xs tracking-wider text-muted"
          >
            PLAZO OBJETIVO
          </span>
          <div
            role="radiogroup"
            aria-labelledby="label-timeline"
            className="mt-2.5 grid grid-cols-1 gap-1.5 rounded-xl border border-border bg-background p-1.5 sm:grid-cols-2"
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
                  className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-center text-sm tabular-nums transition-colors ${
                    checked
                      ? "bg-accent font-semibold text-accent-foreground"
                      : "font-medium text-muted hover:text-foreground"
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
              className="block font-mono text-xs tracking-wider text-muted"
            >
              NOMBRE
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
              className="mt-2 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 font-sans text-sm text-foreground placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block font-mono text-xs tracking-wider text-muted"
            >
              CORREO ELECTRÓNICO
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
              className="mt-2 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 font-sans text-sm text-foreground placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-website"
            className="block font-mono text-xs tracking-wider text-muted"
          >
            SITIO WEB (OPCIONAL)
          </label>
          <input
            id="contact-website"
            name="website"
            type="url"
            autoComplete="url"
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
            placeholder="https://tuempresa.com"
            className="mt-2 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 font-sans text-sm text-foreground placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block font-mono text-xs tracking-wider text-muted"
          >
            CONTEXTO DEL PROYECTO
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            required
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Qué problema resuelve tu producto, en qué etapa está hoy y qué necesitas lograr."
            className="mt-2 w-full resize-none rounded-lg border border-border bg-background px-3.5 py-2.5 font-sans text-sm text-foreground placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none"
          />
        </div>

        <div className="sr-only" aria-hidden="true">
          <label htmlFor="contact-company-code">Empresa</label>
          <input
            id="contact-company-code"
            name="honeypot"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(event) => setHoneypot(event.target.value)}
          />
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={submitState.status === "submitting"}
            className="btn-amber-primary px-6 py-2.5"
          >
            <SendIcon size={16} />
            <span>
              {submitState.status === "submitting"
                ? "Enviando consulta..."
                : "Enviar consulta"}
            </span>
          </button>

          <p className="font-mono text-xs text-muted">
            Respuesta habitual en menos de 24 h hábiles
          </p>
        </div>

        <div aria-live="polite" className="min-h-6">
          {submitState.status === "error" ? (
            <p className="rounded-lg border border-red-500/40 bg-background px-4 py-2.5 font-sans text-sm text-foreground">
              {submitState.message}
            </p>
          ) : null}

          {submitState.status === "success" ? (
            <p className="rounded-lg border border-accent/60 bg-background px-4 py-2.5 font-sans text-sm text-foreground">
              {submitState.message}
            </p>
          ) : null}
        </div>
      </div>
    </form>
  );
}
