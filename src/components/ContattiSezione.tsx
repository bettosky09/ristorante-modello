import { Clock, Envelope, Phone } from "@phosphor-icons/react/ssr";
import { ristorante } from "@/content/ristorante";
import { CtaPrenota } from "./CtaPrenota";

/** Blocco cobalto pieno: unico momento di colore della pagina. Solo recapiti e orari. */
export function ContattiSezione() {
  return (
    <section id="contatti" className="bg-[var(--accento)] text-white">
      <div className="contenitore py-20 md:py-28">
        <h2 className="font-display text-5xl font-semibold tracking-[-0.05em] md:text-7xl">
          Contatti
        </h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">
          Chiamaci per prenotare, scrivici per qualunque domanda. Risponderemo
          nel più breve tempo possibile.
        </p>

        <div className="mt-12 grid gap-12 border-t border-white/30 pt-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <div className="space-y-8">
              <div>
                <p className="flex items-center gap-2 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-white/90">
                  <Phone size={15} aria-hidden="true" /> Telefono
                </p>
                <a
                  href={ristorante.telefonoHref}
                  className="mt-2 inline-block font-display text-3xl font-semibold tracking-tight underline decoration-white/40 underline-offset-8 hover:decoration-white md:text-4xl"
                >
                  {ristorante.telefono}
                </a>
              </div>
              <div>
                <p className="flex items-center gap-2 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-white/90">
                  <Envelope size={15} aria-hidden="true" /> Email
                </p>
                <a
                  href={`mailto:${ristorante.email}`}
                  className="mt-2 inline-block font-display text-3xl font-semibold tracking-tight underline decoration-white/40 underline-offset-8 hover:decoration-white md:text-4xl"
                >
                  {ristorante.email}
                </a>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <CtaPrenota variante="su-accento" classe="px-6" />
              <a
                href={`mailto:${ristorante.email}`}
                className="font-mono text-xs uppercase tracking-[0.12em] underline decoration-white/40 underline-offset-4 hover:decoration-white"
              >
                Scrivici
              </a>
            </div>
          </div>

          <div>
            <p className="flex items-center gap-2 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-white/90">
              <Clock size={15} aria-hidden="true" /> Orari di apertura
            </p>
            <table className="mt-4 w-full text-sm">
              <caption className="sr-only">Orari di apertura</caption>
              <tbody>
                {ristorante.orari.map((orario) => (
                  <tr key={orario.giorni} className="border-b border-white/30">
                    <th scope="row" className="py-3 text-left font-medium">
                      {orario.giorni}
                    </th>
                    <td className="py-3 text-right text-white/90">
                      {orario.chiuso ? (
                        <span className="font-semibold">Chiuso</span>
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
            <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.1em]">
              {ristorante.notaOrari}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
