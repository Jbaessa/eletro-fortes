import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contacto — Peça Orçamento Grátis",
  description:
    "Entre em contacto com a Electro Fortes. Peça um orçamento gratuito para instalação elétrica, manutenção, painéis solares, CCTV ou iluminação para eventos em Cabo Verde.",
  alternates: { canonical: "https://eletrofortes.cv/contacto" },
  openGraph: {
    title: "Contacto | Electro Fortes — Orçamento Grátis em Cabo Verde",
    description:
      "Solicite um orçamento gratuito. Respondemos em menos de 24 horas.",
    url: "https://eletrofortes.cv/contacto",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contacto | Electro Fortes",
    description: "Peça orçamento grátis. Electricistas em Cabo Verde.",
    images: ["/og-image.png"],
  },
};

export default function ContactoLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
