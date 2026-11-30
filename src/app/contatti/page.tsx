import type { Metadata } from "next";
import { IntestazionePagina } from "@/components/IntestazionePagina";
import { ContattiSezione } from "@/components/ContattiSezione";

export const metadata: Metadata = {
  title: "Contatti e dove siamo",
  description: "Indirizzo, mappa, orari, parcheggio e mezzi pubblici.",
};

export default function ContattiPage() {
  return (
    <>
      <IntestazionePagina
        titolo="Contatti e dove siamo"
        sottotitolo="Tutto quello che serve per arrivare e sentirsi già a casa."
      />
      <ContattiSezione titolo="Vieni a trovarci" />
    </>
  );
}
