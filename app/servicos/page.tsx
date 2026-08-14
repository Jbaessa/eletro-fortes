import Link from "next/link";
import {
  Home,
  Building2,
  Wrench,
  AlertTriangle,
  Lightbulb,
  LayoutGrid,
  ArrowRight,
  CheckCircle2,
  Clock,
  Shield,
  Sun,
  Camera,
  PartyPopper,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Serviços Elétricos em Cabo Verde",
  description:
    "Instalação elétrica residencial e comercial, manutenção preventiva, reparação de avarias, quadros elétricos, painéis solares, videovigilância CCTV e iluminação para eventos em Cabo Verde.",
  alternates: { canonical: "https://eletrofortes.cv/servicos" },
  openGraph: {
    title: "Serviços Elétricos em Cabo Verde | Electro Fortes",
    description:
      "Gama completa de serviços elétricos: instalação, manutenção, urgências, solar, CCTV e eventos. Equipa certificada em todo o arquipélago.",
    url: "https://eletrofortes.cv/servicos",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Serviços Elétricos em Cabo Verde | Electro Fortes",
    description: "Instalação, manutenção, solar, CCTV e eventos. Peça orçamento grátis.",
    images: ["/og-image.png"],
  },
};

const SERVICES = [
  {
    icon: Home,
    title: "Instalação Residencial",
    desc: "Realizamos instalações elétricas completas em moradias e apartamentos: desde a entrada de energia até às últimas tomadas e luminárias. Trabalhamos de acordo com as normas em vigor em Cabo Verde.",
    includes: [
      "Quadros elétricos completos",
      "Instalação de tomadas e interruptores",
      "Pontos de iluminação interiores e exteriores",
      "Instalação de ar condicionado",
      "Sistemas de terra e proteções diferenciais",
      "Certificação da instalação",
    ],
    badge: "Residencial",
    badgeColor: "bg-blue-50 text-blue-700",
  },
  {
    icon: Building2,
    title: "Instalação Comercial",
    desc: "Projetos elétricos para escritórios, lojas, restaurantes e espaços industriais. Garantimos cumprimento das normas de segurança e otimização do consumo energético.",
    includes: [
      "Projetos elétricos certificados",
      "Quadros de distribuição trifásicos",
      "Iluminação eficiente para espaços comerciais",
      "Tomadas industriais e circuitos dedicados",
      "Sistemas de emergência e saídas de emergência",
      "Inspeção e certificação final",
    ],
    badge: "Comercial",
    badgeColor: "bg-purple-50 text-purple-700",
  },
  {
    icon: Wrench,
    title: "Manutenção Preventiva",
    desc: "Programa de manutenção regular para garantir a segurança e longevidade das suas instalações. Prevenimos avarias antes que aconteçam, poupando dinheiro a longo prazo.",
    includes: [
      "Inspeção visual de quadros e ligações",
      "Verificação de disjuntores e fusíveis",
      "Medição de isolamentos",
      "Verificação da ligação à terra",
      "Relatório de estado da instalação",
      "Recomendações de melhorias",
    ],
    badge: "Manutenção",
    badgeColor: "bg-green-50 text-green-700",
  },
  {
    icon: AlertTriangle,
    title: "Reparação / Urgências",
    desc: "Avaria elétrica? A nossa equipa responde rapidamente. Dispomos de serviço de urgência para situações que requerem intervenção imediata.",
    includes: [
      "Diagnóstico rápido de avarias",
      "Reparação de curtos-circuitos",
      "Substituição de disjuntores queimados",
      "Resolução de falhas de terra",
      "Reparação de tomadas e interruptores",
      "Disponibilidade para urgências",
    ],
    badge: "Urgência",
    badgeColor: "bg-red-50 text-red-700",
  },
  {
    icon: LayoutGrid,
    title: "Quadros Elétricos",
    desc: "Instalação, substituição e modernização de quadros de distribuição. Trabalhamos com quadros residenciais, comerciais e industriais, assegurando a proteção adequada de todos os circuitos.",
    includes: [
      "Quadros monofásicos e trifásicos",
      "Disjuntores magnetotérmicos",
      "Interruptores diferenciais (ID)",
      "Proteção contra sobretensões",
      "Etiquetagem de todos os circuitos",
      "Documentação técnica",
    ],
    badge: "Quadros",
    badgeColor: "bg-yellow-50 text-yellow-700",
  },
  {
    icon: Lightbulb,
    title: "Iluminação LED",
    desc: "Projetos de iluminação eficiente para todos os tipos de espaços. A migração para LED pode reduzir o consumo energético em iluminação até 70%, com retorno do investimento em menos de 2 anos.",
    includes: [
      "Auditoria energética da iluminação atual",
      "Projeto de iluminação personalizado",
      "Fornecimento e instalação de luminárias LED",
      "Sistemas de controlo e dimmer",
      "Iluminação de emergência",
      "Cálculo de economia energética",
    ],
    badge: "LED",
    badgeColor: "bg-orange/10 text-orange-dark",
  },
  {
    icon: Sun,
    title: "Painéis Solares",
    desc: "Instalação completa de sistemas fotovoltaicos para produção de energia limpa em habitações e empresas. Reduza a sua fatura de eletricidade e contribua para um futuro mais sustentável.",
    includes: [
      "Estudo de viabilidade e dimensionamento do sistema",
      "Fornecimento e instalação de painéis solares",
      "Inversores e baterias de armazenamento",
      "Ligação à rede elétrica (net metering)",
      "Monitorização de produção via app",
      "Manutenção e garantia do sistema",
    ],
    badge: "Solar",
    badgeColor: "bg-yellow-50 text-yellow-700",
  },
  {
    icon: Camera,
    title: "Videovigilância CCTV",
    desc: "Montagem profissional de sistemas de câmaras de segurança para residências, escritórios e espaços comerciais. Monitorização em tempo real e acesso remoto via smartphone.",
    includes: [
      "Câmaras IP e analógicas de alta definição",
      "Instalação de DVR/NVR e discos de armazenamento",
      "Câmaras interiores e exteriores (IP66/IP67)",
      "Acesso remoto via aplicação móvel",
      "Cabagem estruturada e passagem de calhas",
      "Configuração de alertas e deteção de movimento",
    ],
    badge: "CCTV",
    badgeColor: "bg-slate-50 text-slate-700",
  },
  {
    icon: PartyPopper,
    title: "Iluminação para Eventos",
    desc: "Aluguer, instalação e operação de equipamentos de iluminação profissional para festas, eventos corporativos, concertos e celebrações. Criamos atmosferas únicas com efeitos psicodélicos e luz dinâmica.",
    includes: [
      "Robôs de luzes moving head (beam, spot e wash)",
      "Strobes, lasers e efeitos psicodélicos",
      "Par LED RGBW e barras de cor",
      "Controlador DMX e programação de cenas",
      "Montagem e desmontagem no local do evento",
      "Operador técnico de luz (opcional)",
    ],
    badge: "Eventos",
    badgeColor: "bg-pink-50 text-pink-700",
  },
];

const PROCESS = [
  { step: "01", title: "Pedido de orçamento", desc: "Contacta-nos pelo formulário, telefone ou WhatsApp." },
  { step: "02", title: "Visita técnica", desc: "Agendamos uma visita para avaliar o trabalho necessário." },
  { step: "03", title: "Orçamento detalhado", desc: "Apresentamos um orçamento claro e transparente, sem surpresas." },
  { step: "04", title: "Execução do trabalho", desc: "A nossa equipa executa o trabalho com profissionalismo." },
  { step: "05", title: "Verificação final", desc: "Testamos e certificamos todas as instalações." },
  { step: "06", title: "Garantia e suporte", desc: "Garantia nos trabalhos realizados e suporte pós-serviço." },
];

export default function ServicosPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-navy to-navy-dark py-16 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-orange font-semibold text-sm uppercase tracking-widest mb-3">
              Os nossos serviços
            </p>
            <h1 className="text-4xl font-black text-white mb-4">
              Serviços Elétricos Completos para Cabo Verde
            </h1>
            <p className="text-white/70 text-lg leading-relaxed">
              Da instalação à manutenção, oferecemos uma solução completa para todas as
              suas necessidades elétricas. Qualidade certificada, segurança garantida.
            </p>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { icon: Shield, label: "Trabalho certificado" },
              { icon: Clock, label: "Resposta em 24h" },
              { icon: CheckCircle2, label: "Garantia nos trabalhos" },
              { icon: AlertTriangle, label: "Urgências atendidas" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2.5">
                <item.icon className="w-5 h-5 text-orange shrink-0" />
                <span className="text-sm font-semibold text-gray-700">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6">
            {SERVICES.map((srv) => (
              <div
                key={srv.title}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:border-orange/20 hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-navy rounded-xl flex items-center justify-center shrink-0">
                    <srv.icon className="w-6 h-6 text-white" />
                  </div>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${srv.badgeColor}`}>
                    {srv.badge}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-navy mb-3">{srv.title}</h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">{srv.desc}</p>
                <ul className="space-y-2">
                  {srv.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-orange shrink-0 mt-0.5" />
                      <span className="text-gray-600 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Como trabalhamos */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-orange font-semibold text-sm uppercase tracking-widest mb-2">
              Processo
            </p>
            <h2 className="text-3xl font-black text-navy mb-3">Como Trabalhamos</h2>
            <p className="text-gray-500 max-w-xl mx-auto leading-relaxed">
              Um processo simples e transparente do pedido ao trabalho concluído.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROCESS.map((p) => (
              <div key={p.step} className="flex gap-4">
                <div className="w-10 h-10 bg-orange rounded-xl flex items-center justify-center shrink-0 font-black text-white text-sm">
                  {p.step}
                </div>
                <div>
                  <h3 className="font-bold text-navy mb-1 text-[15px]">{p.title}</h3>
                  <p className="text-gray-500 text-sm leading-snug">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative bg-gradient-to-br from-navy to-navy-dark py-16 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-black text-white mb-4">
            Precisa de um serviço elétrico?
          </h2>
          <p className="text-white/65 mb-8 leading-relaxed">
            Peça um orçamento gratuito e sem compromisso.
          </p>
          <Link
            href="/contacto"
            className="inline-flex items-center gap-2 bg-orange hover:bg-orange-dark text-white font-bold px-8 py-4 rounded-xl transition-colors duration-150 shadow-lg shadow-orange/20"
          >
            Pedir Orçamento
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
