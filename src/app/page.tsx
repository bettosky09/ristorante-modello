import { Hero } from "@/components/Hero";
import { MenuSezione } from "@/components/MenuSezione";
import { ContattiSezione } from "@/components/ContattiSezione";
import { DoveSiamoSezione } from "@/components/DoveSiamoSezione";
import { ChiSiamoSezione } from "@/components/ChiSiamoSezione";

/**
 * Home = unica pagina del sito. Ogni link punta a una sezione con id,
 * così la navigazione avviene tramite scroll.
 * Ordine: Hero → Menu → Contatti → Dove siamo → Chi siamo → Footer.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <MenuSezione />
      <ContattiSezione />
      <DoveSiamoSezione />
      <ChiSiamoSezione id="chi-siamo" />
    </>
  );
}
