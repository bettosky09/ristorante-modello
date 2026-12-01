import Image from "next/image";
import { menu, legendaOpzioni, type VoiceMenu } from "@/content/menu";
import { immagini } from "@/content/immagini";
import { ristorante } from "@/content/ristorante";
import { CtaPrenota } from "./CtaPrenota";

function Voce({ voce }: { voce: VoiceMenu }) {
  return (
    <li className="py-5">
      <div className="flex items-baseline justify-between gap-4">
        <h4 className="font-display text-lg font-semibold tracking-tight">
          {voce.nome}
        </h4>
        <span className="shrink-0 font-mono text-sm font-semibold text-[var(--accento)]">
          {voce.prezzo}
        </span>
      </div>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
        {voce.descrizione}
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-[0.68rem] text-muted">
        <span>
          Allergeni: {voce.allergeni.length ? voce.allergeni.join(", ") : "nessuno tra i principali"}
        </span>
        {voce.opzioni.map((opzione) => (
          <span key={opzione} className="etichetta-menu etichetta-menu--opzione">
            {opzione}
          </span>
        ))}
      </div>
    </li>
  );
}

/** Menu: indice in alto, categorie numerate a sinistra, foto e legenda a destra. */
export function MenuSezione() {
  return (
    <section id="menu" className="border-b border-linea bg-sfondo py-20 md:py-28">
      <div className="contenitore">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-linea pb-6">
          <div>
            <p className="occhiello">01 / Carta</p>
            <h2 className="mt-4 font-display text-5xl font-semibold tracking-[-0.05em] md:text-7xl">
              Il menu
            </h2>
          </div>
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
            Aggiornato ogni stagione
          </span>
        </div>

        <div className="mt-6 flex flex-wrap gap-x-7 gap-y-2 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-muted">
          {menu.map((categoria, indice) => (
            <span key={categoria.nome}>
              {String(indice + 1).padStart(2, "0")} {categoria.nome}
            </span>
          ))}
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-start lg:gap-16">
          <div className="space-y-14">
            {menu.map((categoria, indice) => (
              <div key={categoria.nome}>
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b-[3px] border-b-[var(--accento)] pb-3">
                  <span className="numero">
                    {String(indice + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">
                    {categoria.nome}
                  </h3>
                  <span className="ml-auto font-mono text-[0.68rem] uppercase tracking-[0.1em] text-muted">
                    {categoria.voci.length} piatti
                  </span>
                </div>
                {categoria.nota ? (
                  <p className="mt-3 text-xs leading-relaxed text-muted">
                    {categoria.nota}
                  </p>
                ) : null}
                <ul className="divide-y divide-linea">
                  {categoria.voci.map((voce) => (
                    <Voce key={voce.nome} voce={voce} />
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <aside className="lg:sticky lg:top-24">
            <div className="relative aspect-[4/5] overflow-hidden border border-linea bg-superficie">
              <Image
                src={immagini.piatto.src}
                alt={immagini.piatto.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 38vw"
                className="object-cover"
              />
            </div>
            <p className="mt-5 text-sm leading-relaxed text-muted">
              Piatti semplici, ingredienti riconoscibili e prezzi chiari. Trovi
              qui le categorie principali e le indicazioni per allergeni,
              opzioni vegetariane, vegane e senza glutine.
            </p>
            <p className="testo-demo mt-3">{ristorante.notaDemoMenu}</p>
            <div className="mt-6">
              <CtaPrenota classe="w-full" />
            </div>
          </aside>
        </div>

        <div className="mt-14 border border-linea bg-superficie p-5">
          <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted">
            Legenda
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {legendaOpzioni.map((opzione) => (
              <span key={opzione} className="etichetta-menu etichetta-menu--opzione">
                {opzione}
              </span>
            ))}
          </div>
          <p className="mt-3 text-xs text-muted">
            Gli allergeni sono indicati sotto ogni piatto.
          </p>
        </div>
      </div>
    </section>
  );
}
