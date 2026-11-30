import Image from "next/image";
import Link from "next/link";
import { CaretDown } from "@phosphor-icons/react/ssr";
import { ristorante } from "@/content/ristorante";
import { immagini } from "@/content/immagini";
import { ctaMenu } from "@/lib/navigazione";
import { CtaPrenota } from "./CtaPrenota";

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate min-h-[100dvh] overflow-hidden bg-banda"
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
        className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-black/20"
      />

      <div className="contenitore relative z-10 flex min-h-[100dvh] flex-col justify-center pb-24 pt-24">
        <div className="max-w-2xl text-su-banda">
          <p className="occhiello">{ristorante.eyebrow}</p>
          <h1 className="mt-5 font-display text-5xl leading-[1.06] tracking-tight md:text-7xl">
            {ristorante.titoloHero}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed opacity-90 md:text-lg">
            {ristorante.sottotitoloHero}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <CtaPrenota classe="px-6" />
            <Link
              href={ctaMenu.href}
              className="btn btn-secondario btn-su-banda px-6"
            >
              {ctaMenu.etichetta}
            </Link>
          </div>
        </div>
      </div>

      <a
        href="#menu"
        aria-label="Scorri al menu"
        className="absolute bottom-6 left-1/2 z-10 grid size-11 -translate-x-1/2 place-items-center rounded-full border border-white/50 text-white transition-colors hover:bg-white/15"
      >
        <CaretDown size={22} aria-hidden="true" />
      </a>
    </section>
  );
}
