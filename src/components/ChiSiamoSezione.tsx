import Image from "next/image";
import { ristorante } from "@/content/ristorante";
import { immagini } from "@/content/immagini";
import { CtaPrenota } from "./CtaPrenota";

type Props = {
  id?: string;
  titolo?: string;
};

/** Storia: banda fotografica a tutta larghezza, testo e territori sotto. */
export function ChiSiamoSezione({ id, titolo }: Props) {
  const { storia } = ristorante;

  return (
    <section id={id} className="border-t border-linea bg-sfondo py-20 md:py-28">
      <div className="contenitore">
        <div className="relative aspect-[16/10] overflow-hidden border border-linea bg-superficie md:aspect-[16/6]">
          <Image
            src={immagini.tavolo.src}
            alt={immagini.tavolo.alt}
            fill
            sizes="100vw"
            className="object-cover"
          />
          <span className="absolute bottom-0 right-0 bg-[var(--accento)] px-4 py-3 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-white">
            {ristorante.monogramma} — La nostra storia
          </span>
        </div>
      </div>

      <div className="contenitore mt-14 grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <div>
          <h2 className="font-display text-4xl font-semibold tracking-[-0.05em] md:text-6xl">
            {titolo ?? storia.titolo}
          </h2>
          <div className="mt-8 max-w-2xl space-y-5 text-base leading-relaxed text-muted">
            {storia.paragrafi.map((paragrafo) => (
              <p key={paragrafo}>{paragrafo}</p>
            ))}
          </div>
          <p className="mt-8 border-l-[3px] border-l-[var(--accento)] pl-4 font-display text-xl font-semibold">
            {storia.firma}
          </p>
          <p className="testo-demo mt-5 max-w-2xl">
            {ristorante.notaDemoStoria}
          </p>
          <div className="mt-8">
            <CtaPrenota classe="px-6" />
          </div>
        </div>

        <div className="grid gap-4 self-start sm:grid-cols-2 lg:grid-cols-1">
          <div className="relative aspect-[4/5] overflow-hidden border border-linea bg-superficie">
            <Image
              src={immagini.cucina.src}
              alt={immagini.cucina.alt}
              fill
              sizes="(max-width: 1024px) 50vw, 38vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden border border-linea bg-superficie lg:ml-12">
            <Image
              src={immagini.sala.src}
              alt={immagini.sala.alt}
              fill
              sizes="(max-width: 1024px) 50vw, 34vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <div className="contenitore mt-20">
        <div className="border-t-[3px] border-t-[var(--accento)] pt-6">
          <h3 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
            Materie prime e territorio
          </h3>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {ristorante.territorio.map((voce, indice) => (
              <div key={voce.titolo} className="border-l border-linea pl-5">
                <span className="numero">{String(indice + 1).padStart(2, "0")}</span>
                <h4 className="mt-3 font-display text-xl font-semibold tracking-tight">
                  {voce.titolo}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {voce.testo}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
