import { ristorante } from "@/content/ristorante";

const voci = [
  ristorante.eyebrow,
  "Pasta fatta in casa",
  "Ingredienti del territorio",
  "Cucina di stagione",
  ristorante.indirizzo.citta,
];

function Riga({ ariaHidden }: { ariaHidden?: boolean }) {
  return (
    <div className="marquee-riga" aria-hidden={ariaHidden || undefined}>
      {voci.map((voce, indice) => (
        <span key={`${voce}-${indice}`} className="marquee-voce">
          <span aria-hidden="true" className="marquee-sep" />
          {voce}
        </span>
      ))}
    </div>
  );
}

/** Marquee scorrevole: striscia discreta sotto la hero. */
export function Marquee() {
  return (
    <div className="marquee" aria-label="Punti di forza del ristorante">
      <div className="marquee-binario">
        <Riga />
        <Riga ariaHidden />
      </div>
    </div>
  );
}
