/**
 * Camada de acesso a dados mockados
 *
 * Este módulo fornece uma interface unificada para acessar dados mockados estáticos.
 * Todos os dados são carregados dos arquivos JSON em data/mocks/
 */

import type {
  Curriculo,
  Entrevista,
  Funcionario,
  Assistido,
  Relatorio,
  FilterParams,
} from '@/data/schemas/types'

// Importar JSON estáticos
import curriculosData from '@/data/mocks/curriculos.json'
import entrevistasData from '@/data/mocks/entrevistas.json'
import funcionariosData from '@/data/mocks/funcionarios.json'
import assistidosData from '@/data/mocks/assistidos.json'
import relatoriosData from '@/data/mocks/relatorios.json'

// =============================================================================
// TIPOS INTERNOS
// =============================================================================

type DataMap = {
  curriculos: Curriculo[]
  entrevistas: Entrevista[]
  funcionarios: Funcionario[]
  assistidos: Assistido[]
  relatorios: Relatorio[]
}

// Garantir tipagem correta
const dataStore: DataMap = {
  curriculos: curriculosData as Curriculo[],
  entrevistas: entrevistasData as Entrevista[],
  funcionarios: funcionariosData as Funcionario[],
  assistidos: assistidosData as Assistido[],
  relatorios: relatoriosData as Relatorio[],
}

// =============================================================================
// FUNÇÕES DE ACESSO BÁSICO
// =============================================================================

/**
 * Retorna todos os currículos
 */
export function getCurriculos(): Curriculo[] {
  return [...dataStore.curriculos]
}

/**
 * Retorna currículo por ID
 */
export function getCurriculoById(id: number): Curriculo | undefined {
  return dataStore.curriculos.find((c) => c.id === id)
}

/**
 * Retorna todas as entrevistas
 */
export function getEntrevistas(): Entrevista[] {
  return [...dataStore.entrevistas]
}

/**
 * Retorna entrevista por ID
 */
export function getEntrevistaById(id: number): Entrevista | undefined {
  return dataStore.entrevistas.find((e) => e.id === id)
}

/**
 * Retorna entrevista por candidato ID
 */
export function getEntrevistaByCandidatoId(candidatoId: number): Entrevista | undefined {
  return dataStore.entrevistas.find((e) => e.candidato_id === candidatoId)
}

/**
 * Retorna todos os funcionários
 */
export function getFuncionarios(): Funcionario[] {
  return [...dataStore.funcionarios]
}

/**
 * Retorna funcionário por ID
 */
export function getFuncionarioById(id: number): Funcionario | undefined {
  return dataStore.funcionarios.find((f) => f.id === id)
}

/**
 * Retorna todos os assistidos
 */
export function getAssistidos(): Assistido[] {
  return [...dataStore.assistidos]
}

/**
 * Retorna assistido por ID
 */
export function getAssistidoById(id: number): Assistido | undefined {
  return dataStore.assistidos.find((a) => a.id === id)
}

/**
 * Retorna todos os relatórios
 */
export function getRelatorios(): Relatorio[] {
  return [...dataStore.relatorios]
}

/**
 * Retorna relatório por ID
 */
export function getRelatorioById(id: number): Relatorio | undefined {
  return dataStore.relatorios.find((r) => r.id === id)
}

// =============================================================================
// FUNÇÕES DE FILTRAGEM
// =============================================================================

/**
 * Filtra currículos com base em parâmetros
 */
export function filterCurriculos(filters: FilterParams = {}): Curriculo[] {
  let results = getCurriculos()

  if (filters.search) {
    const search = filters.search.toLowerCase()
    results = results.filter(
      (c) =>
        c.nome.toLowerCase().includes(search) ||
        c.cpf.includes(search) ||
        c.email.toLowerCase().includes(search) ||
        c.telefone.includes(search)
    )
  }

  if (filters.status) {
    results = results.filter((c) => c.status === filters.status)
  }

  if (filters.region) {
    results = results.filter((c) => c.regiao === filters.region)
  }

  return results
}

/**
 * Filtra funcionários com base em parâmetros
 */
export function filterFuncionarios(filters: FilterParams = {}): Funcionario[] {
  let results = getFuncionarios()

  if (filters.search) {
    const search = filters.search.toLowerCase()
    results = results.filter(
      (f) =>
        f.nome.toLowerCase().includes(search) ||
        f.cpf.includes(search) ||
        f.email.toLowerCase().includes(search) ||
        f.cargo.toLowerCase().includes(search)
    )
  }

  if (filters.status) {
    results = results.filter((f) => f.status === filters.status)
  }

  return results
}

/**
 * Filtra assistidos com base em parâmetros
 */
export function filterAssistidos(filters: FilterParams = {}): Assistido[] {
  let results = getAssistidos()

  if (filters.search) {
    const search = filters.search.toLowerCase()
    results = results.filter((a) => a.nome.toLowerCase().includes(search))
  }

  if (filters.status) {
    results = results.filter((a) => a.status === filters.status)
  }

  if (filters.region) {
    results = results.filter((a) => a.endereco.regiao === filters.region)
  }

  return results
}

// =============================================================================
// ESTATÍSTICAS E AGREGAÇÕES
// =============================================================================

/**
 * Retorna estatísticas gerais dos currículos
 */
export function getCurriculosStats() {
  const curriculos = getCurriculos()
  return {
    total: curriculos.length,
    novos: curriculos.filter((c) => c.status === 'novo').length,
    em_analise: curriculos.filter((c) => c.status === 'em_analise').length,
    aprovados: curriculos.filter((c) => c.status === 'aprovado').length,
    contratados: curriculos.filter((c) => c.status === 'contratado').length,
    por_regiao: countByRegion(curriculos.map((c) => c.regiao)),
  }
}

/**
 * Retorna estatísticas gerais das entrevistas
 */
export function getEntrevistasStats() {
  const entrevistas = getEntrevistas()
  return {
    total: entrevistas.length,
    realizadas: entrevistas.filter((e) => e.status === 'realizada').length,
    agendadas: entrevistas.filter((e) => e.status === 'agendada').length,
    nao_compareceu: entrevistas.filter((e) => e.status === 'nao_compareceu').length,
    canceladas: entrevistas.filter((e) => e.status === 'cancelada').length,
    taxa_no_show:
      entrevistas.filter((e) => e.status === 'nao_compareceu').length / entrevistas.length,
  }
}

/**
 * Retorna estatísticas gerais dos funcionários
 */
export function getFuncionariosStats() {
  const funcionarios = getFuncionarios()
  return {
    total: funcionarios.length,
    ativos: funcionarios.filter((f) => f.status === 'ativo').length,
    inativos: funcionarios.filter((f) => f.status === 'inativo').length,
    ferias: funcionarios.filter((f) => f.status === 'ferias').length,
    licenca: funcionarios.filter((f) => f.status === 'licenca').length,
    afastados: funcionarios.filter((f) => f.status === 'afastado').length,
  }
}

/**
 * Retorna estatísticas gerais dos assistidos
 */
export function getAssistidosStats() {
  const assistidos = getAssistidos()
  return {
    total: assistidos.length,
    ativos: assistidos.filter((a) => a.status === 'ativo').length,
    aguardando_cuidador: assistidos.filter((a) => a.status === 'aguardando_cuidador').length,
    inativos: assistidos.filter((a) => a.status === 'inativo').length,
    por_regiao: countByRegion(assistidos.map((a) => a.endereco.regiao)),
  }
}

// =============================================================================
// FUNÇÕES AUXILIARES
// =============================================================================

function countByRegion(regioes: string[]): Record<string, number> {
  return regioes.reduce(
    (acc, regiao) => {
      acc[regiao] = (acc[regiao] || 0) + 1
      return acc
    },
    {} as Record<string, number>
  )
}

/**
 * Simula delay de API para demos mais realistas
 */
export async function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/**
 * Wrapper para simular chamada assíncrona
 */
export async function fetchWithDelay<T>(
  dataFn: () => T,
  delayMs: number = 500
): Promise<T> {
  await delay(delayMs)
  return dataFn()
}

// =============================================================================
// API GENÉRICA
// =============================================================================

/**
 * Acesso genérico a qualquer recurso
 */
export function getAll<K extends keyof DataMap>(resource: K): DataMap[K] {
  return [...dataStore[resource]]
}

/**
 * Busca por ID em qualquer recurso
 */
export function getById<K extends keyof DataMap>(
  resource: K,
  id: number
): DataMap[K][number] | undefined {
  return dataStore[resource].find((item: any) => item.id === id) as
    | DataMap[K][number]
    | undefined
}

// =============================================================================
// EXPORTAÇÕES DE CONVENIÊNCIA
// =============================================================================

export const dataAccess = {
  // Curriculos
  getCurriculos,
  getCurriculoById,
  filterCurriculos,
  getCurriculosStats,

  // Entrevistas
  getEntrevistas,
  getEntrevistaById,
  getEntrevistaByCandidatoId,
  getEntrevistasStats,

  // Funcionarios
  getFuncionarios,
  getFuncionarioById,
  filterFuncionarios,
  getFuncionariosStats,

  // Assistidos
  getAssistidos,
  getAssistidoById,
  filterAssistidos,
  getAssistidosStats,

  // Relatórios
  getRelatorios,
  getRelatorioById,

  // Genéricos
  getAll,
  getById,

  // Utilitários
  delay,
  fetchWithDelay,
}

export default dataAccess
