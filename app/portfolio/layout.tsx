import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfólio de Trabalhos Elétricos em Cabo Verde",
  description:
    "Galeria de trabalhos realizados pela Electro Fortes: instalações residenciais e comerciais, quadros elétricos, iluminação LED, painéis solares, videovigilância e eventos em Cabo Verde.",
  alternates: { canonical: "https://eletrofortes.cv/portfolio" },
  openGraph: {
    title: "Portfólio | Electro Fortes — Trabalhos Elétricos em Cabo Verde",
    description:
      "Veja os projetos concluídos pela Electro Fortes: instalações, solar, CCTV, iluminação e muito mais.",
    url: "https://eletrofortes.cv/portfolio",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfólio | Electro Fortes",
    description: "Projetos elétricos concluídos em todo o arquipélago de Cabo Verde.",
    images: ["/og-image.png"],
  },
};

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
