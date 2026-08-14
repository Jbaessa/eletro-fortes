import Link from "next/link";
import Image from "next/image";
import {
  Zap,
  CheckCircle2,
  Star,
  ArrowRight,
} from "lucide-react";
import HeroContent from "@/components/HeroContent";
import HeroImage from "@/components/HeroImage";
import ServicesGrid from "@/components/ServicesGrid";
import FadeIn from "@/components/FadeIn";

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
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-orange/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <HeroContent />
            <HeroImage />
          </div>
        </div>
      </section>

      {/* ── SERVIÇOS ───────────────────────────────────────────── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-12">
            <p className="text-orange font-semibold text-sm uppercase tracking-widest mb-2">
              O que fazemos
            </p>
            <h2 className="text-3xl font-black text-navy mb-3">Os Nossos Serviços</h2>
            <p className="text-gray-500 max-w-xl mx-auto leading-relaxed">
              Gama completa de serviços elétricos para residências, comércio e indústria.
            </p>
          </FadeIn>

          <ServicesGrid />

          <FadeIn className="text-center mt-10" delay={0.1}>
            <Link
              href="/servicos"
              className="inline-flex items-center gap-2 text-navy font-semibold hover:text-orange transition-colors duration-150"
            >
              Ver todos os serviços
              <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* ── PORQUÊ NÓS ─────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left column */}
            <FadeIn>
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
            </FadeIn>

            {/* Testimonials */}
            <div className="space-y-4">
              {TESTIMONIALS.map((t, i) => {
                const initials = t.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .slice(0, 2);
                return (
                  <FadeIn key={t.name} delay={i * 0.12}>
                    <div className="bg-gray-50 rounded-xl p-5 border border-gray-100 relative overflow-hidden">
                      <span className="absolute top-2 right-4 text-orange/12 font-black text-7xl leading-none select-none pointer-events-none">
                        &ldquo;
                      </span>
                      <div className="flex gap-0.5 mb-3">
                        {Array.from({ length: t.stars }).map((_, j) => (
                          <Star key={j} className="w-4 h-4 fill-orange text-orange" />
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
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── PORTFÓLIO DESTAQUE ──────────────────────────────────── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-12">
            <p className="text-orange font-semibold text-sm uppercase tracking-widest mb-2">
              Casos de sucesso
            </p>
            <h2 className="text-3xl font-black text-navy mb-3">Trabalhos Realizados</h2>
            <p className="text-gray-500 max-w-xl mx-auto leading-relaxed">
              Conheça alguns dos projetos que já concluímos com sucesso.
            </p>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PORTFOLIO_PREVIEW.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.1}>
                <div className="group rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 bg-white">
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={item.src}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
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
              </FadeIn>
            ))}
          </div>

          <FadeIn className="text-center mt-10" delay={0.15}>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 bg-navy hover:bg-navy-dark text-white font-bold px-7 py-3.5 rounded-xl transition-colors duration-150"
            >
              Ver portfólio completo
              <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeIn>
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
          <FadeIn>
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
          </FadeIn>
        </div>
      </section>
    </>
  );
}
