import Image from "next/image";
import { menu, legendaOpzioni, type VoiceMenu } from "@/content/menu";
import { immagini } from "@/content/immagini";
import { ristorante } from "@/content/ristorante";
import { ctaMenu } from "@/lib/navigazione";
import Link from "next/link";
import { CtaPrenota } from "./CtaPrenota";

type Props = {
  id?: string;
  titolo?: string;
  mostraLinkMenu?: boolean;
};

function Voce({ voce }: { voce: VoiceMenu }) {
  return (
    <li className="py-4">
      <div className="flex items-baseline gap-2">
        <h4 className="font-display text-lg font-semibold">{voce.nome}</h4>
        <span className="leader" aria-hidden="true" />
        <span className="shrink-0 font-display text-lg font-semibold text-accento-testo">
          {voce.prezzo}
        </span>
      </div>
      <p className="mt-1 max-w-prose text-sm leading-relaxed text-muted">
        {voce.descrizione}
      </p>
      <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs">
        <span className="text-muted">
          Allergeni: {voce.allergeni.length ? voce.allergeni.join(", ") : "nessuno tra i principali"}
        </span>
        {voce.opzioni.map((opzione) => (
          <span
            key={opzione}
            className="etichetta-menu etichetta-menu--opzione"
          >
            {opzione}
          </span>
        ))}
      </div>
    </li>
  );
}

export function MenuSezione({
  id,
  titolo = "Il menu",
  mostraLinkMenu = true,
}: Props) {
  return (
    <section id={id} className="bg-sfondo py-20 md:py-28">
      <div className="contenitore">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center">
          <div>
            <h2 className="font-display text-4xl leading-tight tracking-tight md:text-5xl">
              {titolo}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
              Piatti semplici, ingredienti riconoscibili e prezzi chiari.
              Trovi qui le categorie principali e le indicazioni per
              allergeni, opzioni vegetariane, vegane e senza glutine.
            </p>
            <p className="testo-demo mt-4 max-w-xl">{ristorante.notaDemoMenu}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CtaPrenota classe="px-6" />
              {mostraLinkMenu ? (
                <Link
                  href={ctaMenu.href}
                  className="btn btn-secondario px-6 text-inchiostro"
                >
                  {ctaMenu.etichetta}
                </Link>
              ) : null}
            </div>
          </div>

          <div className="relative aspect-[4/5] w-full overflow-hidden border border-linea bg-superficie">
            <Image
              src={immagini.piatto.src}
              alt={immagini.piatto.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center gap-2 border-y border-linea py-4 text-xs text-muted">
          <span className="font-semibold text-inchiostro">Legenda:</span>
          {legendaOpzioni.map((opzione) => (
            <span key={opzione} className="etichetta-menu etichetta-menu--opzione">
              {opzione}
            </span>
          ))}
          <span className="ml-auto">
            Gli allergeni sono indicati sotto ogni piatto.
          </span>
        </div>

        <div className="mt-12 grid gap-x-14 gap-y-14 md:grid-cols-2">
          {menu.map((categoria) => (
            <div key={categoria.nome}>
              <h3 className="border-b border-linea pb-3 font-display text-2xl font-semibold">
                {categoria.nome}
              </h3>
              {categoria.nota ? (
                <p className="mt-2 text-xs leading-relaxed text-muted">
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

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-linea pt-8">
          <p className="font-display text-2xl">
            Il tavolo giusto vi aspetta.
          </p>
          <CtaPrenota classe="px-6" />
        </div>
      </div>
    </section>
  );
}
