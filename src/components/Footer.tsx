import Link from "next/link";
import { ristorante } from "@/content/ristorante";
import { navigazione } from "@/lib/navigazione";
import { CtaPrenota } from "./CtaPrenota";

export function Footer() {
  return (
    <footer className="bg-banda text-su-banda">
      <div className="contenitore py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-3xl font-semibold tracking-tight">
              {ristorante.nome}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-banda">
              {ristorante.sottotitoloHero}
            </p>
            <div className="mt-7">
              <CtaPrenota variante="su-banda" />
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-muted-banda">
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
            <p className="text-sm font-semibold uppercase tracking-widest text-muted-banda">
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

        <div className="mt-14 flex flex-col gap-3 border-t border-muted-banda/30 pt-6 text-xs text-muted-banda md:flex-row md:items-center md:justify-between">
          <p>© {ristorante.nome}</p>
          <p>{ristorante.notaDemoGenerale}</p>
        </div>
      </div>
    </footer>
  );
}
