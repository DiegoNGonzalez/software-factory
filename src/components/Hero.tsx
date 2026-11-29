"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { siteConfig } from "@/data/site";

export function Hero() {
  const { hero } = siteConfig;
  const [quickEmail, setQuickEmail] = useState("");

  function handleQuickStart(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = quickEmail.trim();
    if (trimmed && typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("prefill-contact-email", { detail: trimmed })
      );
    }
    const target = document.getElementById("contacto");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <section className="relative flex min-h-[92svh] items-center justify-center overflow-hidden pt-28 pb-20 md:pt-32 md:pb-24">
      <Image
        src={hero.stageImage}
        alt={hero.stageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-onyx-canvas/68 via-onyx-canvas/50 to-onyx-canvas"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 md:px-10">
        <div className="mx-auto flex max-w-[680px] flex-col items-center text-center">
          <h1 className="mercury-display">
            {hero.headline}
          </h1>

          <p className="mt-6 max-w-[54ch] text-[18px] leading-[1.45] text-ash-text">
            {hero.supportingCopy}
          </p>

          <form
            onSubmit={handleQuickStart}
            className="mt-9 flex w-full max-w-[490px] flex-col gap-3 sm:flex-row sm:items-center sm:gap-2 sm:rounded-[40px] sm:border sm:border-ivory-text/70 sm:bg-onyx-canvas/55 sm:p-1.5 sm:backdrop-blur-md"
          >
            <label htmlFor="hero-email" className="sr-only">
              Tu correo electrónico
            </label>
            <input
              id="hero-email"
              type="email"
              value={quickEmail}
              onChange={(event) => setQuickEmail(event.target.value)}
              placeholder="tu@empresa.com"
              className="w-full rounded-[32px] border border-ivory-text/70 bg-onyx-canvas/55 px-5 py-3.5 text-[16px] text-ivory-text placeholder:text-ash-text backdrop-blur-md transition-colors duration-200 ease-calm focus:border-ivory-text focus:outline-none sm:border-0 sm:bg-transparent sm:py-2.5 sm:backdrop-blur-none"
            />
            <button
              type="submit"
              className="btn-mercury-cobalt shrink-0 px-7 py-3.5 whitespace-nowrap sm:py-3"
            >
              {hero.ctaLabel}
            </button>
          </form>

          <div className="mt-9">
            <Link
              href="#proyectos"
              className="inline-flex items-center gap-2 rounded-[40px] px-4 py-2 mercury-body-sm text-ash-text transition-colors duration-200 ease-calm hover:bg-obsidian-button/70 hover:text-ivory-text"
            >
              <span>Ver casos de estudio</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                fill="none"
                className="h-4 w-4"
              >
                <path
                  d="M8 3.5v9m0 0L4.5 9M8 12.5L11.5 9"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
