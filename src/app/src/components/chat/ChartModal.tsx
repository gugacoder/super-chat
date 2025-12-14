/**
 * ChartModal - Modal fullscreen para visualização de gráficos
 * Features:
 * - Overlay escuro com gráfico centralizado
 * - Controles de zoom
 * - Download com fallback (tenta fetch, senão abre nova aba)
 * - Usa mesma URL (browser usa cache HTTP)
 * - Fecha com ESC ou clique fora
 */

import { useState, useEffect, useCallback } from 'react'
import { X, ZoomIn, ZoomOut, Download, RotateCcw } from 'lucide-react'

interface ChartModalProps {
  isOpen: boolean
  onClose: () => void
  src: string
  alt?: string
}

export function ChartModal({
  isOpen,
  onClose,
  src,
  alt,
}: ChartModalProps) {
  const [zoom, setZoom] = useState(100)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  const [isDownloading, setIsDownloading] = useState(false)

  // Reset state quando abrir
  useEffect(() => {
    if (isOpen) {
      setZoom(100)
      setIsLoading(true)
      setHasError(false)
    }
  }, [isOpen, src])

  // Fechar com ESC
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [isOpen, onClose])

  // Prevenir scroll do body quando modal aberto
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const handleZoomIn = useCallback(() => {
    setZoom((prev) => Math.min(prev + 25, 300))
  }, [])

  const handleZoomOut = useCallback(() => {
    setZoom((prev) => Math.max(prev - 25, 25))
  }, [])

  const handleResetZoom = useCallback(() => {
    setZoom(100)
  }, [])

  /**
   * Download com fallback robusto:
   * 1. Tenta fetch com CORS
   * 2. Se falhar, abre em nova aba (usuário pode salvar manualmente)
   */
  const handleDownload = useCallback(async () => {
    const filename = alt
      ? `${alt.replace(/[^a-zA-Z0-9\u00C0-\u024F]/g, '-')}.png`
      : 'grafico.png'

    setIsDownloading(true)

    try {
      // Tentar baixar via fetch
      const response = await fetch(src, { mode: 'cors' })

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
      }

      const blob = await response.blob()

      // Criar link de download
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = filename
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
    } catch (error) {
      console.warn('Download via fetch falhou, abrindo em nova aba:', error)
      // Fallback: abrir em nova aba
      window.open(src, '_blank')
    } finally {
      setIsDownloading(false)
    }
  }, [src, alt])

  const handleBackdropClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === e.currentTarget) {
        onClose()
      }
    },
    [onClose]
  )

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-label={alt || 'Visualização do gráfico'}
    >
      {/* Container do modal */}
      <div className="relative flex flex-col max-w-[95vw] max-h-[95vh] bg-surface-base rounded-lg shadow-2xl overflow-hidden">
        {/* Toolbar */}
        <div className="flex items-center justify-between px-4 py-3 bg-gray-50 dark:bg-surface-elevated border-b border-surface-border">
          {/* Título */}
          <h3 className="text-sm font-medium text-gray-700 dark:text-slate-200 truncate max-w-[200px]">
            {alt || 'Gráfico'}
          </h3>

          {/* Controles de zoom */}
          <div className="flex items-center gap-1">
            <button
              onClick={handleZoomOut}
              disabled={zoom <= 25}
              className="p-2 rounded-lg hover:bg-interactive-hover disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              title="Diminuir zoom"
            >
              <ZoomOut className="w-4 h-4 text-gray-600 dark:text-slate-300" />
            </button>

            <button
              onClick={handleResetZoom}
              className="px-3 py-1.5 text-xs font-medium text-gray-600 dark:text-slate-300 rounded-lg hover:bg-interactive-hover transition-colors min-w-[48px]"
              title="Resetar zoom"
            >
              {zoom}%
            </button>

            <button
              onClick={handleZoomIn}
              disabled={zoom >= 300}
              className="p-2 rounded-lg hover:bg-interactive-hover disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              title="Aumentar zoom"
            >
              <ZoomIn className="w-4 h-4 text-gray-600 dark:text-slate-300" />
            </button>

            <div className="w-px h-5 bg-gray-300 dark:bg-surface-elevated mx-2" />

            <button
              onClick={handleResetZoom}
              className="p-2 rounded-lg hover:bg-interactive-hover transition-colors"
              title="Resetar visualização"
            >
              <RotateCcw className="w-4 h-4 text-gray-600 dark:text-slate-300" />
            </button>

            <button
              onClick={handleDownload}
              disabled={isDownloading}
              className="p-2 rounded-lg hover:bg-interactive-hover disabled:opacity-40 transition-colors"
              title="Baixar gráfico"
            >
              <Download className={`w-4 h-4 text-gray-600 dark:text-slate-300 ${isDownloading ? 'animate-pulse' : ''}`} />
            </button>

            <div className="w-px h-5 bg-gray-300 dark:bg-surface-elevated mx-2" />

            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-semantic-error-bg transition-colors"
              title="Fechar (ESC)"
            >
              <X className="w-4 h-4 text-gray-600 dark:text-slate-300" />
            </button>
          </div>
        </div>

        {/* Área de visualização */}
        <div className="flex-1 overflow-auto p-6 bg-gray-100 dark:bg-surface-subtle flex items-center justify-center min-h-[400px]">
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-surface-subtle">
              <div className="flex flex-col items-center gap-3">
                <div className="w-10 h-10 border-3 border-surface-border border-t-primary dark:border-t-primary-light rounded-full animate-spin" />
                <p className="text-sm text-gray-500 dark:text-slate-400">
                  Carregando gráfico...
                </p>
              </div>
            </div>
          )}

          {hasError ? (
            <div className="flex flex-col items-center gap-3 text-center p-8">
              <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                <X className="w-6 h-6 text-red-600 dark:text-red-400" />
              </div>
              <h4 className="text-lg font-medium text-gray-900 dark:text-slate-100">
                Erro ao carregar gráfico
              </h4>
              <p className="text-sm text-gray-500 dark:text-slate-400 max-w-md">
                Não foi possível carregar a imagem. Tente abrir em uma nova aba.
              </p>
              <a
                href={src}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-primary dark:text-primary-light underline hover:opacity-80"
              >
                Abrir em nova aba
              </a>
            </div>
          ) : (
            <img
              src={src}
              alt={alt || 'Gráfico'}
              style={{
                width: `${zoom}%`,
                maxWidth: 'none',
                transition: 'width 0.2s ease-out',
              }}
              className="rounded-lg shadow-lg"
              onLoad={() => setIsLoading(false)}
              onError={() => {
                setIsLoading(false)
                setHasError(true)
              }}
            />
          )}
        </div>

        {/* Dica de atalho */}
        <div className="px-4 py-2 bg-gray-50 dark:bg-surface-elevated border-t border-surface-border text-center">
          <p className="text-xs text-gray-400 dark:text-slate-500">
            Pressione{' '}
            <kbd className="px-1.5 py-0.5 bg-gray-200 dark:bg-surface-muted rounded text-[10px] font-mono">
              ESC
            </kbd>{' '}
            para fechar
          </p>
        </div>
      </div>
    </div>
  )
}
