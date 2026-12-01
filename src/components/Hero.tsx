import Image from "next/image";
import Link from "next/link";
import { ristorante } from "@/content/ristorante";
import { immagini } from "@/content/immagini";
import { ctaMenu } from "@/lib/navigazione";
import { CtaPrenota } from "./CtaPrenota";

/** Hero accogliente: foto protagonista e pannello crema che la sovrappone. */
export function Hero() {
  return (
    <section id="home" className="bg-sfondo pb-16 md:pb-24">
      <div className="contenitore pt-8 md:pt-12">
        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] border border-linea bg-superficie shadow-[0_18px_50px_rgba(51,41,31,0.12)] md:aspect-[16/8]">
            <Image
              src={immagini.hero.src}
              alt={immagini.hero.alt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 90vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="sovrapposizione-hero absolute inset-0"
            />
            <p className="absolute right-4 bottom-4 rounded-full bg-[var(--sfondo)] px-4 py-2 font-body text-[0.7rem] font-semibold tracking-[0.08em] text-inchiostro">
              {ristorante.monogramma} — {ristorante.eyebrow}
            </p>
          </div>

          <div className="relative z-10 mx-3 -mt-12 rounded-[20px] border border-linea bg-sfondo p-7 shadow-[0_18px_45px_rgba(51,41,31,0.12)] md:absolute md:bottom-10 md:left-10 md:mx-0 md:max-w-xl md:p-10">
            <p className="occhiello">{ristorante.eyebrow}</p>
            <h1 className="mt-4 font-display text-[clamp(2.6rem,5.4vw,4.5rem)] leading-[1.06] tracking-[-0.02em]">
              {ristorante.titoloHero}
            </h1>
            <div
              aria-hidden="true"
              className="mt-6 h-px w-16 bg-[var(--accento)]"
            />
            <p className="mt-5 max-w-lg font-body text-base leading-relaxed text-muted md:text-lg">
              {ristorante.sottotitoloHero}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CtaPrenota classe="px-6" />
              <Link href={ctaMenu.href} className="btn btn-secondario px-6">
                {ctaMenu.etichetta}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
