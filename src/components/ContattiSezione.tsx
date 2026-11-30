import {
  ArrowSquareOut,
  Car,
  Clock,
  Envelope,
  MapPin,
  Phone,
  Tram,
} from "@phosphor-icons/react/ssr";
import { ristorante } from "@/content/ristorante";
import { CtaPrenota } from "./CtaPrenota";

type Props = {
  id?: string;
  titolo?: string;
};

export function ContattiSezione({
  id,
  titolo = "Contatti e dove siamo",
}: Props) {
  return (
    <section id={id} className="bg-superficie py-20 md:py-28">
      <div className="contenitore">
        <h2 className="max-w-3xl font-display text-4xl leading-tight tracking-tight md:text-5xl">
          {titolo}
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
          Indirizzo, orari e indicazioni in un colpo d’occhio. Dal telefono,
          la mappa apre direttamente il navigatore.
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

            <div className="mt-8 border-t border-linea pt-6">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted">
                <Clock size={16} aria-hidden="true" /> Orari
              </p>
              <table className="mt-3 w-full text-sm">
                <caption className="sr-only">Orari di apertura</caption>
                <tbody>
                  {ristorante.orari.map((orario) => (
                    <tr key={orario.giorni} className="border-b border-linea/70">
                      <th
                        scope="row"
                        className="py-2 text-left font-medium"
                      >
                        {orario.giorni}
                      </th>
                      <td className="py-2 text-right text-muted">
                        {orario.chiuso ? (
                          <span className="font-semibold text-accento-testo">
                            Chiuso
                          </span>
                        ) : (
                          <>
                            {orario.pranzo}
                            {orario.cena ? ` · ${orario.cena}` : ""}
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-3 text-xs font-medium text-accento-testo">
                {ristorante.notaOrari}
              </p>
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

            <div className="mt-8 flex flex-col gap-3 border-t border-linea pt-6 sm:flex-row">
              <CtaPrenota classe="px-5" />
              <a
                href={`mailto:${ristorante.email}`}
                className="btn btn-secondario px-5 text-inchiostro"
              >
                <Envelope size={18} aria-hidden="true" />
                Scrivici
              </a>
            </div>
            <p className="mt-3 flex items-center gap-2 text-sm text-muted">
              <Phone size={15} aria-hidden="true" />
              <a
                href={ristorante.telefonoHref}
                className="underline underline-offset-4"
              >
                {ristorante.telefono}
              </a>
            </p>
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
