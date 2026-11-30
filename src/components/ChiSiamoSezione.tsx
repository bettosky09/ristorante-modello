import Image from "next/image";
import { ristorante } from "@/content/ristorante";
import { immagini } from "@/content/immagini";
import { CtaPrenota } from "./CtaPrenota";

type Props = {
  id?: string;
  titolo?: string;
};

export function ChiSiamoSezione({ id, titolo }: Props) {
  const { storia } = ristorante;

  return (
    <section id={id} className="bg-sfondo py-20 md:py-28">
      <div className="contenitore">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div>
            <h2 className="font-display text-4xl leading-tight tracking-tight md:text-5xl">
              {titolo ?? storia.titolo}
            </h2>
            <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-muted">
              {storia.paragrafi.map((paragrafo) => (
                <p key={paragrafo}>{paragrafo}</p>
              ))}
            </div>
            <p className="mt-6 font-display text-lg italic">
              {storia.firma}
            </p>
            <p className="testo-demo mt-4 max-w-2xl">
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

        <div className="mt-20 border-t border-linea pt-10">
          <h3 className="font-display text-2xl md:text-3xl">
            Materie prime e territorio
          </h3>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {ristorante.territorio.map((voce, indice) => (
              <div
                key={voce.titolo}
                className="border-t border-linea pt-4"
              >
                <span className="font-display text-sm text-accento-testo">
                  0{indice + 1}
                </span>
                <h4 className="mt-2 font-display text-xl font-semibold">
                  {voce.titolo}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {voce.testo}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-5 border-t border-linea pt-8">
          <p className="font-display text-2xl">
            Venite a conoscerci di persona.
          </p>
          <CtaPrenota classe="px-6" />
        </div>
      </div>
    </section>
  );
}
