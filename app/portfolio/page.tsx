"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import type { PortfolioItem, PortfolioCategory } from "@/lib/types";
import { PORTFOLIO_CATEGORY_LABELS } from "@/lib/types";

const ALL_CATEGORIES: { value: "all" | PortfolioCategory; label: string }[] = [
  { value: "all", label: "Todos" },
  { value: "instalacao_residencial", label: "Instalação Residencial" },
  { value: "instalacao_comercial", label: "Instalação Comercial" },
  { value: "manutencao_preventiva", label: "Manutenção Preventiva" },
  { value: "reparacao_avarias", label: "Reparação / Avarias" },
  { value: "quadros_electricos", label: "Quadros Elétricos" },
  { value: "iluminacao", label: "Iluminação" },
  { value: "paineis_solares", label: "Painéis Solares" },
  { value: "videovigilancia", label: "Videovigilância" },
  { value: "eventos", label: "Eventos" },
];

// Fallback data for when Supabase is not configured
const FALLBACK_ITEMS: PortfolioItem[] = [
  { id: "1", created_at: "", titulo: "Instalação elétrica completa", categoria: "instalacao_residencial", localizacao: "São Vicente", descricao: "Instalação completa numa vivenda unifamiliar com quadro elétrico novo.", imagem_url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800", ordem: 1 },
  { id: "2", created_at: "", titulo: "Quadro elétrico industrial", categoria: "quadros_electricos", localizacao: "Mindelo, São Vicente", descricao: "Substituição e modernização de quadro elétrico industrial.", imagem_url: "https://images.unsplash.com/photo-1621905251189-08b45249f16c?w=800", ordem: 2 },
  { id: "3", created_at: "", titulo: "Iluminação comercial LED", categoria: "iluminacao", localizacao: "Sal", descricao: "Projeto de iluminação LED para espaço comercial com poupança energética de 60%.", imagem_url: "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=800", ordem: 3 },
  { id: "4", created_at: "", titulo: "Manutenção preventiva", categoria: "manutencao_preventiva", localizacao: "São Vicente", descricao: "Revisão e manutenção do sistema elétrico de escritório.", imagem_url: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800", ordem: 4 },
  { id: "5", created_at: "", titulo: "Instalação comercial", categoria: "instalacao_comercial", localizacao: "São Vicente", descricao: "Instalação elétrica completa de estabelecimento comercial.", imagem_url: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800", ordem: 5 },
  { id: "6", created_at: "", titulo: "Reparação urgente", categoria: "reparacao_avarias", localizacao: "Mindelo, São Vicente", descricao: "Diagnóstico e reparação de avaria no sistema de distribuição.", imagem_url: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800", ordem: 6 },
  { id: "7", created_at: "", titulo: "Sistema fotovoltaico residencial", categoria: "paineis_solares", localizacao: "Santiago", descricao: "Instalação de sistema solar de 5kWp com bateria de armazenamento, redução de 80% na fatura.", imagem_url: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800", ordem: 7 },
  { id: "8", created_at: "", titulo: "Câmaras de videovigilância", categoria: "videovigilancia", localizacao: "Sal", descricao: "Sistema CCTV com 12 câmaras HD, gravação 24h e acesso remoto via smartphone.", imagem_url: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=800", ordem: 8 },
  { id: "9", created_at: "", titulo: "Iluminação para festival", categoria: "eventos", localizacao: "Mindelo, São Vicente", descricao: "Montagem completa de robôs moving head, lasers e efeitos psicodélicos para festival de música.", imagem_url: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", ordem: 9 },
];

export default function PortfolioPage() {
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [activeCategory, setActiveCategory] = useState<"all" | PortfolioCategory>("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchItems = async () => {
      if (!supabase) {
        setItems(FALLBACK_ITEMS);
        setLoading(false);
        return;
      }
      try {
        const { data, error } = await supabase
          .from("portfolio_items")
          .select("*")
          .order("ordem", { ascending: true });

        if (error || !data || data.length === 0) {
          setItems(FALLBACK_ITEMS);
        } else {
          setItems(data);
        }
      } catch {
        setItems(FALLBACK_ITEMS);
      } finally {
        setLoading(false);
      }
    };
    fetchItems();
  }, []);

  const filtered =
    activeCategory === "all"
      ? items
      : items.filter((i) => i.categoria === activeCategory);

  return (
    <>
      {/* Hero */}
      <section className="bg-navy py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-orange font-semibold text-sm uppercase tracking-widest mb-3">Portfólio</p>
            <h1 className="text-4xl font-black text-white mb-4">
              Os Nossos Trabalhos
            </h1>
            <p className="text-white/70 text-lg leading-relaxed">
              Conheça alguns dos projetos que já concluímos. Cada trabalho é uma prova do nosso compromisso com a qualidade.
            </p>
          </div>
        </div>
      </section>

      {/* Filtros */}
      <section className="sticky top-16 z-30 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {ALL_CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  activeCategory === cat.value
                    ? "bg-navy text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid de portfólio */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="flex items-center justify-center py-24">
              <Loader2 className="w-8 h-8 text-navy animate-spin" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-24">
              <p className="text-gray-400 text-lg">Nenhum trabalho nesta categoria ainda.</p>
              <button
                onClick={() => setActiveCategory("all")}
                className="mt-4 text-navy font-semibold hover:text-orange transition-colors"
              >
                Ver todos os trabalhos
              </button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((item) => (
                <div key={item.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all">
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={item.imagem_url}
                      alt={item.titulo}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/10 transition-colors" />
                    <span className="absolute top-3 left-3 bg-orange text-white text-xs font-bold px-3 py-1 rounded-full">
                      {PORTFOLIO_CATEGORY_LABELS[item.categoria as PortfolioCategory]}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-navy mb-1">{item.titulo}</h3>
                    {item.localizacao && (
                      <p className="text-gray-400 text-xs mb-2">📍 {item.localizacao}</p>
                    )}
                    {item.descricao && (
                      <p className="text-gray-500 text-sm leading-relaxed">{item.descricao}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-black text-white mb-4">Quer um trabalho como estes?</h2>
          <p className="text-white/70 mb-8">Peça um orçamento gratuito e receba resposta em menos de 24 horas.</p>
          <Link
            href="/contacto"
            className="inline-flex items-center gap-2 bg-orange hover:bg-orange-dark text-white font-bold px-8 py-4 rounded-xl transition-colors"
          >
            Pedir Orçamento Grátis
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
