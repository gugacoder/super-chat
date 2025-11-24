/**
 * ArtifactBadge - Badge inline para artifacts no chat
 * Exibe ícone + título do artifact e abre o painel ao clicar
 */

import { ContentBlock, ArtifactMimeType } from '@/types/streaming'
import {
  FileText,
  FileCode,
  Table,
  Globe,
  FileType,
  Image as ImageIcon,
  File,
  ExternalLink
} from 'lucide-react'

interface ArtifactBadgeProps {
  artifact: ContentBlock
  onClick: (artifactId: string) => void
}

/**
 * Mapeamento de ícones por mimetype
 */
const MIMETYPE_ICONS: Record<ArtifactMimeType, typeof File> = {
  'text/plain': FileText,
  'text/markdown': FileCode,
  'text/csv': Table,
  'text/html': Globe,
  'application/pdf': FileType,
  'image/svg+xml': ImageIcon,
  'image/png': ImageIcon,
  'image/jpeg': ImageIcon,
  'image/webp': ImageIcon,
  'image/gif': ImageIcon,
}

/**
 * Cores por categoria de mimetype
 */
function getMimetypeColor(mimetype: ArtifactMimeType): string {
  if (mimetype.startsWith('image/')) {
    return 'mr-2 text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800'
  }
  if (mimetype === 'text/csv') {
    return 'mr-2 text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
  }
  if (mimetype === 'application/pdf') {
    return 'mr-2 text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800'
  }
  if (mimetype === 'text/html') {
    return 'mr-2 text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800'
  }
  // text/plain, text/markdown
  return 'mr-2 text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800'
}

export function ArtifactBadge({ artifact, onClick }: ArtifactBadgeProps) {
  if (!artifact.metadata) {
    console.warn('ArtifactBadge: artifact sem metadata', artifact)
    return null
  }

  const { id, title, mimetype, size } = artifact.metadata

  if (!id) {
    console.warn('ArtifactBadge: artifact sem id', artifact)
    return null
  }

  const Icon = MIMETYPE_ICONS[mimetype] || File
  const colorClass = getMimetypeColor(mimetype)

  const handleClick = () => {
    console.log('🎯 Clicando em artifact:', { id, title })
    onClick(id)
  }

  // Formatar tamanho do arquivo
  const sizeText = size ? formatFileSize(size) : null

  return (
    <button
      onClick={handleClick}
      className={`
        inline-flex items-center gap-2 px-3 py-2 my-2
        border rounded-lg
        ${colorClass}
        hover:shadow-md
        transition-all duration-200
        group
        max-w-full
      `}
      title={`Clique para visualizar: ${title}`}
    >
      <Icon className="w-5 h-5 flex-shrink-0" />
      <div className="flex flex-col items-start min-w-0 flex-1">
        <span className="text-sm font-medium truncate max-w-full">
          {title}
        </span>
        {sizeText && (
          <span className="text-xs opacity-75">
            {sizeText}
          </span>
        )}
      </div>
      <ExternalLink className="w-4 h-4 flex-shrink-0 opacity-50 group-hover:opacity-100 transition-opacity" />
    </button>
  )
}

/**
 * Formatar tamanho de arquivo em formato legível
 */
function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes'

  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))

  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`
}
