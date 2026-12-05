import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { MenuSezione } from "@/components/MenuSezione";
import { ContattiSezione } from "@/components/ContattiSezione";
import { DoveSiamoSezione } from "@/components/DoveSiamoSezione";
import { ChiSiamoSezione } from "@/components/ChiSiamoSezione";

/**
 * Home = unica pagina del sito. Ogni link punta a una sezione con id,
 * così la navigazione avviene tramite scroll.
 * Ordine: Hero → Chi siamo → Menu → Contatti → Dove siamo → Footer.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <ChiSiamoSezione id="chi-siamo" />
      <MenuSezione />
      <ContattiSezione />
      <DoveSiamoSezione />
    </>
  );
}
