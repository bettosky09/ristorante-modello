# Ristorante Modello

**Demo live:** https://ristorante-modello.vercel.app · **Repo:** https://github.com/bettosky09/ristorante-modello

Sito vetrina riutilizzabile per ristoranti. **Contenuti e presentazione sono separati**: per un nuovo cliente si modificano solo i file in `src/content/` e le immagini, senza toccare i componenti.

## Struttura della home

La home è l’unica pagina del sito: ogni link punta a una sezione con id e fa scorrere la pagina, senza aprire pagine dedicate. Ordine:

1. Hero a tutto schermo con foto del ristorante e due CTA (`Prenota un tavolo` → telefono, `Vedi il Menu` → `/#menu`);
2. Menu (`#menu`);
3. Contatti (`#contatti`): telefono, email e orari;
4. Dove siamo (`#dove-siamo`): indirizzo, mappa, parcheggio e mezzi pubblici;
5. Chi siamo (`#chi-siamo`);
6. Footer.

Non esistono pagine `/menu`, `/contatti` o `/chi-siamo`: header e footer usano solo gli anchor della home.

## Design

Direzione **Brutalism editoriale** generata con `ui-ux-pro-max` (variance 8, motion 2, density 3) e ricalibrata con `design-taste-frontend`: palette **mattone + oliva** — accento unico `#DC2626`, secondo colore oliva profondo `#3F6212`, fondo carta `#FBFBF7` e inchiostro vinaccia `#3F1414`. Niente oro/brass: la skill lo sconsiglia come scelta predefinita e l'utente non lo gradiva. L'oliva non è solo un colore per etichette: compare nei divisori, nella banda scura (overlay hero e footer) e nello sfondo della sezione Contatti, mentre il rosso resta l'unico accento su CTA e ombre. Titoli in **Playfair Display SC** (small-caps da menu) e testo in **Karla**. Bordi netti, ombre piene sui pulsanti primari, focus molto visibile. **Tema chiaro fisso**: non c'è variante dark e il sito resta chiaro anche se il visitatore ha il sistema in modalità scura. Tutti i contrasti testo/sfondo sono ≥ 4,5:1 (oliva 6,8:1).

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
