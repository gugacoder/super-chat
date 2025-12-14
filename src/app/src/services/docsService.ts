/**
 * Docs Service - Cliente HTTP para API de documentação LYT
 */

import type {
  DocsConfig,
  MenuData,
  TagsData,
  DocFile,
  ResolveResponse,
  SearchResult,
} from '@/types/docs'

// Usa proxy local para evitar problemas de CORS
const API_BASE = '/api/1/docs'

/**
 * Busca configuração do módulo de docs
 */
export async function getDocsConfig(): Promise<DocsConfig> {
  const response = await fetch(`${API_BASE}/config`)
  if (!response.ok) {
    throw new Error('Failed to fetch docs config')
  }
  return response.json()
}

/**
 * Busca menu de navegação hierárquica
 */
export async function getDocsMenu(): Promise<MenuData> {
  const response = await fetch(`${API_BASE}/menu`)
  if (!response.ok) {
    throw new Error('Failed to fetch docs menu')
  }
  return response.json()
}

/**
 * Busca dados de tags para filtros
 */
export async function getDocsTags(): Promise<TagsData> {
  const response = await fetch(`${API_BASE}/tags`)
  if (!response.ok) {
    throw new Error('Failed to fetch docs tags')
  }
  return response.json()
}

/**
 * Busca conteúdo de um arquivo markdown
 */
export async function getDocsFile(pasta: string, arquivo: string): Promise<DocFile> {
  const params = new URLSearchParams({ pasta, arquivo })
  const response = await fetch(`${API_BASE}/file?${params}`)
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('File not found')
    }
    throw new Error('Failed to fetch docs file')
  }
  return response.json()
}

/**
 * Resolve link [[NomeArquivo]] para o arquivo mais próximo do contexto
 *
 * @param target Nome do arquivo buscado (ex: "README")
 * @param context Caminho do documento atual (ex: "A/B/doc.md") - opcional
 * @returns Resposta com matches ordenados por proximidade
 */
export async function resolveDocsFile(target: string, context?: string): Promise<ResolveResponse> {
  const params = new URLSearchParams({ target })
  if (context) {
    params.set('context', context)
  }

  const response = await fetch(`${API_BASE}/resolve?${params}`)
  if (!response.ok) {
    throw new Error('Failed to resolve docs file')
  }
  return response.json()
}

/**
 * Busca full-text nos documentos
 */
export async function searchDocs(query: string, limit = 20): Promise<{ results: SearchResult[]; total: number }> {
  const params = new URLSearchParams({ q: query, limit: String(limit) })
  const response = await fetch(`${API_BASE}/search?${params}`)
  if (!response.ok) {
    throw new Error('Failed to search docs')
  }
  return response.json()
}

/**
 * Extrai título do documento a partir do conteúdo
 */
export function extractTitle(content: unknown, arquivo: string): string {
  // Garante que content é string antes de usar match
  if (typeof content !== 'string') {
    console.warn('extractTitle: content is not a string', typeof content)
    return arquivo.replace(/\.md$/, '')
  }

  const titleMatch = content.match(/^#\s+(.+)$/m)
  if (titleMatch) {
    return titleMatch[1].trim()
  }
  // Fallback: usar nome do arquivo sem extensão
  return arquivo.replace(/\.md$/, '')
}

/**
 * Extrai o nome do link up (página pai) do frontmatter
 * Formato: up: "[[NomePágina]]"
 */
export function extractUpLink(up: unknown): string | null {
  if (!up || typeof up !== 'string') return null
  const match = up.match(/\[\[([^\]]+)\]\]/)
  return match ? match[1] : null
}

/**
 * Resolve caminho relativo de pasta para ícone lucide-react
 */
export function getIconForDoc(pasta: string, arquivo: string): string {
  if (pasta === 'regras') return 'scale'
  if (pasta === 'tabelas') return 'table'
  if (arquivo.includes('DRE')) return 'bar-chart-3'
  if (arquivo.includes('WhatsApp')) return 'message-circle'
  if (arquivo.includes('Candidato')) return 'user-search'
  if (arquivo.includes('Funcionário') || arquivo.includes('RH')) return 'users'
  if (arquivo.includes('Assistência') || arquivo.includes('Evolução')) return 'heart-pulse'
  if (arquivo.includes('Escala')) return 'calendar-clock'
  return 'file-text'
}
