import { Hero } from "@/components/Hero";
import { MenuSezione } from "@/components/MenuSezione";
import { ContattiSezione } from "@/components/ContattiSezione";
import { ChiSiamoSezione } from "@/components/ChiSiamoSezione";

/**
 * Home = un'unica esperienza di scroll.
 * Ordine: Hero → Menu → Contatti e dove siamo → Chi siamo → Footer (nel layout).
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <MenuSezione id="menu" />
      <ContattiSezione id="contatti" />
      <ChiSiamoSezione id="chi-siamo" />
    </>
  );
}
