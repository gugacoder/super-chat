/**
 * ImageViewer - Visualizador para image/*
 * Exibe imagens com zoom e download
 */

import { ContentBlock } from '@/types/streaming'
import { useState } from 'react'
import { ZoomIn, ZoomOut, Download, AlertTriangle } from 'lucide-react'
import { saveAs } from 'file-saver'

interface ImageViewerProps {
  artifact: ContentBlock
}

export function ImageViewer({ artifact }: ImageViewerProps) {
  const { metadata, text, href } = artifact
  const [zoom, setZoom] = useState(100)
  const [hasError, setHasError] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  if (!metadata) {
    return (
      <div className="p-4 text-center text-gray-500 dark:text-slate-400">
        Artifact sem metadata
      </div>
    )
  }

  // Detectar se é SVG inline (mimetype + texto inline ao invés de href)
  const isSvgInline = metadata.mimetype === 'image/svg+xml' && !href && text

  // URL da imagem (href ou data URL do text)
  const imageUrl = href || text

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 25, 200))
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 25, 50))
  const handleResetZoom = () => setZoom(100)

  const handleDownload = async () => {
    try {
      if (href) {
        // URL externa - fazer fetch e salvar
        const response = await fetch(href)
        const blob = await response.blob()
        saveAs(blob, metadata.filename)
      } else if (isSvgInline) {
        // SVG inline - salvar texto como blob
        const blob = new Blob([text!], { type: 'image/svg+xml' })
        saveAs(blob, metadata.filename)
      } else if (text && text.startsWith('data:')) {
        // Data URL - converter para blob
        const response = await fetch(text)
        const blob = await response.blob()
        saveAs(blob, metadata.filename)
      }
    } catch (error) {
      console.error('Erro ao baixar imagem:', error)
    }
  }

  if (hasError) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center">
        <AlertTriangle className="w-12 h-12 text-yellow-600 dark:text-yellow-400 mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-100 mb-2">
          Erro ao carregar imagem
        </h3>
        <p className="text-sm text-gray-600 dark:text-slate-400 mb-4">
          {metadata.filename}
        </p>
        {imageUrl && (
          <a
            href={imageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-primary dark:text-primary-light underline hover:opacity-80"
          >
            Tentar abrir em nova aba
          </a>
        )}
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full bg-gray-50 dark:bg-slate-950">
      {/* Toolbar de controles */}
      <div className="flex-shrink-0 flex items-center justify-between px-4 py-2 bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-700">
        <div className="flex items-center gap-2">
          <button
            onClick={handleZoomOut}
            disabled={zoom <= 50}
            className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed"
            title="Diminuir zoom"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            onClick={handleResetZoom}
            className="px-2 py-1 text-xs font-medium rounded hover:bg-gray-100 dark:hover:bg-slate-800"
            title="Resetar zoom"
          >
            {zoom}%
          </button>
          <button
            onClick={handleZoomIn}
            disabled={zoom >= 200}
            className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed"
            title="Aumentar zoom"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
        </div>
        <button
          onClick={handleDownload}
          className="flex items-center gap-1.5 px-2 py-1.5 text-xs font-medium rounded hover:bg-gray-100 dark:hover:bg-slate-800"
          title="Baixar imagem"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Baixar</span>
        </button>
      </div>

      {/* Área de visualização */}
      <div className="flex-1 overflow-auto flex items-center justify-center p-4">
        {isSvgInline ? (
          // SVG inline - renderizar diretamente no HTML
          <div
            style={{ width: `${zoom}%` }}
            className="flex items-center justify-center max-w-none transition-all duration-200"
            dangerouslySetInnerHTML={{ __html: text! }}
          />
        ) : (
          // Imagens normais (PNG, JPEG, SVG via URL, etc)
          <>
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-gray-300 dark:border-slate-600 border-t-primary dark:border-t-primary-light rounded-full animate-spin" />
              </div>
            )}
            <img
              src={imageUrl}
              alt={metadata.title}
              style={{ width: `${zoom}%` }}
              className="max-w-none rounded shadow-lg transition-all duration-200 block mx-auto"
              onLoad={() => setIsLoading(false)}
              onError={() => {
                setIsLoading(false)
                setHasError(true)
              }}
            />
          </>
        )}
      </div>
    </div>
  )
}
