/**
 * Docs Service - Cliente HTTP para API de documentação LYT
 *
 * Aligned with n8n workflow (wokflows/docs.json) response formats
 * All responses follow: { code: 200, data: T } or { code: 4XX, message: string }
 *
 * Cache Strategy: stale-while-revalidate
 * - Se tem cache válido, retorna imediatamente
 * - Dispara fetch em background
 * - Atualiza cache quando recebe resposta
 * - Cache expira em 7 dias
 */

import type {
  DocsConfig,
  TreeNode,
  Tag,
  DocFile,
  ContentResponse,
  ResolveResponse,
  SearchResult,
  ApiResponse,
  DocFrontmatter,
} from '@/types/docs'

// Usa proxy local para evitar problemas de CORS
const API_BASE = '/api/1/docs'

// Cache configuration
const CACHE_PREFIX = 'superchat:docs:cache:'
const CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000 // 7 dias

interface CacheEntry<T> {
  data: T
  timestamp: number
}

/**
 * Salva item no cache
 */
function setCache<T>(key: string, data: T): void {
  try {
    const entry: CacheEntry<T> = { data, timestamp: Date.now() }
    localStorage.setItem(CACHE_PREFIX + key, JSON.stringify(entry))
  } catch {
    // localStorage cheio ou indisponível
  }
}

/**
 * Recupera item do cache (retorna null se expirado ou inexistente)
 */
function getCache<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(CACHE_PREFIX + key)
    if (!raw) return null

    const entry: CacheEntry<T> = JSON.parse(raw)
    const age = Date.now() - entry.timestamp

    if (age > CACHE_TTL_MS) {
      localStorage.removeItem(CACHE_PREFIX + key)
      return null
    }

    return entry.data
  } catch {
    return null
  }
}

/**
 * Gera chave de cache para um documento
 */
function docCacheKey(folder: string, filename: string): string {
  return `doc:${folder}:${filename}`
}

/**
 * Helper to handle API responses with standard format
 */
async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ message: 'Request failed' }))
    throw new Error(errorData.message || `HTTP ${response.status}`)
  }

  const result: ApiResponse<T> = await response.json()

  if (result.code >= 400) {
    throw new Error(result.message || `API error ${result.code}`)
  }

  if (result.data === undefined) {
    throw new Error('Invalid API response: missing data')
  }

  return result.data
}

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
 * Busca árvore de documentos hierárquica
 */
export async function getDocsTree(): Promise<TreeNode[]> {
  const response = await fetch(`${API_BASE}/tree`, {
    credentials: 'include',
  })
  return handleResponse<TreeNode[]>(response)
}

/**
 * Busca lista de tags disponíveis
 */
export async function getDocsTags(): Promise<Tag[]> {
  const response = await fetch(`${API_BASE}/tags`, {
    credentials: 'include',
  })
  return handleResponse<Tag[]>(response)
}

/**
 * Extrai frontmatter YAML de um conteúdo markdown
 */
function parseFrontmatter(content: string): { frontmatter: DocFrontmatter; body: string } {
  const frontmatterRegex = /^---\s*\n([\s\S]*?)\n---\s*\n?/
  const match = content.match(frontmatterRegex)

  if (!match) {
    return { frontmatter: {}, body: content }
  }

  const frontmatterStr = match[1]
  const body = content.slice(match[0].length)

  // Parse simples de YAML (apenas key: value e arrays)
  const frontmatter: DocFrontmatter = {}

  for (const line of frontmatterStr.split('\n')) {
    const colonIndex = line.indexOf(':')
    if (colonIndex === -1) continue

    const key = line.slice(0, colonIndex).trim()
    let value = line.slice(colonIndex + 1).trim()

    // Remove aspas
    if ((value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1)
    }

    // Parse array inline [tag1, tag2]
    if (value.startsWith('[') && value.endsWith(']')) {
      const arrayContent = value.slice(1, -1)
      frontmatter[key] = arrayContent
        .split(',')
        .map(item => item.trim().replace(/^["']|["']$/g, ''))
        .filter(Boolean)
    } else {
      frontmatter[key] = value
    }
  }

  return { frontmatter, body }
}

/**
 * Extrai links [[NomeArquivo]] do conteúdo
 */
function extractLinks(content: string): string[] {
  const linkRegex = /\[\[([^\]]+)\]\]/g
  const links: string[] = []
  let match

  while ((match = linkRegex.exec(content)) !== null) {
    links.push(match[1])
  }

  return [...new Set(links)] // Remove duplicatas
}

/**
 * Busca documento da API e processa
 */
async function fetchDocFromApi(folder: string, filename: string): Promise<DocFile> {
  const params = new URLSearchParams({ folder, filename })
  const response = await fetch(`${API_BASE}/content?${params}`, {
    credentials: 'include',
  })

  const data = await handleResponse<ContentResponse>(response)

  const { frontmatter, body } = parseFrontmatter(data.content)
  const links = extractLinks(body)

  return {
    folder,
    filename,
    content: body,
    frontmatter,
    links,
  }
}

/**
 * Busca conteúdo de um arquivo markdown com cache stale-while-revalidate
 *
 * @param folder Pasta do documento
 * @param filename Nome do arquivo
 * @param onUpdate Callback chamado quando versão atualizada chega (background refresh)
 * @returns DocFile do cache (se disponível) ou da API
 */
export async function getDocsFile(
  folder: string,
  filename: string,
  onUpdate?: (doc: DocFile) => void
): Promise<DocFile> {
  const cacheKey = docCacheKey(folder, filename)
  const cached = getCache<DocFile>(cacheKey)

  if (cached) {
    // Cache hit: retorna imediatamente e atualiza em background
    fetchDocFromApi(folder, filename)
      .then(freshDoc => {
        setCache(cacheKey, freshDoc)
        if (onUpdate && freshDoc.content !== cached.content) {
          onUpdate(freshDoc)
        }
      })
      .catch(() => {
        // Silencioso - já temos cache
      })

    return cached
  }

  // Cache miss: busca da API
  const doc = await fetchDocFromApi(folder, filename)
  setCache(cacheKey, doc)
  return doc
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

  const response = await fetch(`${API_BASE}/resolve?${params}`, {
    credentials: 'include',
  })

  return handleResponse<ResolveResponse>(response)
}

/**
 * Busca full-text nos documentos
 */
export async function searchDocs(query: string, limit = 20): Promise<SearchResult[]> {
  const params = new URLSearchParams({ q: query, limit: String(limit) })
  const response = await fetch(`${API_BASE}/search?${params}`, {
    credentials: 'include',
  })

  return handleResponse<SearchResult[]>(response)
}

/**
 * Extrai título do documento a partir do conteúdo
 */
export function extractTitle(content: unknown, filename: string): string {
  // Garante que content é string antes de usar match
  if (typeof content !== 'string') {
    console.warn('extractTitle: content is not a string', typeof content)
    return filename.replace(/\.md$/, '')
  }

  const titleMatch = content.match(/^#\s+(.+)$/m)
  if (titleMatch) {
    return titleMatch[1].trim()
  }
  // Fallback: usar nome do arquivo sem extensão
  return filename.replace(/\.md$/, '')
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
export function getIconForDoc(folder: string, filename: string): string {
  if (folder === 'regras') return 'scale'
  if (folder === 'tabelas') return 'table'
  if (filename.includes('DRE')) return 'bar-chart-3'
  if (filename.includes('WhatsApp')) return 'message-circle'
  if (filename.includes('Candidato')) return 'user-search'
  if (filename.includes('Funcionário') || filename.includes('RH')) return 'users'
  if (filename.includes('Assistência') || filename.includes('Evolução')) return 'heart-pulse'
  if (filename.includes('Escala')) return 'calendar-clock'
  return 'file-text'
}

/**
 * Extrai pasta e arquivo de um path completo
 * "A/B/README.md" → { folder: "A/B", filename: "README.md" }
 */
export function parsePath(path: string): { folder: string; filename: string } {
  const lastSlash = path.lastIndexOf('/')
  if (lastSlash === -1) {
    return { folder: '', filename: path }
  }
  return {
    folder: path.slice(0, lastSlash),
    filename: path.slice(lastSlash + 1),
  }
}
