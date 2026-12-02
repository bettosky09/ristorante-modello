import { Clock, Envelope, Phone } from "@phosphor-icons/react/ssr";
import { ristorante } from "@/content/ristorante";
import { CtaPrenota } from "./CtaPrenota";

/** Recapiti e orari in una fascia espresso: calda, non pubblicitaria. */
export function ContattiSezione() {
  return (
    <section id="contatti" className="bg-[var(--banda-contatti)] text-[var(--testo-su-banda)]">
      <div className="contenitore py-20 md:py-28">
        <p className="occhiello text-[var(--muted-su-banda)]">03 / Contatti</p>
        <h2 className="mt-4 font-display text-5xl leading-tight md:text-6xl">
          Contatti
        </h2>
        <p className="mt-5 max-w-2xl font-body text-lg leading-relaxed text-[var(--muted-su-banda)]">
          Chiamaci per prenotare, scrivici per qualunque domanda. Risponderemo
          nel più breve tempo possibile.
        </p>

        <div className="mt-12 grid gap-12 border-t border-white/20 pt-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <div className="space-y-8">
              <div>
                <p className="flex items-center gap-2 font-body text-xs font-semibold tracking-[0.12em] text-[var(--muted-su-banda)] uppercase">
                  <Phone size={15} aria-hidden="true" /> Telefono
                </p>
                <a
                  href={ristorante.telefonoHref}
                  className="mt-2 inline-block font-display text-3xl tracking-tight underline decoration-white/40 underline-offset-8 hover:decoration-white md:text-4xl"
                >
                  {ristorante.telefono}
                </a>
              </div>
              <div>
                <p className="flex items-center gap-2 font-body text-xs font-semibold tracking-[0.12em] text-[var(--muted-su-banda)] uppercase">
                  <Envelope size={15} aria-hidden="true" /> Email
                </p>
                <a
                  href={`mailto:${ristorante.email}`}
                  className="mt-2 inline-block font-display text-3xl tracking-tight underline decoration-white/40 underline-offset-8 hover:decoration-white md:text-4xl"
                >
                  {ristorante.email}
                </a>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <CtaPrenota variante="su-banda" classe="px-6" />
              <a
                href={`mailto:${ristorante.email}`}
                className="font-body text-sm underline decoration-white/40 underline-offset-4 hover:decoration-white"
              >
                Scrivici
              </a>
            </div>
          </div>

          <div>
            <p className="flex items-center gap-2 font-body text-xs font-semibold tracking-[0.12em] text-[var(--muted-su-banda)] uppercase">
              <Clock size={15} aria-hidden="true" /> Orari di apertura
            </p>
            <table className="mt-4 w-full font-body text-sm">
              <caption className="sr-only">Orari di apertura</caption>
              <tbody>
                {ristorante.orari.map((orario) => (
                  <tr key={orario.giorni} className="border-b border-white/20">
                    <th scope="row" className="py-3 text-left font-medium">
                      {orario.giorni}
                    </th>
                    <td className="py-3 text-right text-[var(--muted-su-banda)]">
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
            <p className="mt-5 font-body text-sm font-semibold tracking-[0.08em] uppercase">
              {ristorante.notaOrari}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
