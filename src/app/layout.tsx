import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SecDigital — Segurança Digital & Forense | IPED",
  description: "Soluções profissionais em forense digital, análise de evidências e segurança da informação. Conheça o IPED — Indexador e Processador de Evidências Digitais.",
  keywords: "forense digital, IPED, segurança digital, análise de evidências, perícia digital, investigação digital",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased bg-slate-950 text-white"
      >
        {children}
      </body>
    </html>
  );
}
