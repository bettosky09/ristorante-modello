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
        <h2 className="font-display text-4xl leading-tight tracking-tight md:text-5xl">
          Dove siamo
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
          Dal telefono, la mappa apre direttamente il navigatore. Qui trovi
          indirizzo, parcheggio e fermate dei mezzi pubblici.
        </p>

        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <div className="border-t border-linea pt-6">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted">
                <MapPin size={16} aria-hidden="true" /> Indirizzo
              </p>
              <p className="mt-2 font-display text-2xl">
                {ristorante.indirizzo.via}
                <br />
                {ristorante.indirizzo.citta}
              </p>
              <a
                href={ristorante.mappa.indicazioni}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accento-testo underline underline-offset-4"
              >
                Apri le indicazioni
                <ArrowSquareOut size={15} aria-hidden="true" />
              </a>
            </div>

            <div className="mt-8 grid gap-4 border-t border-linea pt-6 text-sm leading-relaxed">
              <p className="flex gap-2">
                <Car size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>
                  <strong className="font-semibold">Parcheggio.</strong>{" "}
                  {ristorante.parcheggio}
                </span>
              </p>
              <p className="flex gap-2">
                <Tram size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>
                  <strong className="font-semibold">Mezzi pubblici.</strong>{" "}
                  {ristorante.trasporti}
                </span>
              </p>
            </div>

            <div className="mt-8 border-t border-linea pt-6">
              <CtaPrenota classe="px-6" />
            </div>
          </div>

          <div className="riquadro-mappa h-full min-h-[420px]">
            <iframe
              title={ristorante.mappa.titolo}
              src={ristorante.mappa.embed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[420px] w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
