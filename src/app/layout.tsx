import type { Metadata } from "next";
import { DM_Sans, Outfit } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ristorante } from "@/content/ristorante";

const display = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const corpo = DM_Sans({
  variable: "--font-body",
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
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-accento focus:px-4 focus:py-3 focus:text-accento-contrasto"
        >
          Salta al contenuto
        </a>
        <Header />
        <main id="contenuto" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
