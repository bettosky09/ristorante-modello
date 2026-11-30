import { Phone } from "@phosphor-icons/react/ssr";
import { ctaPrenota } from "@/lib/navigazione";

type Variante = "primario" | "secondario" | "su-banda";

const classiVariante: Record<Variante, string> = {
  primario: "btn-primario",
  secondario: "btn-secondario",
  "su-banda": "btn-secondario btn-su-banda",
};

type Props = {
  variante?: Variante;
  classe?: string;
};

/** CTA di prenotazione: sempre lo stesso testo e sempre il telefono. */
export function CtaPrenota({ variante = "primario", classe = "" }: Props) {
  return (
    <a
      href={ctaPrenota.href}
      className={`btn ${classiVariante[variante]} ${classe}`}
    >
      <Phone size={18} weight="bold" aria-hidden="true" />
      {ctaPrenota.etichetta}
    </a>
  );
}
