/**
 * DATI DEMO — da sostituire per ogni cliente.
 * Tutto ciò che cambia da ristorante a ristorante vive in src/content/.
 * I componenti non contengono testi specifici del locale.
 */

export type Orario = {
  giorni: string;
  pranzo?: string;
  cena?: string;
  chiuso?: boolean;
};

export const ristorante = {
  nome: "Ristorante Modello",
  monogramma: "RM",
  eyebrow: "Cucina di stagione",
  titoloHero: "Benvenuti a tavola.",
  sottotitoloHero:
    "Ingredienti del territorio, pasta fatta in casa e un’accoglienza che mette a proprio agio.",

  telefono: "+39 000 000 0000",
  telefonoHref: "tel:+3900000000000",
  email: "ciao@ristorante.example",

  indirizzo: {
    via: "Via Esempio 12",
    citta: "20121 Milano",
    completo: "Via Esempio 12, 20121 Milano",
  },

  mappa: {
    embed:
      "https://www.google.com/maps?q=Via+Esempio+12,+20121+Milano&output=embed",
    indicazioni:
      "https://www.google.com/maps/dir/?api=1&destination=Via+Esempio+12,+20121+Milano",
    titolo: "Mappa: Ristorante Modello, Via Esempio 12, Milano",
  },

  parcheggio:
    "Parcheggio coperto in Via Verdi 4, a 3 minuti a piedi. In alternativa, stalli gratuiti su Via Esempio dopo le 20:00.",
  trasporti:
    "Fermata tram 1 e 9 “Duomo” a 200 m; metropolitana M1, uscita Centro, a 350 m.",

  orari: [
    { giorni: "Martedì – Venerdì", pranzo: "12:00 – 14:30", cena: "19:00 – 22:30" },
    { giorni: "Sabato", pranzo: "12:00 – 15:00", cena: "19:00 – 23:00" },
    { giorni: "Domenica", pranzo: "12:00 – 15:00", cena: "Solo pranzo" },
    { giorni: "Lunedì", chiuso: true },
  ] satisfies Orario[],

  notaOrari: "Lunedì chiuso. La domenica serve solo pranzo.",

  storia: {
    titolo: "Una cucina che nasce dal territorio.",
    paragrafi: [
      "Ristorante Modello è un progetto di famiglia nato da un’idea semplice: far sedere le persone a tavola e farle sentire a casa. In cucina c’è chi ha imparato il mestiere tra le pentole di casa e chi lo ha perfezionato nei ristoranti del territorio.",
      "La nostra cucina segue le stagioni. Ogni mattina scegliamo verdure dai produttori vicini, lavoriamo la pasta a mano e lasciamo che siano gli ingredienti a decidere il piatto. Niente ricette troppo elaborate: solo attenzione, tempo e materia prima buona.",
      "Il risultato è un menu che cambia spesso e un servizio che non corre. Ci piace l’idea che un pranzo possa diventare una conversazione lunga, e che una cena possa finire con il desiderio di tornare.",
    ],
    firma: "La famiglia [da compilare]",
  },

  territorio: [
    {
      titolo: "Km zero, davvero",
      testo:
        "Verdure e frutta arrivano da aziende agricole entro trenta chilometri. Il fornitore cambia con la stagione, non per scelta di marketing.",
    },
    {
      titolo: "Pasta fatta in casa",
      testo:
        "Impastiamo ogni giorno. Formati, farine e tempi di riposo sono annotati in cucina e si adattano al menu della settimana.",
    },
    {
      titolo: "Fornitori conosciuti",
      testo:
        "Pesce, formaggi e salumi arrivano da piccole realtà che conosciamo di persona. Quando un prodotto finisce, cambiamo piatto.",
    },
  ],

  notaDemoMenu:
    "Piatti, prezzi, allergeni e opzioni alimentari sono contenuti dimostrativi: saranno sostituiti con il menu reale del ristorante.",
  notaDemoStoria:
    "Storia, persona chef e filosofia sono contenuti dimostrativi: saranno sostituiti con la vera storia del ristorante.",
  notaDemoGenerale:
    "Sito dimostrativo: nome, indirizzo, recapiti, orari e prezzi sono esempi da sostituire.",
} as const;
