import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VERB SITES — Sua ideia transformada em tecnologia",
  description: "Sites, sistemas e produtos digitais desenvolvidos para empresas que querem crescer.",
  openGraph: {
    title: "VERB SITES",
    description: "Soluções digitais para o seu negócio.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}