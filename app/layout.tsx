import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Eletro Fortes — Soluções Elétricas Profissionais em Cabo Verde",
  description:
    "Instalação, manutenção e reparação elétrica residencial e comercial em Cabo Verde. Equipa certificada, serviço rápido e de confiança.",
  keywords: [
    "electricista Cabo Verde",
    "instalação elétrica",
    "manutenção elétrica",
    "reparação elétrica",
    "Eletro Fortes",
    "Praia Santiago",
  ],
  openGraph: {
    title: "Eletro Fortes — Soluções Elétricas Profissionais",
    description:
      "Instalação, manutenção e reparação elétrica em Cabo Verde. Peça um orçamento hoje.",
    type: "website",
    locale: "pt_PT",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt">
      <body className="antialiased">
        <Header />
        <main className="pt-16">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
