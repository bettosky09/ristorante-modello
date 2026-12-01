import Image from "next/image";
import { ristorante } from "@/content/ristorante";
import { immagini } from "@/content/immagini";
import { CtaPrenota } from "./CtaPrenota";

type Props = {
  id?: string;
  titolo?: string;
};

/** Storia: fotografia a tutta larghezza e testo con ritmo da racconto. */
export function ChiSiamoSezione({ id, titolo }: Props) {
  const { storia } = ristorante;

  return (
    <section id={id} className="border-t border-linea bg-sfondo py-20 md:py-28">
      <div className="contenitore">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[24px] border border-linea bg-superficie shadow-[0_16px_44px_rgba(51,41,31,0.1)] md:aspect-[16/6]">
          <Image
            src={immagini.tavolo.src}
            alt={immagini.tavolo.alt}
            fill
            sizes="100vw"
            className="object-cover"
          />
          <span className="absolute right-5 bottom-5 rounded-full bg-[var(--sfondo)] px-4 py-2 font-body text-xs font-semibold text-inchiostro">
            {ristorante.monogramma} — La nostra storia
          </span>
        </div>
      </div>

      <div className="contenitore mt-14 grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <div>
          <h2 className="font-display text-4xl leading-tight md:text-5xl">
            {titolo ?? storia.titolo}
          </h2>
          <div className="mt-8 max-w-2xl space-y-5 font-body text-base leading-relaxed text-muted">
            {storia.paragrafi.map((paragrafo) => (
              <p key={paragrafo}>{paragrafo}</p>
            ))}
          </div>
          <p className="mt-8 border-l-2 border-l-[var(--accento)] pl-4 font-display text-xl italic text-[var(--accento)]">
            {storia.firma}
          </p>
          <p className="testo-demo mt-5 max-w-2xl">
            {ristorante.notaDemoStoria}
          </p>
          <div className="mt-8">
            <CtaPrenota classe="px-6" />
          </div>
        </div>

        <div className="grid gap-5 self-start sm:grid-cols-2 lg:grid-cols-1">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] border border-linea bg-superficie shadow-[0_12px_30px_rgba(51,41,31,0.08)]">
            <Image
              src={immagini.cucina.src}
              alt={immagini.cucina.alt}
              fill
              sizes="(max-width: 1024px) 50vw, 38vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] border border-linea bg-superficie shadow-[0_12px_30px_rgba(51,41,31,0.08)] lg:ml-12">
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
        <div className="border-t border-linea pt-6">
          <h3 className="font-display text-3xl md:text-4xl">
            Materie prime e territorio
          </h3>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {ristorante.territorio.map((voce, indice) => (
              <div key={voce.titolo} className="border-l border-linea pl-5">
                <span className="numero">{String(indice + 1).padStart(2, "0")}</span>
                <h4 className="mt-3 font-display text-xl font-semibold">
                  {voce.titolo}
                </h4>
                <p className="mt-2 font-body text-sm leading-relaxed text-muted">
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
