import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "PhyPass — Sistema ERP para Oficinas de Motos e Motopeças",
  description:
    "Controle completo de ordens de serviço em Kanban, placa Mercosul, aprovação de orçamento no WhatsApp, leitor de código de barras, PDV e financeiro da sua oficina de motos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${spaceGrotesk.variable} ${jetBrainsMono.variable}`}>
      <body className="antialiased bg-[#F3F3F1] text-slate-900">{children}</body>
    </html>
  );
}
