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

export default function HomePage() {
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2389XXXXXXX";

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative bg-navy overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)",
            backgroundSize: "20px 20px",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-orange/20 text-orange text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
                <Zap className="w-4 h-4" />
                Electricistas de confiança em Cabo Verde
              </div>
              <h1 className="text-4xl lg:text-5xl font-black text-white leading-tight mb-6">
                Soluções Elétricas{" "}
                <span className="text-orange">Profissionais</span>{" "}
                para a sua casa e negócio
              </h1>
              <p className="text-white/70 text-lg leading-relaxed mb-8">
                A Eletro Fortes oferece serviços de instalação, manutenção e reparação
                elétrica com rapidez, segurança e qualidade certificada em todo o
                arquipélago de Cabo Verde.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contacto"
                  className="bg-orange hover:bg-orange-dark text-white font-bold px-7 py-4 rounded-xl text-center transition-colors flex items-center justify-center gap-2"
                >
                  Solicitar Orçamento Grátis
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={`tel:+${whatsapp}`}
                  className="border-2 border-white/30 hover:border-white text-white font-bold px-7 py-4 rounded-xl text-center transition-colors flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  Ligar Agora
                </a>
              </div>
              <div className="mt-10 flex flex-wrap gap-8">
                {[
                  { label: "Projetos concluídos", value: "200+" },
                  { label: "Anos de experiência", value: "10+" },
                  { label: "Clientes satisfeitos", value: "98%" },
                ].map((s) => (
                  <div key={s.label}>
                    <p className="text-orange font-black text-3xl">{s.value}</p>
                    <p className="text-white/60 text-sm">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="hidden lg:block relative">
              <div className="relative w-full h-96 rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1621905251189-08b45249f16c?w=800"
                  alt="Electricista Eletro Fortes a trabalhar"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-navy/20" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl p-4 shadow-xl flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="font-bold text-navy text-sm">Certificados</p>
                  <p className="text-gray-500 text-xs">Instaladores licenciados</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVIÇOS ─────────────────────────────────────────── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-navy mb-3">Os Nossos Serviços</h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Oferecemos uma gama completa de serviços elétricos para residências, comércio e indústria.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((srv) => (
              <div
                key={srv.title}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100 group"
              >
                <div className="w-12 h-12 bg-navy/10 group-hover:bg-navy rounded-xl flex items-center justify-center mb-4 transition-colors">
                  <srv.icon className="w-6 h-6 text-navy group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-bold text-navy text-lg mb-2">{srv.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{srv.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/servicos"
              className="inline-flex items-center gap-2 text-navy font-semibold hover:text-orange transition-colors"
            >
              Ver todos os serviços
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── PORQUÊ NÓS ───────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-black text-navy mb-4">Porquê escolher a Eletro Fortes?</h2>
              <p className="text-gray-500 mb-8 leading-relaxed">
                Com mais de 10 anos de experiência em Cabo Verde, somos a referência em
                serviços elétricos de qualidade. A nossa equipa certificada garante
                trabalho seguro, dentro do prazo e do orçamento.
              </p>
              <ul className="space-y-3">
                {REASONS.map((r) => (
                  <li key={r} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-orange shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm">{r}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/sobre"
                className="inline-flex items-center gap-2 mt-8 bg-navy text-white font-bold px-6 py-3 rounded-xl hover:bg-navy-dark transition-colors"
              >
                Conhecer a empresa
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="space-y-4">
              {[
                {
                  name: "Carlos Mendes",
                  role: "Proprietário de habitação, Praia",
                  text: "A equipa da Eletro Fortes fez a instalação completa da minha casa em dois dias. Trabalho impecável e preço justo.",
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
                  role: "Director de empresa, Praia",
                  text: "Fazemos a manutenção anual com a Eletro Fortes há 5 anos. Profissionais e de confiança.",
                  stars: 5,
                },
              ].map((t) => (
                <div key={t.name} className="bg-gray-50 rounded-xl p-5 border border-gray-100">
                  <div className="flex gap-1 mb-3">
                    {Array.from({ length: t.stars }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-orange text-orange" />
                    ))}
                  </div>
                  <p className="text-gray-700 text-sm italic mb-3">&ldquo;{t.text}&rdquo;</p>
                  <div>
                    <p className="font-semibold text-navy text-sm">{t.name}</p>
                    <p className="text-gray-400 text-xs">{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── PORTFÓLIO DESTAQUE ────────────────────────────────── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-navy mb-3">Trabalhos Realizados</h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Conheça alguns dos projetos que já concluímos com sucesso.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PORTFOLIO_PREVIEW.map((item) => (
              <div key={item.title} className="group rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/20 transition-colors" />
                  <span className="absolute top-3 left-3 bg-orange text-white text-xs font-bold px-3 py-1 rounded-full">
                    {item.cat}
                  </span>
                </div>
                <div className="bg-white p-4">
                  <p className="font-semibold text-navy text-sm">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 bg-navy hover:bg-navy-dark text-white font-bold px-7 py-3.5 rounded-xl transition-colors"
            >
              Ver portfólio completo
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ────────────────────────────────────────── */}
      <section className="py-20 bg-navy">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Zap className="w-12 h-12 text-orange fill-orange mx-auto mb-6" />
          <h2 className="text-3xl lg:text-4xl font-black text-white mb-4">
            Pronto para começar o seu projeto?
          </h2>
          <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
            Peça um orçamento gratuito hoje. Respondemos em menos de 24 horas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contacto"
              className="bg-orange hover:bg-orange-dark text-white font-bold px-8 py-4 rounded-xl transition-colors flex items-center justify-center gap-2"
            >
              Pedir Orçamento Grátis
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={`https://wa.me/${whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#1ebe5a] text-white font-bold px-8 py-4 rounded-xl transition-colors flex items-center justify-center gap-2"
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
