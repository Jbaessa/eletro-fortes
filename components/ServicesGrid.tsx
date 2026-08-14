"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Home,
  Building2,
  Wrench,
  AlertTriangle,
  Lightbulb,
  LayoutGrid,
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

export default function ServicesGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px 0px" });

  return (
    <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {SERVICES.map((srv, i) => (
        <motion.div
          key={srv.title}
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: i * 0.07, ease: "easeOut" }}
          className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md border border-gray-100 hover:border-orange/20 transition-all duration-200 hover:-translate-y-0.5 group cursor-default"
        >
          <div className="w-12 h-12 bg-navy/8 group-hover:bg-navy rounded-xl flex items-center justify-center mb-4 transition-colors duration-200">
            <srv.icon className="w-6 h-6 text-navy group-hover:text-white transition-colors duration-200" />
          </div>
          <h3 className="font-bold text-navy text-[17px] mb-2">{srv.title}</h3>
          <p className="text-gray-500 text-sm leading-relaxed">{srv.desc}</p>
        </motion.div>
      ))}
    </div>
  );
}
