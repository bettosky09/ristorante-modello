type Props = {
  titolo: string;
  sottotitolo: string;
};

/** Intestazione delle pagine dedicate. La home usa invece la hero a tutto schermo. */
export function IntestazionePagina({ titolo, sottotitolo }: Props) {
  return (
    <section className="border-b border-linea bg-superficie">
      <div className="contenitore py-16 md:py-24">
        <h1 className="max-w-4xl font-display text-4xl leading-[1.1] tracking-tight md:text-6xl">
          {titolo}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
          {sottotitolo}
        </p>
      </div>
    </section>
  );
}
