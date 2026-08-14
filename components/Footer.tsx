import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2389931331";

  return (
    <footer className="bg-navy text-white">
      {/* Barra de contacto rápido */}
      <div className="bg-orange">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-white font-bold">
            <Phone className="w-4 h-4" />
            <span className="text-sm">Precisa de um electricista? Ligue agora:</span>
          </div>
          <a
            href={`tel:+${whatsapp}`}
            className="text-white font-black text-lg hover:text-navy transition-colors"
          >
            +{whatsapp}
          </a>
        </div>
      </div>

      {/* Conteúdo principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo e descrição */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <div className="bg-white rounded-xl px-3 py-2 inline-block">
                <Image
                  src="/logoef.png"
                  alt="Electro Fortes"
                  width={160}
                  height={52}
                  className="h-10 w-auto object-contain"
                />
              </div>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed">
              Soluções elétricas profissionais em Cabo Verde. Instalação, manutenção e reparação com qualidade e confiança.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-wider text-white/50 mb-4">Empresa</h3>
            <ul className="space-y-2">
              {[
                { href: "/servicos", label: "Serviços" },
                { href: "/portfolio", label: "Portfólio" },
                { href: "/sobre", label: "Sobre Nós" },
                { href: "/contacto", label: "Contacto" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/70 hover:text-orange text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Serviços */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-wider text-white/50 mb-4">Serviços</h3>
            <ul className="space-y-2">
              {[
                "Instalação Residencial",
                "Instalação Comercial",
                "Manutenção Preventiva",
                "Reparação / Avarias",
                "Quadros Elétricos",
                "Iluminação LED",
              ].map((s) => (
                <li key={s}>
                  <Link href="/servicos" className="text-white/70 hover:text-orange text-sm transition-colors">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-wider text-white/50 mb-4">Contacto</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-orange mt-0.5 shrink-0" />
                <span className="text-white/70 text-sm">São Vicente, Cabo Verde</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-orange shrink-0" />
                <a href={`tel:+${whatsapp}`} className="text-white/70 hover:text-orange text-sm transition-colors">
                  +{whatsapp}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-orange shrink-0" />
                <a href="mailto:geral@eletrofortes.cv" className="text-white/70 hover:text-orange text-sm transition-colors">
                  geral@eletrofortes.cv
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-orange mt-0.5 shrink-0" />
                <span className="text-white/70 text-sm">Seg–Sex: 08h–18h<br />Sáb: 08h–13h</span>
              </li>
            </ul>

            {/* Redes sociais */}
            <div className="flex gap-3 mt-5">
              <a
                href="#"
                className="w-9 h-9 bg-white/10 hover:bg-orange rounded-lg flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-white/10 hover:bg-orange rounded-lg flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </a>
              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 hover:bg-orange rounded-lg flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.117 1.526 5.845L0 24l6.345-1.487A11.953 11.953 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.891 0-3.655-.506-5.178-1.39l-.372-.22-3.867.906.945-3.754-.242-.386A9.958 9.958 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-white/50 text-xs">
            © {year} Electro Fortes, Lda. Todos os direitos reservados.
          </p>
          <p className="text-white/30 text-xs">
            Cabo Verde · NISS/NIF: XXXXXXXXX
          </p>
        </div>
      </div>
    </footer>
  );
}
