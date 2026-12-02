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
        <p className="occhiello">04 / Dove siamo</p>
        <h2 className="mt-4 font-display text-5xl leading-tight md:text-6xl">
          Dove siamo
        </h2>
        <p className="mt-5 max-w-2xl font-body text-lg leading-relaxed text-muted">
          Dal telefono, la mappa apre direttamente il navigatore. Qui trovi
          indirizzo, parcheggio e fermate dei mezzi pubblici.
        </p>

        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div>
            <p className="flex items-center gap-2 font-body text-xs font-semibold tracking-[0.12em] text-[var(--accento)] uppercase">
              <MapPin size={15} aria-hidden="true" /> Indirizzo
            </p>
            <p className="mt-3 font-display text-3xl leading-tight md:text-4xl">
              {ristorante.indirizzo.via}
              <br />
              {ristorante.indirizzo.citta}
            </p>
            <a
              href={ristorante.mappa.indicazioni}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 border-b-2 border-[var(--accento)] pb-1 font-body text-sm font-semibold text-[var(--accento)]"
            >
              Apri le indicazioni
              <ArrowSquareOut size={15} aria-hidden="true" />
            </a>

            <div className="mt-10 space-y-6 border-t border-linea pt-6 font-body text-sm leading-relaxed">
              <p className="flex gap-3">
                <Car size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>
                  <span className="font-semibold text-[var(--accento)]">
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
                  <span className="font-semibold text-[var(--accento)]">
                    Mezzi pubblici
                  </span>
                  <span className="mt-1 block text-muted">
                    {ristorante.trasporti}
                  </span>
                </span>
              </p>
            </div>

            <div className="mt-10">
              <CtaPrenota classe="px-6" />
            </div>
          </div>

          <div className="riquadro-mappa relative h-full min-h-[420px]">
            <iframe
              title={ristorante.mappa.titolo}
              src={ristorante.mappa.embed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[420px] w-full rounded-[20px]"
            />
            <span className="pointer-events-none absolute top-4 left-4 rounded-full bg-[var(--sfondo)] px-4 py-2 font-body text-xs font-semibold text-inchiostro shadow-sm">
              Mappa
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
