import { ristorante } from "@/content/ristorante";

/** Etichetta unica per l'intenzione "prenotazione", usata in tutto il sito. */
export const ctaPrenota = {
  etichetta: "Prenota un tavolo",
  href: ristorante.telefonoHref,
} as const;

/** Etichetta unica per l'intenzione "menu": scroll alla sezione nella home. */
export const ctaMenu = {
  etichetta: "Vedi il Menu",
  href: "/#menu",
} as const;

/**
 * La home è l'unica pagina: ogni voce di navigazione porta alla sua sezione
 * tramite scroll, senza aprire pagine dedicate.
 */
export const navigazione = [
  { etichetta: "Menu", href: "/#menu" },
  { etichetta: "Contatti", href: "/#contatti" },
  { etichetta: "Dove siamo", href: "/#dove-siamo" },
  { etichetta: "Chi siamo", href: "/#chi-siamo" },
] as const;
