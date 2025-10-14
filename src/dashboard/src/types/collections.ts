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
  | 'usuarios';

// Collection metadata for UI
export interface CollectionMeta {
  name: CollectionName;
  label: string;
  icon: string;
  description: string;
}

export const COLLECTIONS: CollectionMeta[] = [
  { name: 'candidatos', label: 'Candidatos', icon: 'UserPlus', description: 'Currículos e candidatos' },
  { name: 'entrevistas', label: 'Entrevistas', icon: 'MessageSquare', description: 'Entrevistas realizadas' },
  { name: 'funcionarios', label: 'Funcionários', icon: 'Users', description: 'Guardiões contratados' },
  { name: 'assistidos', label: 'Assistidos', icon: 'Heart', description: 'Pacientes assistidos' },
  { name: 'relatorios', label: 'Relatórios', icon: 'FileText', description: 'Relatórios diários' },
  { name: 'interacoes_whatsapp', label: 'WhatsApp', icon: 'MessageCircle', description: 'Histórico WhatsApp' },
  { name: 'expectativas', label: 'Expectativas', icon: 'Target', description: 'Definições de expectativas' },
  { name: 'registros_expectativas', label: 'Registros', icon: 'CheckSquare', description: 'Cumprimento de expectativas' },
  { name: 'comportamento_guardiao', label: 'Comportamento', icon: 'TrendingUp', description: 'Score de comportamento' },
  { name: 'analises_matching', label: 'Matching', icon: 'GitMerge', description: 'Análises de matching' },
  { name: 'metricas_dashboard', label: 'Métricas', icon: 'BarChart', description: 'Métricas agregadas' },
  { name: 'insights_ia', label: 'Insights IA', icon: 'Lightbulb', description: 'Insights proativos' },
  { name: 'conversas_chat', label: 'Chat IA', icon: 'Bot', description: 'Conversas com IA' },
  { name: 'notificacoes', label: 'Notificações', icon: 'Bell', description: 'Notificações do sistema' },
  { name: 'fila_aprovacoes', label: 'Aprovações', icon: 'Clock', description: 'Fila de aprovações' },
  { name: 'audit_logs', label: 'Auditoria', icon: 'Shield', description: 'Logs de auditoria' },
  { name: 'usuarios', label: 'Usuários', icon: 'User', description: 'Usuários da plataforma' },
];
