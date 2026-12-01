import Link from "next/link";
import { ristorante } from "@/content/ristorante";
import { navigazione } from "@/lib/navigazione";
import { CtaPrenota } from "./CtaPrenota";

export function Footer() {
  return (
    <footer className="border-t-[3px] border-t-[var(--accento)] bg-[var(--banda-scura)] text-white">
      <div className="contenitore py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-4xl font-semibold tracking-[-0.05em]">
              {ristorante.nome}
            </p>
            <div aria-hidden="true" className="mt-5 h-[3px] w-16 bg-[var(--accento)]" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-banda">
              {ristorante.sottotitoloHero}
            </p>
            <div className="mt-7">
              <CtaPrenota variante="su-banda" />
            </div>
          </div>

          <div>
            <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted-banda">
              Esplora
            </p>
            <ul className="mt-5 space-y-3 text-sm">
              {navigazione.map((voce) => (
                <li key={voce.href}>
                  <Link
                    href={voce.href}
                    className="transition-colors hover:underline hover:decoration-2 hover:underline-offset-4"
                  >
                    {voce.etichetta}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted-banda">
              Dove siamo
            </p>
            <address className="mt-5 space-y-2 text-sm not-italic leading-relaxed">
              <p>{ristorante.indirizzo.completo}</p>
              <p>
                <a
                  href={ristorante.telefonoHref}
                  className="transition-colors hover:underline hover:decoration-2 hover:underline-offset-4"
                >
                  {ristorante.telefono}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${ristorante.email}`}
                  className="transition-colors hover:underline hover:decoration-2 hover:underline-offset-4"
                >
                  {ristorante.email}
                </a>
              </p>
              <p className="text-muted-banda">{ristorante.notaOrari}</p>
            </address>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/20 pt-6 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-muted-banda md:flex-row md:items-center md:justify-between">
          <p>© {ristorante.nome}</p>
          <p>{ristorante.notaDemoGenerale}</p>
        </div>
      </div>
    </footer>
  );
}
