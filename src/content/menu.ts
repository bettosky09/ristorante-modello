/** Menu dimostrativo: da sostituire con quello del cliente. */

export type VoiceMenu = {
  nome: string;
  descrizione: string;
  prezzo: string;
  allergeni: string[];
  opzioni: string[];
};

export type CategoriaMenu = {
  nome: string;
  nota?: string;
  voci: VoiceMenu[];
};

export const menu: CategoriaMenu[] = [
  {
    nome: "Antipasti",
    voci: [
      {
        nome: "Focaccia del giorno",
        descrizione: "Impasto lento, olio nuovo e sale in fiocchi. Arriva calda dal forno.",
        prezzo: "8 €",
        allergeni: ["glutine"],
        opzioni: ["Vegano"],
      },
      {
        nome: "Burrata e pomodori",
        descrizione: "Burrata pugliese, pomodori di stagione e basilico fresco.",
        prezzo: "14 €",
        allergeni: ["latte"],
        opzioni: ["Vegetariano", "Senza glutine"],
      },
      {
        nome: "Carpaccio di zucchine",
        descrizione: "Zucchine crude, menta, parmigiano e olio extravergine.",
        prezzo: "13 €",
        allergeni: ["latte"],
        opzioni: ["Vegetariano", "Senza glutine"],
      },
      {
        nome: "Sardine marinate",
        descrizione: "Sardine, limone, finocchio e pane casereccio tostato.",
        prezzo: "15 €",
        allergeni: ["pesce", "glutine"],
        opzioni: [],
      },
    ],
  },
  {
    nome: "Primi",
    voci: [
      {
        nome: "Tagliatelle al ragù",
        descrizione: "Pasta fatta in casa, ragù di carne cotto lentamente e parmigiano.",
        prezzo: "18 €",
        allergeni: ["glutine", "uova", "latte"],
        opzioni: [],
      },
      {
        nome: "Risotto della settimana",
        descrizione: "Riso Carnaroli, verdure di stagione e mantecatura al formaggio.",
        prezzo: "17 €",
        allergeni: ["latte"],
        opzioni: ["Vegetariano", "Senza glutine"],
      },
      {
        nome: "Spaghetti al pomodoro",
        descrizione: "Pomodoro coltivato vicino casa, aglio dolce e basilico.",
        prezzo: "15 €",
        allergeni: ["glutine"],
        opzioni: ["Vegano"],
      },
      {
        nome: "Pappardelle ai funghi",
        descrizione: "Funghi del bosco, pappardelle fresche e una punta di burro.",
        prezzo: "19 €",
        allergeni: ["glutine", "uova", "latte"],
        opzioni: ["Vegetariano"],
      },
    ],
  },
  {
    nome: "Secondi",
    voci: [
      {
        nome: "Branzino al forno",
        descrizione: "Filetto di branzino, patate novelle ed erbe aromatiche.",
        prezzo: "26 €",
        allergeni: ["pesce"],
        opzioni: ["Senza glutine"],
      },
      {
        nome: "Pollo alla cacciatora",
        descrizione: "Pollo a pezzi, pomodoro, rosmarino e un contorno di verdure.",
        prezzo: "22 €",
        allergeni: [],
        opzioni: ["Senza glutine"],
      },
      {
        nome: "Melanzane alla parmigiana",
        descrizione: "Strati di melanzane, pomodoro, basilico e formaggio grattugiato.",
        prezzo: "19 €",
        allergeni: ["latte", "uova"],
        opzioni: ["Vegetariano", "Senza glutine"],
      },
      {
        nome: "Bistecca di stagione",
        descrizione: "Taglio selezionato, cottura alla brace e contorno a scelta.",
        prezzo: "32 €",
        allergeni: [],
        opzioni: ["Senza glutine"],
      },
    ],
  },
  {
    nome: "Dolci",
    voci: [
      {
        nome: "Tiramisù della casa",
        descrizione: "Mascarpone, caffè e savoiardi fatti in giorno stesso.",
        prezzo: "9 €",
        allergeni: ["glutine", "uova", "latte"],
        opzioni: ["Vegetariano"],
      },
      {
        nome: "Crostata di frutta",
        descrizione: "Frolla friabile e frutta fresca del mercato del giorno.",
        prezzo: "8 €",
        allergeni: ["glutine", "uova"],
        opzioni: ["Vegetariano"],
      },
      {
        nome: "Sorbetto e biscotto",
        descrizione: "Sorbetto al limone con biscotto secco croccante.",
        prezzo: "7 €",
        allergeni: ["glutine"],
        opzioni: ["Vegano"],
      },
    ],
  },
  {
    nome: "Carta dei vini e bevande",
    nota: "La selezione cambia con la stagione. Chiedete al personale il calice del giorno.",
    voci: [
      {
        nome: "Vino rosso della casa",
        descrizione: "Calice selezionato ogni settimana da una cantina del territorio.",
        prezzo: "7 €",
        allergeni: ["solfiti"],
        opzioni: [],
      },
      {
        nome: "Vino bianco della casa",
        descrizione: "Bianco fresco, servito alla temperatura giusta dal personale.",
        prezzo: "7 €",
        allergeni: ["solfiti"],
        opzioni: [],
      },
      {
        nome: "Birra artigianale",
        descrizione: "Etichetta locale in bottiglia, a rotazione mensile.",
        prezzo: "6 €",
        allergeni: ["glutine"],
        opzioni: [],
      },
      {
        nome: "Acqua e bibite",
        descrizione: "Acqua naturale, frizzante e succhi spremuti al momento.",
        prezzo: "3 €",
        allergeni: [],
        opzioni: ["Vegano", "Senza glutine"],
      },
    ],
  },
  {
    nome: "Menu degustazione e pranzo",
    nota: "Da confermare al momento della prenotazione.",
    voci: [
      {
        nome: "Menu degustazione — 7 portate",
        descrizione: "Un percorso che segue la stagione, con abbinamento vini facoltativo.",
        prezzo: "65 €",
        allergeni: ["glutine", "latte", "uova", "pesce", "solfiti"],
        opzioni: ["Vegetariano su richiesta"],
      },
      {
        nome: "Menu pranzo — 3 portate",
        descrizione: "Primo, secondo e dolce, con acqua e caffè inclusi.",
        prezzo: "29 €",
        allergeni: ["glutine", "latte"],
        opzioni: ["Vegetariano su richiesta"],
      },
    ],
  },
];

export const legendaOpzioni = ["Vegetariano", "Vegano", "Senza glutine"];
