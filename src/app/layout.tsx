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
  title: "PhyPass — Sistema ERP para Oficinas de Motos e Motopeças",
  description:
    "PhyPass ERP: controle de ordens de serviço em Kanban, placa Mercosul, aprovação de orçamento pelo WhatsApp, leitor de código de barras, PDV e financeiro para oficinas de motos.",
  keywords: [
    "PhyPass",
    "PhyPass ERP",
    "Phyclop",
    "sistema para oficina de motos",
    "programa para oficina mecânica de motos",
    "ordem de serviço moto",
    "orçamento whatsapp oficina",
    "controle de estoque motopeças",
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
    title: "PhyPass — Sistema ERP para Oficinas de Motos e Motopeças",
    description:
      "Ordens de serviço em Kanban, placa Mercosul, orçamento aprovado no WhatsApp, leitor de código de barras, PDV e financeiro completo.",
    images: [
      {
        url: "/screens/painel.png",
        width: 1366,
        height: 820,
        alt: "Painel do sistema PhyPass ERP para oficinas de motos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PhyPass — Sistema ERP para Oficinas de Motos",
    description:
      "Controle sua oficina de motos pela placa: Kanban, orçamento no WhatsApp, estoque com leitor e financeiro.",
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
    "Sistema de gestão ERP para oficinas de motos e motopeças com ordens de serviço em Kanban, orçamento pelo WhatsApp, código de barras, PDV e financeiro.",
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
