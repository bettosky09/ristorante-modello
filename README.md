# Ristorante Modello

**Demo live:** https://ristorante-modello.vercel.app · **Repo:** https://github.com/bettosky09/ristorante-modello

Sito vetrina riutilizzabile per ristoranti. **Contenuti e presentazione sono separati**: per un nuovo cliente si modificano solo i file in `src/content/` e le immagini, senza toccare i componenti.

## Struttura della home

La home è un’unica esperienza di scroll, nell’ordine:

1. Hero a tutto schermo con foto del ristorante e due CTA (`Prenota un tavolo` → telefono, `Vedi il Menu` → `/menu`);
2. Menu;
3. Contatti e dove siamo;
4. Chi siamo;
5. Footer.

Le pagine dedicate sono `/menu`, `/contatti` e `/chi-siamo`. La navigazione dell’header riporta sempre alle sezioni della home.

## Cosa cambiare per un nuovo cliente

| File | Cosa contiene |
|---|---|
| `src/content/ristorante.ts` | Nome, monogramma, claim, telefono, email, indirizzo, mappa, orari, parcheggio, mezzi pubblici, storia, territorio, note demo |
| `src/content/menu.ts` | Categorie, piatti, prezzi, allergeni e opzioni alimentari |
| `src/content/immagini.ts` | URL delle foto e testi alternativi |
| `src/content/tema.css` | Colori (token CSS), quindi logo e identità visiva |

Il marchio temporaneo è un monogramma testuale (`ristorante.monogramma`): sostituirlo con il logo del cliente quando disponibile.

Le CTA usano sempre la stessa etichetta, definita in `src/lib/navigazione.ts`: `Prenota un tavolo` (telefono) e `Vedi il Menu` (pagina menu). Il modulo di contatto non c’è: contatti solo via telefono ed email, come richiesto.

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
