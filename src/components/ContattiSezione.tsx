import { Clock, Envelope, Phone } from "@phosphor-icons/react/ssr";
import { ristorante } from "@/content/ristorante";
import { CtaPrenota } from "./CtaPrenota";

/** Soli recapiti e orari: la posizione geografica sta in DoveSiamoSezione. */
export function ContattiSezione() {
  return (
    <section id="contatti" className="bg-[var(--sfondo-oliva)] py-20 md:py-28">
      <div className="contenitore">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)]">
          <div>
            <h2 className="font-display text-4xl leading-tight tracking-tight md:text-5xl">
              Contatti
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
              Chiamaci per prenotare, scrivici per qualunque domanda.
              Risponderemo nel più breve tempo possibile.
            </p>

            <div className="mt-10 grid gap-4 text-base">
              <p className="flex items-start gap-3">
                <Phone size={20} className="mt-0.5 shrink-0 text-accento-testo" aria-hidden="true" />
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-widest text-muted">
                    Telefono
                  </span>
                  <a
                    href={ristorante.telefonoHref}
                    className="font-display text-xl underline underline-offset-4"
                  >
                    {ristorante.telefono}
                  </a>
                </span>
              </p>
              <p className="flex items-start gap-3">
                <Envelope size={20} className="mt-0.5 shrink-0 text-accento-testo" aria-hidden="true" />
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-widest text-muted">
                    Email
                  </span>
                  <a
                    href={`mailto:${ristorante.email}`}
                    className="font-display text-xl underline underline-offset-4"
                  >
                    {ristorante.email}
                  </a>
                </span>
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <CtaPrenota classe="px-6" />
              <a
                href={`mailto:${ristorante.email}`}
                className="btn btn-secondario px-6 text-inchiostro"
              >
                <Envelope size={18} aria-hidden="true" />
                Scrivici
              </a>
            </div>
          </div>

          <div className="border-t border-linea pt-6 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted">
              <Clock size={16} aria-hidden="true" /> Orari
            </p>
            <table className="mt-3 w-full text-sm">
              <caption className="sr-only">Orari di apertura</caption>
              <tbody>
                {ristorante.orari.map((orario) => (
                  <tr key={orario.giorni} className="border-b border-linea/70">
                    <th scope="row" className="py-2 text-left font-medium">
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
            <p className="mt-4 text-sm font-medium text-accento-testo">
              {ristorante.notaOrari}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
