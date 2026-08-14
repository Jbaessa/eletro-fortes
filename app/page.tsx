import Link from "next/link";
import Image from "next/image";
import {
  Zap,
  Home,
  Building2,
  Wrench,
  AlertTriangle,
  Lightbulb,
  LayoutGrid,
  CheckCircle2,
  Star,
  ArrowRight,
  Phone,
  Shield,
  Clock,
  Sun,
  Camera,
  PartyPopper,
} from "lucide-react";

const SERVICES = [
  {
    icon: Home,
    title: "Instalação Residencial",
    desc: "Instalações elétricas novas e renovações em habitações. Quadros, tomadas, iluminação e muito mais.",
  },
  {
    icon: Building2,
    title: "Instalação Comercial",
    desc: "Projetos elétricos para escritórios, lojas e espaços industriais com elevados padrões de segurança.",
  },
  {
    icon: Wrench,
    title: "Manutenção Preventiva",
    desc: "Revisões periódicas para evitar avarias e garantir a segurança das suas instalações.",
  },
  {
    icon: AlertTriangle,
    title: "Avaria / Urgência",
    desc: "Resposta rápida a falhas elétricas. Dispomos de equipa disponível para situações urgentes.",
  },
  {
    icon: LayoutGrid,
    title: "Quadros Elétricos",
    desc: "Instalação e substituição de quadros de distribuição residenciais e industriais.",
  },
  {
    icon: Lightbulb,
    title: "Iluminação LED",
    desc: "Projetos de iluminação eficiente que reduzem o consumo energético até 70%.",
  },
  {
    icon: Sun,
    title: "Painéis Solares",
    desc: "Instalação e ligação de sistemas fotovoltaicos para habitações e empresas. Energia limpa e economia garantida.",
  },
  {
    icon: Camera,
    title: "Videovigilância CCTV",
    desc: "Montagem de câmaras de segurança IP e analógicas, DVR/NVR e acesso remoto via smartphone.",
  },
  {
    icon: PartyPopper,
    title: "Iluminação para Eventos",
    desc: "Aluguer e instalação de robôs de luzes, moving heads, strobes e efeitos psicodélicos para festas e eventos.",
  },
];

const PORTFOLIO_PREVIEW = [
  {
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600",
    title: "Instalação residencial completa",
    cat: "Residencial",
  },
  {
    src: "https://images.unsplash.com/photo-1621905251189-08b45249f16c?w=600",
    title: "Quadro elétrico industrial",
    cat: "Quadros",
  },
  {
    src: "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=600",
    title: "Iluminação comercial LED",
    cat: "Iluminação",
  },
];

const REASONS = [
  "Equipa certificada e com experiência comprovada",
  "Materiais de qualidade com garantia",
  "Orçamentos transparentes sem custos ocultos",
  "Resposta rápida — urgências atendidas no próprio dia",
  "Cobertura em todas as ilhas de Cabo Verde",
  "Satisfação garantida ou devolvemos",
];

const TESTIMONIALS = [
  {
    name: "Carlos Mendes",
    role: "Proprietário de habitação, São Vicente",
    text: "A equipa da Electro Fortes fez a instalação completa da minha casa em dois dias. Trabalho impecável e preço justo.",
    stars: 5,
  },
  {
    name: "Ana Évora",
    role: "Gestora de loja, Mindelo",
    text: "Chamei para uma urgência e chegaram em menos de 2 horas. Resolveram o problema rapidamente. Recomendo muito!",
    stars: 5,
  },
  {
    name: "João Tavares",
    role: "Director de empresa, São Vicente",
    text: "Fazemos a manutenção anual com a Electro Fortes há 5 anos. Profissionais e de total confiança.",
    stars: 5,
  },
];

export default function HomePage() {
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2389931331";

  return (
    <>
      {/* ── HERO ───────────────────────────────────────────────── */}
      <section className="relative bg-gradient-to-br from-navy to-navy-dark overflow-hidden">
        {/* Dot grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        {/* Glow accent */}
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-orange/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Copy */}
            <div>
              {/* Animated badge */}
              <div className="inline-flex items-center gap-2.5 bg-white/10 border border-white/15 text-white text-sm font-semibold px-4 py-2 rounded-full mb-6 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-orange" />
                </span>
                Electricistas de confiança em Cabo Verde
              </div>

              <h1 className="text-4xl lg:text-5xl font-black text-white leading-tight mb-6 text-balance">
                Soluções Elétricas{" "}
                <span className="text-orange">Profissionais</span>{" "}
                para a sua casa e negócio
              </h1>

              <p className="text-white/70 text-lg leading-relaxed mb-8">
                A Electro Fortes oferece serviços de instalação, manutenção e
                reparação elétrica com rapidez, segurança e qualidade certificada
                em todo o arquipélago de Cabo Verde.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/contacto"
                  className="bg-orange hover:bg-orange-dark text-white font-bold px-7 py-4 rounded-xl text-center transition-colors duration-150 flex items-center justify-center gap-2 shadow-lg shadow-orange/20"
                >
                  Solicitar Orçamento Grátis
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={`tel:+${whatsapp}`}
                  className="border-2 border-white/25 hover:border-white/60 hover:bg-white/5 text-white font-bold px-7 py-4 rounded-xl text-center transition-all duration-150 flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  Ligar Agora
                </a>
              </div>

              {/* Stats */}
              <div className="mt-10 grid grid-cols-3 divide-x divide-white/10">
                {[
                  { label: "Projetos concluídos", value: "200+" },
                  { label: "Anos de experiência", value: "10+" },
                  { label: "Clientes satisfeitos", value: "98%" },
                ].map((s) => (
                  <div key={s.label} className="px-4 first:pl-0">
                    <p className="text-orange font-black text-3xl leading-none">{s.value}</p>
                    <p className="text-white/55 text-xs mt-1.5 leading-snug">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero image + floating cards */}
            <div className="hidden lg:block relative">
              <div className="relative w-full h-96 rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10">
                <Image
                  src="/fotoeletro.png"
                  alt="Electricista Electro Fortes a trabalhar"
                  fill
                  className="object-cover object-center"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/40 to-transparent" />
              </div>

              {/* Badge certificação */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl p-4 shadow-xl flex items-center gap-3">
                <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center shrink-0">
                  <Shield className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="font-bold text-navy text-sm leading-tight">Certificados</p>
                  <p className="text-gray-400 text-xs">Instaladores licenciados</p>
                </div>
              </div>

              {/* Badge urgência */}
              <div className="absolute -top-4 -right-4 bg-orange rounded-xl p-4 shadow-xl">
                <Clock className="w-5 h-5 text-white mb-1" />
                <p className="font-black text-white text-sm leading-none">24h</p>
                <p className="text-white/80 text-xs mt-0.5">Urgências</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVIÇOS ───────────────────────────────────────────── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-orange font-semibold text-sm uppercase tracking-widest mb-2">
              O que fazemos
            </p>
            <h2 className="text-3xl font-black text-navy mb-3">Os Nossos Serviços</h2>
            <p className="text-gray-500 max-w-xl mx-auto leading-relaxed">
              Gama completa de serviços elétricos para residências, comércio e indústria.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((srv) => (
              <div
                key={srv.title}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md border border-gray-100 hover:border-orange/20 transition-all duration-200 hover:-translate-y-0.5 group cursor-default"
              >
                <div className="w-12 h-12 bg-navy/8 group-hover:bg-navy rounded-xl flex items-center justify-center mb-4 transition-colors duration-200">
                  <srv.icon className="w-6 h-6 text-navy group-hover:text-white transition-colors duration-200" />
                </div>
                <h3 className="font-bold text-navy text-[17px] mb-2">{srv.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{srv.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/servicos"
              className="inline-flex items-center gap-2 text-navy font-semibold hover:text-orange transition-colors duration-150"
            >
              Ver todos os serviços
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── PORQUÊ NÓS ─────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left column */}
            <div>
              <p className="text-orange font-semibold text-sm uppercase tracking-widest mb-2">
                Por que nos escolher
              </p>
              <h2 className="text-3xl font-black text-navy mb-4">
                Porquê escolher a Electro Fortes?
              </h2>
              <p className="text-gray-500 mb-8 leading-relaxed">
                Com mais de 10 anos de experiência em Cabo Verde, somos a referência
                em serviços elétricos de qualidade. A nossa equipa certificada garante
                trabalho seguro, dentro do prazo e do orçamento.
              </p>
              <ul className="space-y-3 mb-8">
                {REASONS.map((r) => (
                  <li key={r} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-orange shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm leading-snug">{r}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/sobre"
                className="inline-flex items-center gap-2 bg-navy hover:bg-navy-dark text-white font-bold px-6 py-3 rounded-xl transition-colors duration-150"
              >
                Conhecer a empresa
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Testimonials */}
            <div className="space-y-4">
              {TESTIMONIALS.map((t) => {
                const initials = t.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .slice(0, 2);
                return (
                  <div
                    key={t.name}
                    className="bg-gray-50 rounded-xl p-5 border border-gray-100 relative overflow-hidden"
                  >
                    {/* Decorative quote mark */}
                    <span className="absolute top-2 right-4 text-orange/12 font-black text-7xl leading-none select-none pointer-events-none">
                      &ldquo;
                    </span>
                    {/* Stars */}
                    <div className="flex gap-0.5 mb-3">
                      {Array.from({ length: t.stars }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-orange text-orange" />
                      ))}
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed mb-4 relative z-10">
                      &ldquo;{t.text}&rdquo;
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-navy text-white flex items-center justify-center text-xs font-bold shrink-0">
                        {initials}
                      </div>
                      <div>
                        <p className="font-semibold text-navy text-sm leading-tight">{t.name}</p>
                        <p className="text-gray-400 text-xs mt-0.5">{t.role}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── PORTFÓLIO DESTAQUE ──────────────────────────────────── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-orange font-semibold text-sm uppercase tracking-widest mb-2">
              Casos de sucesso
            </p>
            <h2 className="text-3xl font-black text-navy mb-3">Trabalhos Realizados</h2>
            <p className="text-gray-500 max-w-xl mx-auto leading-relaxed">
              Conheça alguns dos projetos que já concluímos com sucesso.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PORTFOLIO_PREVIEW.map((item) => (
              <div
                key={item.title}
                className="group rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 bg-white"
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/45 transition-colors duration-300 flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-white text-sm font-bold bg-white/15 backdrop-blur-sm px-5 py-2 rounded-full border border-white/30">
                      Ver projeto
                    </span>
                  </div>
                  <span className="absolute top-3 left-3 bg-orange text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                    {item.cat}
                  </span>
                </div>
                <div className="bg-white px-4 py-3 border-t border-gray-100">
                  <p className="font-semibold text-navy text-sm">{item.title}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 bg-navy hover:bg-navy-dark text-white font-bold px-7 py-3.5 rounded-xl transition-colors duration-150"
            >
              Ver portfólio completo
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ──────────────────────────────────────────── */}
      <section className="relative py-20 bg-gradient-to-br from-navy to-navy-dark overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-orange/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-14 h-14 bg-orange/15 border border-orange/25 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Zap className="w-7 h-7 text-orange fill-orange/60" />
          </div>
          <h2 className="text-3xl lg:text-4xl font-black text-white mb-4 text-balance">
            Pronto para começar o seu projeto?
          </h2>
          <p className="text-white/65 text-lg mb-8 max-w-xl mx-auto leading-relaxed">
            Peça um orçamento gratuito hoje. Respondemos em menos de 24 horas.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/contacto"
              className="bg-orange hover:bg-orange-dark text-white font-bold px-8 py-4 rounded-xl transition-colors duration-150 flex items-center justify-center gap-2 shadow-lg shadow-orange/20"
            >
              Pedir Orçamento Grátis
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={`https://wa.me/${whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#1ebe5a] text-white font-bold px-8 py-4 rounded-xl transition-colors duration-150 flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.117 1.526 5.845L0 24l6.345-1.487A11.953 11.953 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.891 0-3.655-.506-5.178-1.39l-.372-.22-3.867.906.945-3.754-.242-.386A9.958 9.958 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
              </svg>
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
