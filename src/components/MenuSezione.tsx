import Image from "next/image";
import { menu, legendaOpzioni, type VoiceMenu } from "@/content/menu";
import { immagini } from "@/content/immagini";
import { ristorante } from "@/content/ristorante";
import { CtaPrenota } from "./CtaPrenota";

function Voce({ voce }: { voce: VoiceMenu }) {
  return (
    <li className="py-4">
      <div className="flex items-baseline justify-between gap-4">
        <h4 className="font-display text-lg font-semibold text-inchiostro">
          {voce.nome}
        </h4>
        <span className="shrink-0 font-display text-base font-semibold text-[var(--accento)]">
          {voce.prezzo}
        </span>
      </div>
      <p className="mt-1.5 font-body text-sm leading-relaxed text-muted">
        {voce.descrizione}
      </p>
      <div className="mt-2.5 flex flex-wrap items-center gap-2 font-body text-xs text-muted">
        <span>
          Allergeni:{" "}
          {voce.allergeni.length ? voce.allergeni.join(", ") : "nessuno tra i principali"}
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

/** Menu in griglia: ogni categoria ha la sua foto, così la sezione resta leggibile. */
export function MenuSezione() {
  return (
    <section id="menu" className="border-b border-linea bg-[var(--sfondo-alt)] py-20 md:py-28">
      <div className="contenitore">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-5xl leading-tight md:text-6xl">
            Il menu
          </h2>
          <p className="mt-3 font-body text-sm italic text-muted">
            Aggiornato ogni stagione
          </p>
          <p className="mt-5 font-body text-base leading-relaxed text-muted">
            Piatti semplici, ingredienti riconoscibili e prezzi chiari. Per ogni
            voce trovi allergeni e opzioni alimentari.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {menu.map((categoria, indice) => {
            const foto =
              immagini.categorie[categoria.nome as keyof typeof immagini.categorie];

            return (
              <article key={categoria.nome} className="pannello overflow-hidden">
                {foto ? (
                  <div data-rivela="foto" className="relative aspect-[16/9] overflow-hidden border-b border-linea">
                    <Image
                      src={foto.src}
                      alt={foto.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[rgba(51,41,31,0.18)] to-transparent"
                    />
                  </div>
                ) : null}

                <div className="p-6 md:p-7">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-linea pb-4">
                    <span className="numero">
                      {String(indice + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display text-2xl font-semibold md:text-[2rem]">
                      {categoria.nome}
                    </h3>
                    <span className="ml-auto font-body text-xs text-muted">
                      {categoria.voci.length}{" "}
                      {categoria.voci.length === 1 ? "proposta" : "piatti"}
                    </span>
                  </div>

                  {categoria.nota ? (
                    <p className="mt-3 font-body text-sm leading-relaxed text-muted">
                      {categoria.nota}
                    </p>
                  ) : null}

                  <ul className="mt-2 divide-y divide-linea">
                    {categoria.voci.map((voce) => (
                      <Voce key={voce.nome} voce={voce} />
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div className="pannello p-6">
            <p className="font-body text-xs font-semibold tracking-[0.12em] text-[var(--accento)] uppercase">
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
            <p className="testo-demo mt-3">{ristorante.notaDemoMenu}</p>
          </div>

          <div className="lg:pb-1">
            <CtaPrenota classe="w-full px-8 lg:w-auto" />
          </div>
        </div>
      </div>
    </section>
  );
}
