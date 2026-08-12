export type ServiceType =
  | "instalacao_residencial"
  | "instalacao_comercial"
  | "manutencao"
  | "avaria_urgencia"
  | "outro";

export type Urgency = "normal" | "urgente";

export type RequestStatus =
  | "novo"
  | "em_contacto"
  | "agendado"
  | "concluido";

export type PortfolioCategory =
  | "instalacao_residencial"
  | "instalacao_comercial"
  | "manutencao_preventiva"
  | "reparacao_avarias"
  | "quadros_electricos"
  | "iluminacao"
  | "paineis_solares"
  | "videovigilancia"
  | "eventos";

export interface ServiceRequest {
  id: string;
  created_at: string;
  nome: string;
  telefone: string;
  email?: string;
  tipo_servico: ServiceType;
  descricao: string;
  localizacao: string;
  urgencia: Urgency;
  foto_url?: string;
  status: RequestStatus;
}

export interface PortfolioItem {
  id: string;
  created_at: string;
  titulo: string;
  categoria: PortfolioCategory;
  localizacao?: string;
  descricao?: string;
  imagem_url: string;
  ordem: number;
}

export const SERVICE_TYPE_LABELS: Record<ServiceType, string> = {
  instalacao_residencial: "Instalação Residencial",
  instalacao_comercial: "Instalação Comercial",
  manutencao: "Manutenção",
  avaria_urgencia: "Avaria / Urgência",
  outro: "Outro",
};

export const PORTFOLIO_CATEGORY_LABELS: Record<PortfolioCategory, string> = {
  instalacao_residencial: "Instalação Residencial",
  instalacao_comercial: "Instalação Comercial",
  manutencao_preventiva: "Manutenção Preventiva",
  reparacao_avarias: "Reparação / Avarias",
  quadros_electricos: "Quadros Elétricos",
  iluminacao: "Iluminação",
  paineis_solares: "Painéis Solares",
  videovigilancia: "Videovigilância",
  eventos: "Eventos",
};

export const ISLANDS_CV = [
  "Santiago",
  "São Vicente",
  "Sal",
  "Boa Vista",
  "Santo Antão",
  "Fogo",
  "Brava",
  "Maio",
  "São Nicolau",
];
