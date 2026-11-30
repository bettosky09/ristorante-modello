import Link from "next/link";
import { CtaPrenota } from "@/components/CtaPrenota";

export default function NonTrovato() {
  return (
    <section className="contenitore py-24 md:py-32">
      <p className="occhiello">Errore 404</p>
      <h1 className="mt-4 font-display text-4xl md:text-6xl">
        Questa pagina non esiste.
      </h1>
      <p className="mt-4 max-w-xl text-muted">
        La pagina che cerchi non è disponibile. Puoi tornare all’inizio oppure
        scoprire il menu.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primario px-6">
          Torna all’inizio
        </Link>
        <CtaPrenota variante="secondario" classe="px-6 text-inchiostro" />
      </div>
    </section>
  );
}
