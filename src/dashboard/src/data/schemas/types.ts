// =============================================================================
// TIPOS BASE
// =============================================================================

export interface Curriculo {
  id: number
  nome: string
  cpf: string
  telefone: string
  email: string
  data_nascimento: string
  idade: number
  genero: 'M' | 'F' | 'Outro'
  regiao: string
  endereco: {
    logradouro: string
    numero: string
    complemento?: string
    bairro: string
    cidade: string
    estado: string
    cep: string
  }
  experiencias: Experiencia[]
  formacoes: Formacao[]
  habilidades: string[]
  disponibilidade: Disponibilidade
  pretensao_salarial: number
  observacoes?: string
  status: 'novo' | 'em_analise' | 'aprovado' | 'reprovado' | 'contratado'
  data_cadastro: string
  ultima_atualizacao: string
}

export interface Experiencia {
  cargo: string
  empresa: string
  periodo_inicio: string
  periodo_fim?: string
  ainda_trabalha: boolean
  descricao: string
  area: string
}

export interface Formacao {
  nivel: 'fundamental' | 'medio' | 'tecnico' | 'superior' | 'pos'
  curso: string
  instituicao: string
  status: 'completo' | 'cursando' | 'incompleto'
  ano_conclusao?: number
}

export interface Disponibilidade {
  periodos: ('manha' | 'tarde' | 'noite' | 'madrugada')[]
  dias_semana: ('seg' | 'ter' | 'qua' | 'qui' | 'sex' | 'sab' | 'dom')[]
  plantao_12h: boolean
  plantao_24h: boolean
}

export interface Entrevista {
  id: number
  candidato_id: number
  candidato_nome: string
  data_entrevista: string
  entrevistador: string
  avaliacao: {
    comunicacao: number // 1-5
    experiencia: number // 1-5
    empatia: number // 1-5
    disponibilidade: number // 1-5
    apresentacao: number // 1-5
  }
  pontos_fortes: string[]
  pontos_atencao: string[]
  observacoes: string
  recomendacao: 'contratar' | 'contratar_reserva' | 'nao_contratar'
  status: 'agendada' | 'realizada' | 'cancelada' | 'nao_compareceu'
  transcricao?: string
}

export interface Funcionario {
  id: number
  nome: string
  cpf: string
  telefone: string
  email: string
  data_nascimento: string
  data_admissao: string
  cargo: string
  setor: string
  status: 'ativo' | 'inativo' | 'ferias' | 'licenca' | 'afastado'
  salario: number
  carga_horaria: number
  banco_horas: number
  assistidos_atendendo: number[]
  historico_atendimentos: HistoricoAtendimento[]
  avaliacoes: AvaliacaoDesempenho[]
  observacoes?: string
}

export interface HistoricoAtendimento {
  assistido_id: number
  assistido_nome: string
  data_inicio: string
  data_fim?: string
  avaliacao_familiar?: number // 1-5
  observacoes?: string
}

export interface AvaliacaoDesempenho {
  data: string
  avaliador: string
  criterios: {
    pontualidade: number // 1-5
    qualidade_atendimento: number // 1-5
    relacionamento: number // 1-5
    proatividade: number // 1-5
  }
  comentarios: string
}

export interface Assistido {
  id: number
  nome: string
  idade: number
  genero: 'M' | 'F'
  condicoes_saude: CondicaoSaude[]
  nivel_dependencia: 'baixa' | 'media' | 'alta' | 'total'
  mobilidade: 'autonomo' | 'auxiliado' | 'cadeira_rodas' | 'acamado'
  cognicao: 'preservada' | 'leve' | 'moderada' | 'severa'
  necessidades_especiais: string[]
  endereco: {
    logradouro: string
    numero: string
    complemento?: string
    bairro: string
    cidade: string
    estado: string
    cep: string
    regiao: string
  }
  contratante_id: number
  funcionario_id?: number
  horarios_atendimento: HorarioAtendimento[]
  status: 'ativo' | 'inativo' | 'aguardando_cuidador' | 'suspenso'
  observacoes?: string
  data_cadastro: string
}

export interface CondicaoSaude {
  tipo: string
  descricao: string
  medicamentos: string[]
  cuidados_especiais: string[]
}

export interface HorarioAtendimento {
  dias_semana: ('seg' | 'ter' | 'qua' | 'qui' | 'sex' | 'sab' | 'dom')[]
  horario_inicio: string
  horario_fim: string
  tipo: 'presencial' | 'plantao_12h' | 'plantao_24h'
}

export interface Contratante {
  id: number
  nome: string
  parentesco: string
  cpf: string
  telefone: string
  email: string
  endereco_cobranca: string
  assistidos: number[]
  forma_pagamento: 'boleto' | 'pix' | 'cartao' | 'transferencia'
  status: 'ativo' | 'inativo' | 'inadimplente'
}

// =============================================================================
// TIPOS PARA RELATÓRIOS
// =============================================================================

export interface Relatorio {
  id: number
  data: string
  funcionario_id: number
  funcionario_nome: string
  assistido_id: number
  assistido_nome: string
  turno: 'manha' | 'tarde' | 'noite'
  conteudo_bruto: string
  conteudo_humanizado?: string
  conteudo_tecnico?: string
  status: 'pendente' | 'processando' | 'aprovado' | 'rejeitado'
  validacao?: {
    aprovado: boolean
    feedback: string
    score_qualidade: number
  }
  tempo_processamento?: number
  criado_em: string
  processado_em?: string
}

export interface RelatorioHumanizacaoResult {
  original: string
  humanizado: string
  tecnico: string
  validacao: {
    aprovado: boolean
    feedback: string
    score: number
  }
  tempo_processamento: number
  timestamp: string
}

// =============================================================================
// TIPOS PARA MATCHING INTELIGENTE
// =============================================================================

export interface MatchingRequest {
  assistido_id?: number
  assistido_nome: string
  idade: number
  regiao: string
  condicoes_saude: string[]
  necessidades_especiais: string[]
  horarios_necessarios: {
    periodo: string
    dias: string[]
  }
  preferencias?: {
    genero?: 'M' | 'F'
    idade_minima?: number
    idade_maxima?: number
    experiencia_minima?: number
  }
}

export interface MatchingResult {
  candidato_id: number
  candidato_nome: string
  candidato_telefone: string
  candidato_foto?: string
  score_total: number
  scores_detalhados: {
    experiencia: { valor: number; peso: number; score: number }
    proximidade: { valor: number; peso: number; score: number }
    disponibilidade: { valor: number; peso: number; score: number }
    formacao: { valor: number; peso: number; score: number }
    avaliacoes: { valor: number; peso: number; score: number }
    especializacao: { valor: number; peso: number; score: number }
  }
  porque_encaixa: string[]
  pontos_atencao: string[]
  distancia_km: number
  disponibilidade_compativel: boolean
  experiencia_anos: number
  curriculo: Curriculo
  entrevista?: Entrevista
}

export interface MatchingPhase {
  phase: 1 | 2 | 3 | 4
  status: 'pending' | 'in_progress' | 'completed'
  data?: unknown
}

// =============================================================================
// TIPOS PARA DASHBOARD ANALÍTICO
// =============================================================================

export interface DashboardMetrics {
  funil_recrutamento: FunilRecrutamento
  kpis_mensais: KPIsMensais
  serie_temporal: SerieTemporal[]
  taxa_no_show: TaxaNoShow
  tempo_medio_contratacao: TempoMedioContratacao
  desempenho_canais: DesempenhoCanal[]
  melhor_horario_entrevista: MelhorHorario
  candidatos_reativar: CandidatoReativar[]
  status_operacional: StatusOperacional
  alertas_inteligentes: AlertaInteligente[]
}

export interface FunilRecrutamento {
  curriculos_recebidos: number
  entrevistas_agendadas: number
  entrevistas_realizadas: number
  aprovados: number
  contratados: number
  taxa_conversao: {
    curriculo_entrevista: number
    entrevista_aprovacao: number
    aprovacao_contratacao: number
    curriculo_contratacao: number
  }
}

export interface KPIsMensais {
  mes_referencia: string
  curriculos_novos: number
  entrevistas_realizadas: number
  contratacoes: number
  desligamentos: number
  funcionarios_ativos: number
  assistidos_ativos: number
  taxa_ocupacao: number
  satisfacao_media: number
}

export interface SerieTemporal {
  data: string
  curriculos: number
  entrevistas: number
  contratacoes: number
  desligamentos: number
}

export interface TaxaNoShow {
  total_agendadas: number
  total_no_show: number
  taxa_percentual: number
  tendencia: 'alta' | 'estavel' | 'baixa'
  por_horario: { horario: string; taxa: number }[]
}

export interface TempoMedioContratacao {
  dias_medio: number
  mais_rapido: number
  mais_lento: number
  mediana: number
}

export interface DesempenhoCanal {
  canal: string
  curriculos: number
  contratados: number
  taxa_conversao: number
  custo_por_contratacao?: number
}

export interface MelhorHorario {
  horario: string
  taxa_comparecimento: number
  total_entrevistas: number
}

export interface CandidatoReativar {
  id: number
  nome: string
  telefone: string
  ultima_interacao: string
  dias_inativo: number
  motivo_inativacao?: string
  score_reativacao: number
}

export interface StatusOperacional {
  vagas_abertas: number
  candidatos_em_processo: number
  entrevistas_proximos_7_dias: number
  funcionarios_ferias: number
  assistidos_sem_cuidador: number
}

export interface AlertaInteligente {
  id: string
  tipo: 'critico' | 'atencao' | 'info'
  categoria: 'recrutamento' | 'operacional' | 'financeiro' | 'qualidade'
  titulo: string
  descricao: string
  data: string
  acionavel: boolean
  acao_sugerida?: string
}

// =============================================================================
// TIPOS PARA RECRUTAMENTO AUTOMATIZADO
// =============================================================================

export interface RecrutamentoFluxo {
  candidato_id: number
  candidato_nome: string
  candidato_telefone: string
  etapa_atual: RecrutamentoEtapa
  historico: RecrutamentoMensagem[]
  dados_coletados: RecrutamentoDadosColetados
  confidence_score: number
  status: 'em_andamento' | 'concluido' | 'cancelado' | 'aguardando'
  proximo_lembrete?: string
}

export type RecrutamentoEtapa =
  | 'confirmacao_inicial'
  | 'dados_pessoais'
  | 'experiencia'
  | 'disponibilidade'
  | 'agendamento_entrevista'
  | 'confirmacao_entrevista'
  | 'lembrete_24h'
  | 'lembrete_1h'
  | 'lembrete_15min'
  | 'pos_entrevista'
  | 'concluido'

export interface RecrutamentoMensagem {
  timestamp: string
  origem: 'bot' | 'candidato'
  conteudo: string
  tipo: 'texto' | 'audio' | 'imagem' | 'documento'
  etapa: RecrutamentoEtapa
}

export interface RecrutamentoDadosColetados {
  nome_completo?: string
  cpf?: string
  telefone: string
  email?: string
  data_nascimento?: string
  endereco?: string
  experiencia_anos?: number
  areas_experiencia?: string[]
  formacao?: string
  disponibilidade_horarios?: string[]
  disponibilidade_dias?: string[]
  pretensao_salarial?: number
  entrevista_agendada?: {
    data: string
    horario: string
    local: string
    entrevistador: string
  }
  confirmacoes_lembrete: {
    confirmou_24h: boolean
    confirmou_1h: boolean
    confirmou_15min: boolean
  }
  compareceu_entrevista?: boolean
}

// =============================================================================
// TIPOS UTILITÁRIOS
// =============================================================================

export interface PaginationParams {
  page: number
  limit: number
  total: number
  pages: number
}

export interface FilterParams {
  search?: string
  status?: string
  dateFrom?: string
  dateTo?: string
  region?: string
  [key: string]: string | undefined
}

export interface ApiResponse<T> {
  success: boolean
  data: T
  error?: string
  pagination?: PaginationParams
}

export type DataResource =
  | 'curriculos'
  | 'entrevistas'
  | 'funcionarios'
  | 'assistidos'
  | 'contratantes'
  | 'relatorios'

// =============================================================================
// TIPOS PARA COMPONENTES
// =============================================================================

export interface BreadcrumbItem {
  label: string
  path: string
}

export interface StatCardProps {
  title: string
  value: string | number
  subtitle?: string
  trend?: {
    value: number
    direction: 'up' | 'down' | 'neutral'
  }
  icon?: React.ReactNode
}

export interface CTAButtonProps {
  label: string
  onClick: () => void
  variant?: 'primary' | 'secondary' | 'outline'
  disabled?: boolean
  loading?: boolean
}
