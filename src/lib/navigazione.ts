import { ristorante } from "@/content/ristorante";

/** Etichetta unica per l'intenzione "prenotazione", usata in tutto il sito. */
export const ctaPrenota = {
  etichetta: "Prenota un tavolo",
  href: ristorante.telefonoHref,
} as const;

/** Etichetta unica per l'intenzione "menu", usata in tutto il sito. */
export const ctaMenu = {
  etichetta: "Vedi il Menu",
  href: "/menu",
} as const;

/**
 * La home è un'unica esperienza di scroll: le voci di navigazione portano
 * alle sezioni della home da qualsiasi pagina.
 */
export const navigazione = [
  { etichetta: "Menu", href: "/#menu" },
  { etichetta: "Contatti e dove siamo", href: "/#contatti" },
  { etichetta: "Chi siamo", href: "/#chi-siamo" },
] as const;

export const collegamentiPagina = [
  { etichetta: "Menu completo", href: "/menu" },
  { etichetta: "Contatti e dove siamo", href: "/contatti" },
  { etichetta: "La nostra storia", href: "/chi-siamo" },
] as const;
