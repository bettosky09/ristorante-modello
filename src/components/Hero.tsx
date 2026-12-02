import Image from "next/image";
import Link from "next/link";
import { ristorante } from "@/content/ristorante";
import { immagini } from "@/content/immagini";
import { ctaMenu } from "@/lib/navigazione";
import { CtaPrenota } from "./CtaPrenota";

/** Hero a tutto schermo: foto edge-to-edge, testo direttamente sull'immagine. */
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
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="sovrapposizione-hero absolute inset-0"
      />

      <div className="contenitore relative z-10 pb-14 pt-32 md:pb-20 md:pt-36">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-body text-[0.72rem] font-semibold tracking-[0.18em] text-[var(--sfondo)]/85 uppercase">
            <span
              aria-hidden="true"
              className="mr-3 inline-block h-px w-8 align-middle bg-[var(--sfondo)]/70"
            />
            {ristorante.eyebrow}
          </p>

          <h1 className="mt-5 font-display text-[clamp(2.9rem,7vw,5.8rem)] leading-[0.98] tracking-[-0.03em] text-[var(--sfondo)] [text-shadow:0_2px_24px_rgba(36,28,21,0.35)]">
            {ristorante.titoloHero}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl font-body text-base leading-relaxed text-[var(--sfondo)]/88 md:text-[1.15rem] [text-shadow:0_1px_12px_rgba(36,28,21,0.28)]">
            {ristorante.sottotitoloHero}
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <CtaPrenota classe="px-6" />
            <Link href={ctaMenu.href} className="btn btn-su-banda px-6">
              {ctaMenu.etichetta}
            </Link>
          </div>

          <p className="mt-8 font-body text-[0.7rem] font-semibold tracking-[0.14em] text-[var(--sfondo)]/72 uppercase">
            {ristorante.monogramma} — {ristorante.eyebrow}
          </p>
        </div>
      </div>
    </section>
  );
}
