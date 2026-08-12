"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Clock, CheckCircle2, AlertTriangle, Loader2 } from "lucide-react";
import { SERVICE_TYPE_LABELS, ISLANDS_CV } from "@/lib/types";
import type { ServiceType, Urgency } from "@/lib/types";

type FormState = {
  nome: string;
  telefone: string;
  email: string;
  tipo_servico: ServiceType | "";
  descricao: string;
  localizacao: string;
  urgencia: Urgency;
};

const INITIAL: FormState = {
  nome: "",
  telefone: "",
  email: "",
  tipo_servico: "",
  descricao: "",
  localizacao: "",
  urgencia: "normal",
};

export default function ContactoPage() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [ref, setRef] = useState("");

  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2389XXXXXXX";

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.tipo_servico) return;

    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/service-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Erro ao enviar o pedido.");
      }

      setRef(data.ref);
      setStatus("success");
      setForm(INITIAL);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Erro inesperado.");
      setStatus("error");
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-navy py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-orange font-semibold text-sm uppercase tracking-widest mb-3">Contacto</p>
            <h1 className="text-4xl font-black text-white mb-4">
              Solicite um Serviço ou Orçamento
            </h1>
            <p className="text-white/70 text-lg leading-relaxed">
              Preencha o formulário e entraremos em contacto em menos de 24 horas. Para urgências, ligue-nos directamente.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Formulário */}
            <div className="lg:col-span-3">
              {status === "success" ? (
                <div className="bg-white rounded-2xl p-10 border border-gray-100 text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8 text-green-600" />
                  </div>
                  <h2 className="text-2xl font-black text-navy mb-2">Pedido enviado!</h2>
                  <p className="text-gray-600 mb-4">
                    Recebemos o seu pedido. Entraremos em contacto em menos de 24 horas.
                  </p>
                  {ref && (
                    <div className="bg-gray-50 rounded-xl p-4 mb-6">
                      <p className="text-sm text-gray-500">Referência do seu pedido</p>
                      <p className="font-mono font-bold text-navy text-lg">{ref}</p>
                    </div>
                  )}
                  <button
                    onClick={() => setStatus("idle")}
                    className="bg-navy hover:bg-navy-dark text-white font-bold px-6 py-3 rounded-xl transition-colors"
                  >
                    Fazer outro pedido
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 border border-gray-100 space-y-5">
                  <h2 className="text-xl font-black text-navy">Formulário de Solicitação</h2>

                  {status === "error" && (
                    <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                      <p className="text-red-700 text-sm">{errorMsg}</p>
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Nome completo *
                      </label>
                      <input
                        type="text"
                        name="nome"
                        value={form.nome}
                        onChange={handleChange}
                        required
                        placeholder="O seu nome"
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-navy/30 focus:border-navy"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Telefone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        name="telefone"
                        value={form.telefone}
                        onChange={handleChange}
                        required
                        placeholder="+238 9XX XXX XXX"
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-navy/30 focus:border-navy"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Email (opcional)
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="email@exemplo.com"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-navy/30 focus:border-navy"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Tipo de serviço *
                      </label>
                      <select
                        name="tipo_servico"
                        value={form.tipo_servico}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-navy/30 focus:border-navy bg-white"
                      >
                        <option value="">Selecionar...</option>
                        {(Object.entries(SERVICE_TYPE_LABELS) as [ServiceType, string][]).map(
                          ([value, label]) => (
                            <option key={value} value={value}>
                              {label}
                            </option>
                          )
                        )}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Urgência *
                      </label>
                      <select
                        name="urgencia"
                        value={form.urgencia}
                        onChange={handleChange}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-navy/30 focus:border-navy bg-white"
                      >
                        <option value="normal">Normal (até 48h)</option>
                        <option value="urgente">Urgente (até 24h)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Localização *
                    </label>
                    <select
                      name="localizacao"
                      value={form.localizacao}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-navy/30 focus:border-navy bg-white"
                    >
                      <option value="">Selecionar ilha...</option>
                      {ISLANDS_CV.map((island) => (
                        <option key={island} value={island}>
                          {island}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Descrição do pedido *
                    </label>
                    <textarea
                      name="descricao"
                      value={form.descricao}
                      onChange={handleChange}
                      required
                      rows={4}
                      placeholder="Descreva o que precisa. Quanto mais detalhe, melhor poderemos ajudar."
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-navy/30 focus:border-navy resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full bg-orange hover:bg-orange-dark disabled:bg-orange/60 text-white font-bold py-4 rounded-xl transition-colors flex items-center justify-center gap-2"
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        A enviar...
                      </>
                    ) : (
                      "Enviar Pedido"
                    )}
                  </button>

                  <p className="text-xs text-gray-400 text-center">
                    Ao enviar, os seus dados são usados exclusivamente para responder ao seu pedido.
                  </p>
                </form>
              )}
            </div>

            {/* Info de contacto */}
            <div className="lg:col-span-2 space-y-5">
              {/* Contacto directo */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <h3 className="font-bold text-navy mb-4">Contacto Directo</h3>
                <div className="space-y-4">
                  <a
                    href={`tel:+${whatsapp}`}
                    className="flex items-center gap-3 group"
                  >
                    <div className="w-10 h-10 bg-navy/10 group-hover:bg-navy rounded-xl flex items-center justify-center transition-colors">
                      <Phone className="w-5 h-5 text-navy group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Telefone</p>
                      <p className="font-semibold text-navy text-sm">+{whatsapp}</p>
                    </div>
                  </a>
                  <a
                    href="mailto:geral@eletrofortes.cv"
                    className="flex items-center gap-3 group"
                  >
                    <div className="w-10 h-10 bg-navy/10 group-hover:bg-navy rounded-xl flex items-center justify-center transition-colors">
                      <Mail className="w-5 h-5 text-navy group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Email</p>
                      <p className="font-semibold text-navy text-sm">geral@eletrofortes.cv</p>
                    </div>
                  </a>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-navy/10 rounded-xl flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-navy" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Morada</p>
                      <p className="font-semibold text-navy text-sm">Praia, Santiago<br />Cabo Verde</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-navy/10 rounded-xl flex items-center justify-center">
                      <Clock className="w-5 h-5 text-navy" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Horário</p>
                      <p className="font-semibold text-navy text-sm">
                        Seg–Sex: 08h–18h<br />Sábado: 08h–13h
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp */}
              <a
                href={`https://wa.me/${whatsapp}?text=${encodeURIComponent("Olá! Gostaria de solicitar um serviço da Eletro Fortes.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-[#25D366] hover:bg-[#1ebe5a] text-white rounded-2xl p-5 transition-colors"
              >
                <svg className="w-8 h-8 fill-current shrink-0" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.117 1.526 5.845L0 24l6.345-1.487A11.953 11.953 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.891 0-3.655-.506-5.178-1.39l-.372-.22-3.867.906.945-3.754-.242-.386A9.958 9.958 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
                </svg>
                <div>
                  <p className="font-bold">Falar no WhatsApp</p>
                  <p className="text-white/80 text-sm">Resposta imediata durante o horário de trabalho</p>
                </div>
              </a>

              {/* Urgências */}
              <div className="bg-red-50 border border-red-100 rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="w-5 h-5 text-red-500" />
                  <p className="font-bold text-red-700">Urgências elétricas</p>
                </div>
                <p className="text-red-600 text-sm">
                  Para avarias urgentes fora do horário, ligue diretamente ou envie mensagem no WhatsApp. Respondemos o mais rapidamente possível.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
