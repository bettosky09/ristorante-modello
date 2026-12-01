import Image from "next/image";
import Link from "next/link";
import { ristorante } from "@/content/ristorante";
import { immagini } from "@/content/immagini";
import { ctaMenu } from "@/lib/navigazione";
import { CtaPrenota } from "./CtaPrenota";

/** Hero a due colonne: testo a sinistra, fotografia a destra. Niente overlay scuro. */
export function Hero() {
  return (
    <section id="home" className="border-b border-linea bg-sfondo">
      <div className="contenitore grid min-h-[100dvh] gap-10 py-16 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-center lg:gap-14 lg:py-12">
        <div className="max-w-2xl">
          <p className="occhiello">{ristorante.eyebrow}</p>
          <h1 className="mt-6 font-display text-[clamp(2.75rem,6.5vw,5.25rem)] font-semibold leading-[0.96] tracking-[-0.05em]">
            {ristorante.titoloHero}
          </h1>
          <div aria-hidden="true" className="mt-8 h-[3px] w-20 bg-[var(--accento)]" />
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            {ristorante.sottotitoloHero}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <CtaPrenota classe="px-6" />
            <Link href={ctaMenu.href} className="btn btn-secondario px-6">
              {ctaMenu.etichetta}
            </Link>
          </div>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden border border-linea bg-superficie lg:aspect-auto lg:min-h-[72vh]">
          <Image
            src={immagini.hero.src}
            alt={immagini.hero.alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-cover"
          />
          <div aria-hidden="true" className="sovrapposizione-hero absolute inset-0" />
          <p className="absolute bottom-0 left-0 bg-[var(--accento)] px-4 py-3 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-white">
            {ristorante.monogramma} — {ristorante.eyebrow}
          </p>
        </div>
      </div>
    </section>
  );
}
