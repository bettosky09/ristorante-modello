import {
  ArrowSquareOut,
  Car,
  MapPin,
  Tram,
} from "@phosphor-icons/react/ssr";
import { ristorante } from "@/content/ristorante";
import { CtaPrenota } from "./CtaPrenota";

/** Posizione, mappa e indicazioni: i recapiti stanno in ContattiSezione. */
export function DoveSiamoSezione() {
  return (
    <section id="dove-siamo" className="bg-sfondo py-20 md:py-28">
      <div className="contenitore">
        <h2 className="font-display text-5xl font-semibold tracking-[-0.05em] md:text-7xl">
          Dove siamo
        </h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
          Dal telefono, la mappa apre direttamente il navigatore. Qui trovi
          indirizzo, parcheggio e fermate dei mezzi pubblici.
        </p>

        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div>
            <p className="flex items-center gap-2 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted">
              <MapPin size={15} aria-hidden="true" /> Indirizzo
            </p>
            <p className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">
              {ristorante.indirizzo.via}
              <br />
              {ristorante.indirizzo.citta}
            </p>
            <a
              href={ristorante.mappa.indicazioni}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 border-b-2 border-[var(--accento)] pb-1 text-sm font-semibold text-[var(--accento)]"
            >
              Apri le indicazioni
              <ArrowSquareOut size={15} aria-hidden="true" />
            </a>

            <div className="mt-10 space-y-6 border-t border-linea pt-6 text-sm leading-relaxed">
              <p className="flex gap-3">
                <Car size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>
                  <span className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-[var(--accento)]">
                    Parcheggio
                  </span>
                  <span className="mt-1 block text-muted">
                    {ristorante.parcheggio}
                  </span>
                </span>
              </p>
              <p className="flex gap-3">
                <Tram size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>
                  <span className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-[var(--accento)]">
                    Mezzi pubblici
                  </span>
                  <span className="mt-1 block text-muted">
                    {ristorante.trasporti}
                  </span>
                </span>
              </p>
            </div>

            <div className="mt-10">
              <CtaPrenota classe="w-full sm:w-auto" />
            </div>
          </div>

          <div className="riquadro-mappa relative h-full min-h-[420px]">
            <iframe
              title={ristorante.mappa.titolo}
              src={ristorante.mappa.embed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[420px] w-full"
            />
            <span className="pointer-events-none absolute left-0 top-0 bg-[var(--accento)] px-3 py-2 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-white">
              Mappa
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
