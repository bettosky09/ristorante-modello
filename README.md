# Ristorante Modello

**Demo live:** https://ristorante-modello.vercel.app · **Repo:** https://github.com/bettosky09/ristorante-modello

Sito vetrina riutilizzabile per ristoranti. **Contenuti e presentazione sono separati**: per un nuovo cliente si modificano solo i file in `src/content/` e le immagini, senza toccare i componenti.

## Struttura della home

La home è l’unica pagina del sito: ogni link punta a una sezione con id e fa scorrere la pagina, senza aprire pagine dedicate. Ordine:

1. Hero a tutto schermo con foto del ristorante e due CTA (`Prenota un tavolo` → telefono, `Vedi il Menu` → `/#menu`);
2. Chi siamo (`#chi-siamo`);
3. Menu (`#menu`);
4. Contatti (`#contatti`): telefono, email e orari;
5. Dove siamo (`#dove-siamo`): indirizzo, mappa, parcheggio e mezzi pubblici;
6. Footer.

Non esistono pagine `/menu`, `/contatti` o `/chi-siamo`: header e footer usano solo gli anchor della home.

## Design

Direzione **trattoria calorosa**, richiesta dall'utente il 2026-12-01 («meno stile startup moderna, più accogliente come deve essere un ristorante»), generata con `ui-ux-pro-max` (dials variance 3 / motion 2 / density 3). Carta calda `#F8F4EC`, inchiostro espresso `#33291F`, accento wine `#8E3B46`, linee sabbia `#E3D8C8`; la fascia Contatti e il footer sono espresso. Titoli in **Fraunces** (serif morbida), testo in **Karla** (sans humanist): niente font mono. Hero con foto a tutto schermo (`100dvh`, edge-to-edge), testo chiaro direttamente sull'immagine con overlay graduale per la leggibilità (senza riquadro), menu in pannelli bianchi arrotondati, etichette a pillola, ombre leggere e hover gentle. Le fotografie si ingrandiscono appena al passaggio del cursore (classe `.foto-zoom`: `scale(1.04)`, 700 ms, disattivata con `prefers-reduced-motion`). **Tema chiaro fisso**: non c'è variante dark e il sito resta chiaro anche se il visitatore ha il sistema in modalità scura. Tutti i contrasti testo/sfondo sono ≥ 4,5:1 (wine/carta 6,68:1, bianco/wine 7,33:1, carta/espresso 12,95:1).

I colori stanno nei token di `src/content/tema.css`; i font si configurano in `src/app/layout.tsx` tramite `next/font/google`. Per un nuovo cliente si possono cambiare entrambi senza riscrivere i componenti.

## Cosa cambiare per un nuovo cliente

| File | Cosa contiene |
|---|---|
| `src/content/ristorante.ts` | Nome, monogramma, claim, telefono, email, indirizzo, mappa, orari, parcheggio, mezzi pubblici, storia, territorio, note demo |
| `src/content/menu.ts` | Categorie, piatti, prezzi, allergeni e opzioni alimentari |
| `src/content/immagini.ts` | URL delle foto e testi alternativi |
| `src/content/tema.css` | Colori (token CSS, tema chiaro), quindi identità visiva |
| `src/app/layout.tsx` | Font del sito (`next/font/google`) e metadati di base |

Il marchio temporaneo è un monogramma testuale (`ristorante.monogramma`): sostituirlo con il logo del cliente quando disponibile.

Le CTA usano sempre la stessa etichetta, definita in `src/lib/navigazione.ts`: `Prenota un tavolo` (telefono) e `Vedi il Menu` (scroll alla sezione menu). Il modulo di contatto non c’è: contatti solo via telefono ed email, come richiesto.

## Comandi

```bash
npm install
npm run dev      # sviluppo
npm run build    # build di produzione
npm run lint     # controllo codice
npm run start    # serve la build di produzione
```

## Note

- Stack: Next.js 16 (App Router), React 19, TypeScript, Tailwind 4, Phosphor Icons (entry `ssr` nei componenti server).
- Nomi, recapiti, indirizzi, orari, prezzi e storia sono **contenuti dimostrativi** e dichiarati come tali nel sito.
- Fotografie: Unsplash, hotlinkate e sostituibili. Aggiornare `src/content/immagini.ts` con le foto reali del cliente.
- Mappa: iframe pubblico di Google Maps, senza API key. Il pulsante “Apri le indicazioni” apre il navigatore su smartphone.
- SEO tecnica non ancora trattata: sono presenti solo titoli e descrizioni di base.
