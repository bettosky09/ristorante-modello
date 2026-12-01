import Image from "next/image";
import Link from "next/link";
import { ristorante } from "@/content/ristorante";
import { immagini } from "@/content/immagini";
import { ctaMenu } from "@/lib/navigazione";
import { CtaPrenota } from "./CtaPrenota";

/** Hero a tutto schermo: la foto copre la viewport, il pannello crema la sovrappone. */
export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100dvh] items-end overflow-hidden bg-[var(--banda-scura)]"
    >
      <Image
        src={immagini.hero.src}
        alt={immagini.hero.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="sovrapposizione-hero absolute inset-0"
      />
      <p className="absolute top-24 right-5 z-10 rounded-full bg-[var(--sfondo)] px-4 py-2 font-body text-[0.7rem] font-semibold tracking-[0.08em] text-inchiostro md:top-auto md:right-8 md:bottom-8">
        {ristorante.monogramma} — {ristorante.eyebrow}
      </p>

      <div className="contenitore relative z-10 pb-12 pt-28 md:pb-16">
        <div className="max-w-xl rounded-[20px] border border-white/30 bg-sfondo/95 p-7 shadow-[0_18px_45px_rgba(51,41,31,0.18)] backdrop-blur-sm md:p-10">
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
    </section>
  );
}
