/**
 * Fotografie gratuite e ad alta risoluzione da Unsplash, hotlinkate.
 * Per ogni cliente: sostituire gli URL con le foto del locale
 * (o con nuovi URL) e aggiornare i testi alt.
 */

const base = "https://images.unsplash.com";

export const immagini = {
  hero: {
    src: `${base}/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2400&q=85`,
    alt: "Sala da pranzo di un ristorante con tavoli apparecchiati e luce naturale",
  },
  piatto: {
    src: `${base}/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1400&q=85`,
    alt: "Piatto di cucina contemporanea servito in un ristorante",
  },
  cucina: {
    src: `${base}/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1400&q=85`,
    alt: "Cuoco al lavoro in cucina durante il servizio",
  },
  sala: {
    src: `${base}/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1400&q=85`,
    alt: "Sala del ristorante apparecchiata per una cena",
  },
  tavolo: {
    src: `${base}/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=85`,
    alt: "Tavolo apparecchiato pronto per gli ospiti",
  },
  categorie: {
    Antipasti: {
      src: `${base}/photo-1541529086526-db283c563270?auto=format&fit=crop&w=1200&q=85`,
      alt: "Antipasti misti serviti su un tagliere in legno",
    },
    Primi: {
      src: `${base}/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1200&q=85`,
      alt: "Piatto di pasta fresca con condimento",
    },
    Secondi: {
      src: `${base}/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=85`,
      alt: "Secondo piatto di carne servito con contorno",
    },
    Dolci: {
      src: `${base}/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1200&q=85`,
      alt: "Dolce al cucchiaio servito al tavolo",
    },
    "Carta dei vini e bevande": {
      src: `${base}/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=85`,
      alt: "Calici di vino su un tavolo di ristorante",
    },
    "Menu degustazione e pranzo": {
      src: `${base}/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=85`,
      alt: "Tavolo apparecchiato per un menu degustazione",
    },
  },
} as const;

/** Crediti: fotografie Unsplash, uso gratuito secondo la licenza Unsplash. */
export const creditiFoto =
  "Fotografie: Unsplash (autori vari). Da sostituire con scatti del ristorante.";
