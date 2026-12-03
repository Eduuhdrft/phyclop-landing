import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Phyclop CarPass — Sistema de Gestao para Oficinas Mecanicas",
  description:
    "Organize ordens de servico, fotos de veiculos, aprovacao de orcamento pelo WhatsApp, estoque de pecas e financeiro da sua oficina mecanica.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased bg-white text-slate-900">{children}</body>
    </html>
  );
}
