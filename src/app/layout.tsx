import type { Metadata } from "next";
import { Fraunces, Karla } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollMorbido } from "@/components/ScrollMorbido";
import { EffettiScroll } from "@/components/EffettiScroll";
import { ristorante } from "@/content/ristorante";

// Fraunces: serif morbida per i titoli. Karla: sans humanist per il testo.
const display = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const corpo = Karla({
  variable: "--font-karla",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${ristorante.nome} — ${ristorante.eyebrow}`,
    template: `%s — ${ristorante.nome}`,
  },
  description: ristorante.sottotitoloHero,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="it"
      className={`${display.variable} ${corpo.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-sfondo text-inchiostro">
        <a
          href="#contenuto"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-[var(--accento)] focus:px-4 focus:py-3 focus:text-white"
        >
          Salta al contenuto
        </a>
        <ScrollMorbido />
        <EffettiScroll />
        <Header />
        <main id="contenuto" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
