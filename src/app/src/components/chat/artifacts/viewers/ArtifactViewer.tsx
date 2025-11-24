/**
 * ArtifactViewer - Roteador de viewers por mimetype
 * Seleciona o viewer apropriado baseado no tipo do artifact
 */

import { ContentBlock } from '@/types/streaming'
import { TextViewer } from './TextViewer'
import { ImageViewer } from './ImageViewer'
import { CSVViewer } from './CSVViewer'
import { HTMLViewer } from './HTMLViewer'
import { FileQuestion } from 'lucide-react'

interface ArtifactViewerProps {
  artifact: ContentBlock
}

export function ArtifactViewer({ artifact }: ArtifactViewerProps) {
  if (!artifact.metadata) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center">
        <FileQuestion className="w-12 h-12 text-gray-400 dark:text-slate-500 mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-100 mb-2">
          Artifact sem metadata
        </h3>
        <p className="text-sm text-gray-600 dark:text-slate-400">
          O artifact não contém informações de tipo.
        </p>
      </div>
    )
  }

  const { mimetype } = artifact.metadata

  // Text viewers
  if (mimetype === 'text/plain' || mimetype === 'text/markdown') {
    return <TextViewer artifact={artifact} />
  }

  // CSV viewer
  if (mimetype === 'text/csv') {
    return <CSVViewer artifact={artifact} />
  }

  // Image viewers
  if (mimetype.startsWith('image/')) {
    return <ImageViewer artifact={artifact} />
  }

  // PDF viewer (placeholder)
  if (mimetype === 'application/pdf') {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center">
        <FileQuestion className="w-12 h-12 text-gray-400 dark:text-slate-500 mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-100 mb-2">
          Visualizador de PDF em desenvolvimento
        </h3>
        <p className="text-sm text-gray-600 dark:text-slate-400 mb-4">
          {artifact.metadata.filename}
        </p>
        {(artifact.href || artifact.text) && (
          <a
            href={artifact.href || artifact.text}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-primary dark:text-primary-light underline hover:opacity-80"
          >
            Abrir PDF em nova aba
          </a>
        )}
      </div>
    )
  }

  // HTML viewer
  if (mimetype === 'text/html') {
    return <HTMLViewer artifact={artifact} />
  }

  // Tipo não suportado
  return (
    <div className="flex flex-col items-center justify-center h-full p-8 text-center">
      <FileQuestion className="w-12 h-12 text-gray-400 dark:text-slate-500 mb-4" />
      <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-100 mb-2">
        Tipo de arquivo não suportado
      </h3>
      <p className="text-sm text-gray-600 dark:text-slate-400 mb-1">
        {artifact.metadata.filename}
      </p>
      <p className="text-xs text-gray-500 dark:text-slate-500">
        MIME type: {mimetype}
      </p>
    </div>
  )
}
