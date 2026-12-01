import Image from "next/image";
import { menu, legendaOpzioni, type VoiceMenu } from "@/content/menu";
import { immagini } from "@/content/immagini";
import { ristorante } from "@/content/ristorante";
import { CtaPrenota } from "./CtaPrenota";

function Voce({ voce }: { voce: VoiceMenu }) {
  return (
    <li className="py-5">
      <div className="flex items-baseline justify-between gap-4">
        <h4 className="font-display text-lg font-semibold md:text-xl">
          {voce.nome}
        </h4>
        <span className="shrink-0 font-display text-lg font-semibold text-[var(--accento)]">
          {voce.prezzo}
        </span>
      </div>
      <p className="mt-2 max-w-2xl font-body text-sm leading-relaxed text-muted">
        {voce.descrizione}
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-2 font-body text-xs text-muted">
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

/** Menu: testata centrale, categorie in pannelli morbidi, foto e legenda a lato. */
export function MenuSezione() {
  return (
    <section id="menu" className="border-b border-linea bg-sfondo py-20 md:py-28">
      <div className="contenitore">
        <div className="text-center">
          <p className="occhiello justify-center">01 / Carta</p>
          <h2 className="mt-4 font-display text-5xl leading-tight md:text-6xl">
            Il menu
          </h2>
          <p className="mt-3 font-body text-sm italic text-muted">
            Aggiornato ogni stagione
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-body text-sm text-muted">
          {menu.map((categoria, indice) => (
            <span key={categoria.nome} className="whitespace-nowrap">
              {String(indice + 1).padStart(2, "0")} {categoria.nome}
            </span>
          ))}
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-start lg:gap-12">
          <div className="space-y-8">
            {menu.map((categoria, indice) => (
              <div key={categoria.nome} className="pannello p-6 md:p-8">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-linea pb-3">
                  <span className="numero">
                    {String(indice + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-2xl font-semibold md:text-3xl">
                    {categoria.nome}
                  </h3>
                  <span className="ml-auto font-body text-xs text-muted">
                    {categoria.voci.length} piatti
                  </span>
                </div>
                {categoria.nota ? (
                  <p className="mt-3 font-body text-xs leading-relaxed text-muted">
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
            <div className="pannello overflow-hidden">
              <div className="relative aspect-[4/5]">
                <Image
                  src={immagini.piatto.src}
                  alt={immagini.piatto.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 38vw"
                  className="object-cover"
                />
              </div>
            </div>
            <p className="mt-5 font-body text-sm leading-relaxed text-muted">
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

        <div className="pannello mt-12 p-6">
          <p className="font-body text-xs font-semibold text-[var(--accento)]">
            Legenda
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {legendaOpzioni.map((opzione) => (
              <span key={opzione} className="etichetta-menu etichetta-menu--opzione">
                {opzione}
              </span>
            ))}
          </div>
          <p className="mt-3 font-body text-xs text-muted">
            Gli allergeni sono indicati sotto ogni piatto.
          </p>
        </div>
      </div>
    </section>
  );
}
