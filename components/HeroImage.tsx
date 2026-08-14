"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Shield, Clock } from "lucide-react";

export default function HeroImage() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
      className="hidden lg:block relative"
    >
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
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5, ease: "easeOut" }}
        className="absolute -bottom-4 -left-4 bg-white rounded-xl p-4 shadow-xl flex items-center gap-3"
      >
        <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center shrink-0">
          <Shield className="w-5 h-5 text-green-600" />
        </div>
        <div>
          <p className="font-bold text-navy text-sm leading-tight">Certificados</p>
          <p className="text-gray-400 text-xs">Instaladores licenciados</p>
        </div>
      </motion.div>

      {/* Badge urgência */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6, ease: "easeOut" }}
        className="absolute -top-4 -right-4 bg-orange rounded-xl p-4 shadow-xl"
      >
        <Clock className="w-5 h-5 text-white mb-1" />
        <p className="font-black text-white text-sm leading-none">24h</p>
        <p className="text-white/80 text-xs mt-0.5">Urgências</p>
      </motion.div>
    </motion.div>
  );
}
