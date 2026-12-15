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
  metadataBase: new URL("https://phyclop.com.br"),
  title: "PhyPass — Sistema ERP para Oficinas de Motos, Carros e Caminhões",
  description:
    "PhyPass ERP: controle de ordens de serviço em Kanban, tabela FIPE (motos, carros e caminhões), placa Mercosul, aprovação pelo WhatsApp, código de barras, PDV e financeiro.",
  keywords: [
    "PhyPass",
    "PhyPass ERP",
    "Phyclop",
    "sistema para oficina mecânica",
    "sistema para oficina de motos",
    "sistema para auto center",
    "sistema para oficina de caminhões",
    "ordem de serviço Kanban",
    "orçamento whatsapp oficina",
    "controle de estoque autopeças e motopeças",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://phyclop.com.br/",
    siteName: "PhyPass ERP",
    title: "PhyPass — Sistema ERP para Oficinas de Motos, Carros e Caminhões",
    description:
      "Ordens de serviço em Kanban, FIPE integrada (motos, carros e caminhões), orçamento aprovado no WhatsApp, leitor de código de barras, PDV e financeiro completo.",
    images: [
      {
        url: "/screens/painel.png",
        width: 1366,
        height: 820,
        alt: "Painel do sistema PhyPass ERP para oficinas mecânicas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PhyPass — Sistema ERP para Oficinas de Motos, Carros e Caminhões",
    description:
      "Controle sua oficina pela placa: Kanban, FIPE 3 modais, orçamento no WhatsApp, estoque com leitor e financeiro.",
    images: ["/screens/painel.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "PhyPass ERP",
  alternateName: ["PhyPass", "Phyclop PhyPass"],
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: "https://phyclop.com.br",
  description:
    "Sistema de gestão ERP para oficinas de motos, carros, auto centers e caminhões com ordens de serviço em Kanban, orçamento pelo WhatsApp, código de barras, PDV e financeiro.",
  publisher: {
    "@type": "Organization",
    name: "Phyclop",
    url: "https://phyclop.com.br",
    email: "eduardo.mlj@hotmail.com",
    telephone: "+55-11-98239-1515",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${spaceGrotesk.variable} ${jetBrainsMono.variable}`}>
      <body className="antialiased bg-[#F3F3F1] text-slate-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
