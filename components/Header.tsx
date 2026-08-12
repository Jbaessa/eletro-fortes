"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Menu, X, Phone } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Início" },
  { href: "/servicos", label: "Serviços" },
  { href: "/portfolio", label: "Portfólio" },
  { href: "/sobre", label: "Sobre" },
  { href: "/contacto", label: "Contacto" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white border-b transition-all duration-200 ${
        scrolled
          ? "border-gray-200 shadow-md"
          : "border-gray-100 shadow-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="shrink-0">
            <Image
              src="/logoef.png"
              alt="Eletro Fortes"
              width={200}
              height={64}
              className="h-14 w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop nav */}
          <nav
            className="hidden md:flex items-center gap-0.5"
            role="navigation"
            aria-label="Navegação principal"
          >
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-150 ${
                    active
                      ? "text-navy"
                      : "text-gray-600 hover:text-navy hover:bg-gray-50"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-orange rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+2389XXXXXXX"
              className="flex items-center gap-1.5 text-navy text-sm font-semibold hover:text-orange transition-colors duration-150"
            >
              <Phone className="w-4 h-4" />
              Ligar
            </a>
            <Link
              href="/contacto"
              className="bg-orange hover:bg-orange-dark text-white font-bold text-sm px-5 py-2.5 rounded-lg transition-colors duration-150"
            >
              Solicitar Serviço
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-600 hover:text-navy hover:bg-gray-50 transition-colors duration-150"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
          <nav className="px-4 py-4 flex flex-col gap-1" aria-label="Menu móvel">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`px-4 py-3 rounded-lg text-sm font-semibold transition-colors duration-150 ${
                    active
                      ? "bg-navy/10 text-navy border-l-2 border-orange pl-3"
                      : "text-gray-600 hover:text-navy hover:bg-gray-50"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="mt-3 pt-3 border-t border-gray-100 flex flex-col gap-2">
              <a
                href="tel:+2389XXXXXXX"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center gap-2 border-2 border-navy/20 text-navy font-bold text-sm px-5 py-3 rounded-lg transition-colors duration-150 hover:bg-navy/5"
              >
                <Phone className="w-4 h-4" />
                Ligar Agora
              </a>
              <Link
                href="/contacto"
                onClick={() => setMenuOpen(false)}
                className="bg-orange hover:bg-orange-dark text-white font-bold text-sm px-5 py-3 rounded-lg text-center transition-colors duration-150"
              >
                Solicitar Serviço
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
