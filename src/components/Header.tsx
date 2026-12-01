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
    <header className="sticky top-0 z-50 border-t-[3px] border-t-[var(--accento)] border-b border-linea bg-sfondo">
      <div className="contenitore flex h-16 items-center justify-between gap-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3"
          aria-label={`${ristorante.nome} — torna all'inizio`}
        >
          <span
            aria-hidden="true"
            className="grid size-8 place-items-center bg-[var(--accento)] font-mono text-xs font-semibold text-white"
          >
            {ristorante.monogramma}
          </span>
          <span className="font-display text-lg font-semibold tracking-[-0.04em]">
            {ristorante.nome}
          </span>
        </Link>

        <nav
          aria-label="Navigazione principale"
          className="hidden items-center gap-7 lg:flex"
        >
          {navigazione.map((voce) => (
            <Link
              key={voce.href}
              href={voce.href}
              className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.12em] text-muted transition-colors hover:text-[var(--accento)]"
            >
              {voce.etichetta}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <CtaPrenota classe="px-4" />
        </div>

        <button
          ref={bottone}
          type="button"
          aria-expanded={aperto}
          aria-controls="menu-mobile"
          onClick={() => setAperto((valore) => !valore)}
          className="grid size-10 place-items-center border border-linea transition-colors hover:bg-superficie lg:hidden"
        >
          {aperto ? (
            <X size={20} aria-hidden="true" />
          ) : (
            <List size={20} aria-hidden="true" />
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
          className="border-t border-linea bg-sfondo px-5 pb-6 pt-3 lg:hidden"
        >
          <nav aria-label="Navigazione mobile" className="flex flex-col">
            {navigazione.map((voce) => (
              <Link
                key={voce.href}
                href={voce.href}
                onClick={() => setAperto(false)}
                className="flex items-center gap-3 border-b border-linea py-3 font-mono text-xs uppercase tracking-[0.14em]"
              >
                <span aria-hidden="true" className="size-2 bg-[var(--accento)]" />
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
