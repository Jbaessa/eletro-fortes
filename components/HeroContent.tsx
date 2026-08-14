"use client";

import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { useRef, useEffect, useState } from "react";

const STATS = [
  { label: "Projetos concluídos", end: 200, suffix: "+" },
  { label: "Anos de experiência", end: 10, suffix: "+" },
  { label: "Clientes satisfeitos", end: 98, suffix: "%" },
];

function Counter({ end, suffix }: { end: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const motionVal = useMotionValue(0);
  const spring = useSpring(motionVal, { stiffness: 50, damping: 15, restDelta: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (inView) motionVal.set(end);
  }, [inView, end, motionVal]);

  useEffect(() => spring.on("change", (v) => setDisplay(Math.round(v))), [spring]);

  return (
    <p className="text-orange font-black text-3xl leading-none">
      <span ref={ref}>{display}</span>{suffix}
    </p>
  );
}

export default function HeroContent() {
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2389931331";

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="inline-flex items-center gap-2.5 bg-white/10 border border-white/15 text-white text-sm font-semibold px-4 py-2 rounded-full mb-6 backdrop-blur-sm"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-orange" />
        </span>
        Electricistas de confiança em Cabo Verde
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
        className="text-4xl lg:text-5xl font-black text-white leading-tight mb-6 text-balance"
      >
        Soluções Elétricas{" "}
        <span className="text-orange">Profissionais</span>{" "}
        para a sua casa e negócio
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        className="text-white/70 text-lg leading-relaxed mb-8"
      >
        A Electro Fortes oferece serviços de instalação, manutenção e reparação
        elétrica com rapidez, segurança e qualidade certificada em todo o
        arquipélago de Cabo Verde.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
        className="flex flex-col sm:flex-row gap-3"
      >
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
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.45, ease: "easeOut" }}
        className="mt-10 grid grid-cols-3 divide-x divide-white/10"
      >
        {STATS.map((s) => (
          <div key={s.label} className="px-4 first:pl-0">
            <Counter end={s.end} suffix={s.suffix} />
            <p className="text-white/55 text-xs mt-1.5 leading-snug">{s.label}</p>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
