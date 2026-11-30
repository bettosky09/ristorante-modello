"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { List, X } from "@phosphor-icons/react";
import { ristorante } from "@/content/ristorante";
import { navigazione } from "@/lib/navigazione";
import { CtaPrenota } from "./CtaPrenota";

export function Header() {
  const [aperto, setAperto] = useState(false);
  const bottone = useRef<HTMLButtonElement>(null);
  const pannello = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!aperto) return;

    pannello.current?.querySelector("a")?.focus();

    function chiudiConEscape(evento: KeyboardEvent) {
      if (evento.key === "Escape") {
        setAperto(false);
        bottone.current?.focus();
      }
    }

    document.addEventListener("keydown", chiudiConEscape);
    return () => document.removeEventListener("keydown", chiudiConEscape);
  }, [aperto]);

  return (
    <header className="sticky top-0 z-50 border-b border-linea bg-sfondo/95 backdrop-blur-sm">
      <div className="contenitore flex h-[72px] items-center justify-between gap-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3"
          aria-label={`${ristorante.nome} — torna all'inizio`}
        >
          <span
            aria-hidden="true"
            className="grid size-10 place-items-center border border-accento font-display text-sm font-semibold text-accento-testo"
          >
            {ristorante.monogramma}
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">
            {ristorante.nome}
          </span>
        </Link>

        <nav
          aria-label="Navigazione principale"
          className="hidden items-center gap-8 lg:flex"
        >
          {navigazione.map((voce) => (
            <Link
              key={voce.href}
              href={voce.href}
              className="text-sm font-medium text-muted transition-colors hover:text-accento-testo"
            >
              {voce.etichetta}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <CtaPrenota classe="px-5" />
        </div>

        <button
          ref={bottone}
          type="button"
          aria-expanded={aperto}
          aria-controls="menu-mobile"
          onClick={() => setAperto((valore) => !valore)}
          className="grid size-11 place-items-center border border-linea lg:hidden"
        >
          {aperto ? (
            <X size={22} aria-hidden="true" />
          ) : (
            <List size={22} aria-hidden="true" />
          )}
          <span className="sr-only">
            {aperto ? "Chiudi il menu" : "Apri il menu"}
          </span>
        </button>
      </div>

      {aperto ? (
        <div
          id="menu-mobile"
          ref={pannello}
          className="border-t border-linea bg-sfondo px-5 pb-6 pt-4 lg:hidden"
        >
          <nav aria-label="Navigazione mobile" className="flex flex-col">
            {navigazione.map((voce) => (
              <Link
                key={voce.href}
                href={voce.href}
                onClick={() => setAperto(false)}
                className="border-b border-linea py-3 font-display text-xl"
              >
                {voce.etichetta}
              </Link>
            ))}
          </nav>
          <div className="mt-5">
            <CtaPrenota classe="w-full" />
          </div>
        </div>
      ) : null}
    </header>
  );
}
