// Generic collection document with MongoDB _id
export interface BaseDocument {
  _id: string;
  created_at?: string;
  updated_at?: string;
}

// Candidatos
export interface Candidato extends BaseDocument {
  nome: string;
  telefone: string;
  email: string;
  cpf?: string;
  data_nascimento?: string;
  endereco?: any;
  experiencia?: any;
  habilidades?: any;
  certificacoes?: any[];
  disponibilidade?: any;
  status?: string;
  convocado?: boolean;
  score_confianca?: number;
  canal_origem?: string;
}

// Entrevistas
export interface Entrevista extends BaseDocument {
  candidato_id: string;
  data_agendada?: string;
  data_realizada?: string;
  tipo?: string;
  entrevistador?: string;
  duracao_minutos?: number;
  status?: string;
  resultado?: string;
  gravacao?: any;
  analise_ia?: any;
  notas_entrevistador?: string;
}

// Funcionários
export interface Funcionario extends BaseDocument {
  candidato_id?: string;
  entrevista_id?: string;
  nome: string;
  matricula?: string;
  telefone: string;
  email?: string;
  data_admissao?: string;
  data_demissao?: string | null;
  status?: string;
  tipo_contrato?: string;
  funcao?: string;
  historico_servicos?: any[];
  metricas?: any;
}

// Assistidos
export interface Assistido extends BaseDocument {
  nome: string;
  idade?: number;
  endereco?: any;
  condicoes_saude?: string[];
  necessidades?: any;
  perfil_comportamental?: any;
  horario_necessario?: string;
  familia_contato?: any;
  status?: string;
}

// Relatórios
export interface Relatorio extends BaseDocument {
  funcionario_id: string;
  assistido_id: string;
  data_plantao: string;
  turno?: string;
  relatorio_original?: string;
  relatorio_humanizado?: any;
  validacao?: any;
  alertas_detectados?: any[];
  enviado?: any;
  status?: string;
}

// ============================================================================
// FINANCIAL COLLECTIONS
// ============================================================================

// Contratos
export interface Contrato extends BaseDocument {
  tenant_id: string;
  assistido_id: string;
  familia: {
    nome: string;
    telefone: string;
    email: string;
  };
  guardiao_id: string;
  valor_mensal: number;
  data_inicio: string;
  data_fim?: string;
  tipo_servico: 'plantao_24h' | 'plantao_12h' | 'escala_12x36';
  status: 'ativo' | 'cancelado' | 'suspenso';
  canal_captacao: string;
  historico_reajustes?: Array<{
    data: string;
    valor_anterior: number;
    valor_novo: number;
    motivo: string;
  }>;
}

// Recebimentos
export interface Recebimento extends BaseDocument {
  tenant_id: string;
  contrato_id: string;
  competencia: string;
  valor: number;
  vencimento: string;
  data_pagamento?: string | null;
  status: 'pago' | 'pendente' | 'atrasado' | 'inadimplente';
  metodo_pagamento?: string;
  dias_atraso: number;
}

// Pagamentos
export interface Pagamento extends BaseDocument {
  tenant_id: string;
  tipo: 'folha_pagamento' | 'imposto' | 'fornecedor' | 'marketing';
  categoria: string;
  beneficiario?: string;
  beneficiario_id?: string;
  valor: number;
  vencimento: string;
  data_pagamento?: string;
  status: 'pago' | 'pendente';
  competencia: string;
  descricao?: string;
}

// Cancelamentos (eventos de churn)
export interface Cancelamento extends BaseDocument {
  tenant_id: string;
  contrato_id: string;
  cliente_nome: string;
  data_cancelamento: string;
  motivo_principal: string;
  detalhes_motivo?: string;
  sinais_anteriores?: Array<{
    tipo: string;
    count?: number;
    descricao?: string;
    ultima_data?: string;
    dias_max?: number;
  }>;
  probabilidade_predita?: number;
  valor_mensal_perdido: number;
  tempo_cliente_meses?: number;
}

// Alertas Financeiros
export interface AlertaFinanceiro extends BaseDocument {
  tenant_id: string;
  tipo: string;
  severidade: 'critical' | 'warning' | 'opportunity';
  categoria: string;
  titulo: string;
  descricao: string;
  acao_sugerida: string;
  impacto_financeiro: number;
  prioridade: number;
  status: 'ativo' | 'resolvido' | 'ignorado';
  entidade_relacionada?: {
    tipo: string;
    id: string;
  };
}

// Oportunidades
export interface Oportunidade extends BaseDocument {
  tenant_id: string;
  tipo: 'upsell' | 'reajuste' | 'matching_otimizado';
  cliente_id: string;
  cliente_nome: string;
  descricao: string;
  valor_potencial_mensal: number;
  valor_reajuste_sugerido?: number;
  percentual_reajuste?: number;
  beneficio_estimado?: string;
  probabilidade_sucesso: number;
  acao_sugerida: string;
  guardiao_atual_id?: string;
  guardiao_sugerido_id?: string;
  status: 'identificada' | 'em_negociacao' | 'fechada' | 'perdida';
}

// Collection name type (for type safety)
export type CollectionName =
  | 'candidatos'
  | 'entrevistas'
  | 'interacoes_whatsapp'
  | 'funcionarios'
  | 'assistidos'
  | 'relatorios'
  | 'expectativas'
  | 'registros_expectativas'
  | 'comportamento_guardiao'
  | 'analises_matching'
  | 'metricas_dashboard'
  | 'insights_ia'
  | 'conversas_chat'
  | 'notificacoes'
  | 'fila_aprovacoes'
  | 'audit_logs'
  | 'usuarios'
  // Financial collections
  | 'contratos'
  | 'recebimentos'
  | 'pagamentos'
  | 'cancelamentos'
  | 'alertas_financeiros'
  | 'oportunidades';

// Collection metadata for UI
export interface CollectionMeta {
  name: CollectionName;
  label: string;
  icon: string;
  description: string;
}

export const COLLECTIONS: CollectionMeta[] = [
  // Core collections
  { name: 'candidatos', label: 'Candidatos', icon: 'UserPlus', description: 'Currículos e candidatos' },
  { name: 'entrevistas', label: 'Entrevistas', icon: 'MessageSquare', description: 'Entrevistas realizadas' },
  { name: 'funcionarios', label: 'Funcionários', icon: 'Users', description: 'Guardiões contratados' },
  { name: 'assistidos', label: 'Assistidos', icon: 'Heart', description: 'Pacientes assistidos' },
  { name: 'relatorios', label: 'Relatórios', icon: 'FileText', description: 'Relatórios diários' },
  { name: 'interacoes_whatsapp', label: 'WhatsApp', icon: 'MessageCircle', description: 'Histórico WhatsApp' },

  // Operations collections
  { name: 'expectativas', label: 'Expectativas', icon: 'Target', description: 'Definições de expectativas' },
  { name: 'registros_expectativas', label: 'Registros', icon: 'CheckSquare', description: 'Cumprimento de expectativas' },
  { name: 'comportamento_guardiao', label: 'Comportamento', icon: 'TrendingUp', description: 'Score de comportamento' },
  { name: 'analises_matching', label: 'Matching', icon: 'GitMerge', description: 'Análises de matching' },

  // Financial collections
  { name: 'contratos', label: 'Contratos', icon: 'FileSignature', description: 'Contratos ativos e cancelados' },
  { name: 'recebimentos', label: 'Recebimentos', icon: 'ArrowDownToLine', description: 'Faturas e pagamentos recebidos' },
  { name: 'pagamentos', label: 'Pagamentos', icon: 'ArrowUpFromLine', description: 'Pagamentos da empresa (folha, fornecedores)' },
  { name: 'cancelamentos', label: 'Cancelamentos', icon: 'XCircle', description: 'Eventos de churn e cancelamentos' },
  { name: 'alertas_financeiros', label: 'Alertas Financeiros', icon: 'AlertTriangle', description: 'Alertas de inadimplência, churn e oportunidades' },
  { name: 'oportunidades', label: 'Oportunidades', icon: 'TrendingUp', description: 'Oportunidades de upsell e reajuste' },

  // System collections
  { name: 'metricas_dashboard', label: 'Métricas', icon: 'BarChart', description: 'Métricas agregadas' },
  { name: 'insights_ia', label: 'Insights IA', icon: 'Lightbulb', description: 'Insights proativos' },
  { name: 'conversas_chat', label: 'Chat IA', icon: 'Bot', description: 'Conversas com IA' },
  { name: 'notificacoes', label: 'Notificações', icon: 'Bell', description: 'Notificações do sistema' },
  { name: 'fila_aprovacoes', label: 'Aprovações', icon: 'Clock', description: 'Fila de aprovações' },
  { name: 'audit_logs', label: 'Auditoria', icon: 'Shield', description: 'Logs de auditoria' },
  { name: 'usuarios', label: 'Usuários', icon: 'User', description: 'Usuários da plataforma' },
];
