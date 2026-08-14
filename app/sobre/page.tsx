import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, Users, MapPin, Award, ArrowRight, Zap } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre Nós — Empresa de Electricistas em Cabo Verde",
  description:
    "Conheça a Electro Fortes, Lda. Mais de 10 anos de experiência em instalações elétricas certificadas em todo o arquipélago de Cabo Verde.",
  alternates: { canonical: "https://eletrofortes.cv/sobre" },
  openGraph: {
    title: "Sobre a Electro Fortes — Electricistas Certificados em Cabo Verde",
    description:
      "10+ anos de experiência, equipa certificada e presença em todas as ilhas de Cabo Verde.",
    url: "https://eletrofortes.cv/sobre",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sobre a Electro Fortes | Electricistas em Cabo Verde",
    description: "10+ anos a servir residências e empresas em todo o arquipélago.",
    images: ["/og-image.png"],
  },
};

const VALUES = [
  {
    title: "Qualidade",
    desc: "Usamos apenas materiais de qualidade certificada e aplicamos as melhores práticas em todos os trabalhos.",
  },
  {
    title: "Segurança",
    desc: "A segurança das instalações e das pessoas é a nossa prioridade máxima. Cumprimos todas as normas em vigor.",
  },
  {
    title: "Pontualidade",
    desc: "Respeitamos os prazos acordados e mantemos o cliente informado em cada etapa do trabalho.",
  },
  {
    title: "Transparência",
    desc: "Orçamentos claros, sem custos ocultos. O cliente sabe sempre o que está a pagar e porquê.",
  },
];

const ISLANDS = [
  "Santiago", "São Vicente", "Sal", "Boa Vista",
  "Santo Antão", "Fogo", "Brava", "Maio", "São Nicolau",
];

export default function SobrePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-orange font-semibold text-sm uppercase tracking-widest mb-3">Sobre nós</p>
            <h1 className="text-4xl font-black text-white mb-4">
              A sua empresa elétrica de confiança em Cabo Verde
            </h1>
            <p className="text-white/70 text-lg leading-relaxed">
              Mais de 10 anos a servir residências e empresas em todo o arquipélago cabo-verdiano com qualidade, segurança e profissionalismo.
            </p>
          </div>
        </div>
      </section>

      {/* História */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-black text-navy mb-6">A nossa história</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  A Electro Fortes, Lda. nasceu da paixão pela eletricidade e do desejo de oferecer serviços de qualidade em Cabo Verde. Fundada em São Vicente, a empresa cresceu rapidamente graças à confiança dos nossos clientes e à dedicação da nossa equipa.
                </p>
                <p>
                  Ao longo dos anos, expandimos a nossa presença para todas as ilhas do arquipélago, tornando-nos uma referência nacional em serviços elétricos. Cada projeto, grande ou pequeno, é tratado com o mesmo rigor e profissionalismo.
                </p>
                <p>
                  Hoje, contamos com uma equipa de técnicos certificados, equipamentos modernos e uma carteira de clientes que nos recomenda pela qualidade e pela confiança que transmitimos.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-6 mt-10">
                {[
                  { value: "10+", label: "Anos de experiência" },
                  { value: "200+", label: "Projetos concluídos" },
                  { value: "9", label: "Ilhas cobertas" },
                ].map((s) => (
                  <div key={s.label} className="text-center">
                    <p className="text-3xl font-black text-orange">{s.value}</p>
                    <p className="text-gray-500 text-sm mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="relative h-80 rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800"
                  alt="Equipa Electro Fortes a trabalhar"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-orange text-white p-6 rounded-2xl shadow-xl max-w-xs hidden lg:block">
                <Zap className="w-8 h-8 mb-2 fill-white" />
                <p className="font-bold text-lg">Equipa certificada</p>
                <p className="text-white/80 text-sm">Todos os nossos técnicos têm formação e certificação em instalações elétricas.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-navy mb-3">Os Nossos Valores</h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Os princípios que guiam cada trabalho que realizamos.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v) => (
              <div key={v.title} className="bg-white rounded-2xl p-6 border border-gray-100">
                <div className="w-10 h-10 bg-orange/10 rounded-xl flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-5 h-5 text-orange" />
                </div>
                <h3 className="font-bold text-navy text-lg mb-2">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipa */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-3xl font-black text-navy mb-6">A nossa equipa</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                A Electro Fortes conta com uma equipa de técnicos especializados, continuamente formados nas mais recentes técnicas e normas do setor elétrico.
              </p>
              <ul className="space-y-3">
                {[
                  "Técnicos com certificação em instalações elétricas",
                  "Formação contínua em novas tecnologias",
                  "Equipamentos modernos e calibrados",
                  "Cumprimento rigoroso das normas de segurança",
                  "Uniformizados e identificados em todos os serviços",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Users className="w-5 h-5 text-orange shrink-0 mt-0.5" />
                    <span className="text-gray-600 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Cobertura geográfica */}
            <div>
              <h2 className="text-3xl font-black text-navy mb-6">Zona de cobertura</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Prestamos serviços em todas as ilhas de Cabo Verde. Para as ilhas fora de São Vicente, pode existir um custo adicional de deslocação.
              </p>
              <div className="bg-gray-50 rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <MapPin className="w-5 h-5 text-orange" />
                  <span className="font-bold text-navy">Ilhas com cobertura</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {ISLANDS.map((island) => (
                    <div
                      key={island}
                      className={`text-xs font-medium px-3 py-2 rounded-lg text-center ${
                        island === "São Vicente"
                          ? "bg-navy text-white"
                          : "bg-white text-gray-600 border border-gray-200"
                      }`}
                    >
                      {island}
                    </div>
                  ))}
                </div>
                <p className="text-xs text-gray-400 mt-3">
                  * Sede em São Vicente. Serviços noutras ilhas mediante agendamento prévio.
                </p>
              </div>

              <div className="mt-6 bg-orange/10 rounded-2xl p-5 flex items-start gap-4">
                <Award className="w-8 h-8 text-orange shrink-0" />
                <div>
                  <p className="font-bold text-navy">Empresa certificada</p>
                  <p className="text-gray-500 text-sm mt-1">
                    Electro Fortes, Lda. · NISS/NIF: XXXXXXXXX · Registada em Cabo Verde
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-black text-white mb-4">Pronto para trabalhar connosco?</h2>
          <p className="text-white/70 mb-8">Contacte-nos hoje e receba um orçamento gratuito.</p>
          <Link
            href="/contacto"
            className="inline-flex items-center gap-2 bg-orange hover:bg-orange-dark text-white font-bold px-8 py-4 rounded-xl transition-colors"
          >
            Entrar em Contacto
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
