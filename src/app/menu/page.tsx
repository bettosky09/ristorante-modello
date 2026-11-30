import type { Metadata } from "next";
import { IntestazionePagina } from "@/components/IntestazionePagina";
import { MenuSezione } from "@/components/MenuSezione";

export const metadata: Metadata = {
  title: "Menu",
  description: "Antipasti, primi, secondi, dolci, vini e menu degustazione.",
};

export default function MenuPage() {
  return (
    <>
      <IntestazionePagina
        titolo="Il menu"
        sottotitolo="La carta completa del ristorante, con prezzi, allergeni e opzioni alimentari."
      />
      <MenuSezione titolo="La nostra carta" mostraLinkMenu={false} />
    </>
  );
}
