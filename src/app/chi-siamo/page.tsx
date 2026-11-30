import type { Metadata } from "next";
import { IntestazionePagina } from "@/components/IntestazionePagina";
import { ChiSiamoSezione } from "@/components/ChiSiamoSezione";

export const metadata: Metadata = {
  title: "Chi siamo",
  description: "La nostra storia, la filosofia in cucina e il legame con il territorio.",
};

export default function ChiSiamoPage() {
  return (
    <>
      <IntestazionePagina
        titolo="Chi siamo"
        sottotitolo="Le persone dietro il progetto e la scelta quotidiana delle materie prime."
      />
      <ChiSiamoSezione />
    </>
  );
}
