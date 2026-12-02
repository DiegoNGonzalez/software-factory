import { NextResponse } from "next/server";
import { inquiryConfig, siteConfig } from "@/data/site";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  projectType?: unknown;
  timeline?: unknown;
  message?: unknown;
  website?: unknown;
  honeypot?: unknown;
}

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const RATE_LIMIT_MAX_KEYS = 1000;
// En entornos serverless este límite aplica por instancia en memoria.
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }
  const realIp = request.headers.get("x-real-ip");
  if (realIp) {
    return realIp.trim();
  }
  return "local";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  for (const [key, entry] of rateLimitStore.entries()) {
    if (now > entry.resetAt) {
      rateLimitStore.delete(key);
    }
  }

  const entry = rateLimitStore.get(ip);

  if (!entry) {
    if (rateLimitStore.size >= RATE_LIMIT_MAX_KEYS) {
      const oldestKey = rateLimitStore.keys().next().value;
      if (oldestKey) {
        rateLimitStore.delete(oldestKey);
      }
    }
    rateLimitStore.set(ip, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return false;
  }

  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  entry.count += 1;
  return false;
}

function isValidOptionalWebsite(value: string): boolean {
  if (!value) return true;
  const candidate =
    value.startsWith("http://") || value.startsWith("https://")
      ? value
      : `https://${value}`;
  try {
    const parsed = new URL(candidate);
    return (
      (parsed.protocol === "http:" || parsed.protocol === "https:") &&
      parsed.hostname.includes(".")
    );
  } catch {
    return false;
  }
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  const ip = getClientIp(request);

  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Se recibieron demasiadas consultas seguidas desde tu conexión. Espera unos minutos o escribe directo por correo.",
      },
      { status: 429 }
    );
  }

  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "El formato de la solicitud no es válido." },
      { status: 400 }
    );
  }

  if (typeof body.honeypot === "string" && body.honeypot.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const projectType =
    typeof body.projectType === "string" ? body.projectType.trim() : "";
  const timeline =
    typeof body.timeline === "string" ? body.timeline.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const website = typeof body.website === "string" ? body.website.trim() : "";

  if (name.length < 2 || name.length > 100) {
    return NextResponse.json(
      {
        ok: false,
        error: "Ingresa un nombre válido de entre 2 y 100 caracteres.",
      },
      { status: 400 }
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160) {
    return NextResponse.json(
      { ok: false, error: "Ingresa un correo electrónico válido." },
      { status: 400 }
    );
  }

  if (!inquiryConfig.projectTypes.includes(projectType)) {
    return NextResponse.json(
      { ok: false, error: "Selecciona un tipo de proyecto válido." },
      { status: 400 }
    );
  }

  if (!inquiryConfig.timelines.includes(timeline)) {
    return NextResponse.json(
      { ok: false, error: "Selecciona un plazo objetivo válido." },
      { status: 400 }
    );
  }

  if (message.length < 10 || message.length > 2500) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "El contexto del proyecto debe tener entre 10 y 2500 caracteres.",
      },
      { status: 400 }
    );
  }

  if (website.length > 200) {
    return NextResponse.json(
      {
        ok: false,
        error: "El sitio web no puede superar los 200 caracteres.",
      },
      { status: 400 }
    );
  }

  if (!isValidOptionalWebsite(website)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Ingresa una dirección de sitio web válida (por ejemplo, https://tuempresa.com).",
      },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = (process.env.CONTACT_TO_EMAIL || siteConfig.email).trim();
  const fromEmail = (
    process.env.CONTACT_FROM_EMAIL ||
    `${siteConfig.name} <onboarding@resend.dev>`
  ).trim();

  if (!resendApiKey) {
    console.info("[contact:demo]", {
      name,
      email,
      projectType,
      timeline,
      website: website || undefined,
      message,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json({
      ok: true,
      mode: "demo",
      message:
        "Consulta recibida en modo demo local. Configura RESEND_API_KEY para activar el envío real por correo.",
    });
  }

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `Nueva consulta (${projectType}): ${name}`,
        text: [
          `Nombre: ${name}`,
          `Correo: ${email}`,
          `Tipo de proyecto: ${projectType}`,
          `Plazo objetivo: ${timeline}`,
          ...(website ? [`Sitio web: ${website}`] : []),
          "",
          "Contexto:",
          message,
        ].join("\n"),
        html: `
          <div style="font-family: Inter, Arial, sans-serif; color: #0E1116; line-height: 1.6;">
            <h2 style="margin: 0 0 16px;">Nueva consulta desde ${escapeHtml(siteConfig.handle)}</h2>
            <p><strong>Nombre:</strong> ${escapeHtml(name)}</p>
            <p><strong>Correo:</strong> ${escapeHtml(email)}</p>
            <p><strong>Tipo de proyecto:</strong> ${escapeHtml(projectType)}</p>
            <p><strong>Plazo objetivo:</strong> ${escapeHtml(timeline)}</p>
            ${website ? `<p><strong>Sitio web:</strong> ${escapeHtml(website)}</p>` : ""}
            <hr style="border: 0; border-top: 1px solid #D6DBD4; margin: 20px 0;" />
            <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
          </div>
        `,
      }),
    });

    if (!resendResponse.ok) {
      const errorText = await resendResponse.text();
      console.error("[contact:resend_error]", resendResponse.status, errorText);
      return NextResponse.json(
        {
          ok: false,
          error:
            "No se pudo entregar tu consulta por correo en este momento. Escribe directo a " +
            siteConfig.email,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      mode: "resend",
      message:
        "Consulta enviada. Revisaré tu mensaje y te responderé en menos de 24 horas hábiles.",
    });
  } catch (error) {
    console.error("[contact:network_error]", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "Ocurrió un error temporal al procesar el envío. Puedes escribir directo a " +
          siteConfig.email,
      },
      { status: 502 }
    );
  }
}
