/**
 * QuickChartImage - Componente para renderizar gráficos de chart services
 *
 * Features:
 * - Suporte para QuickChart.io e chart.codrstudio.dev
 * - Visual de widget/card com borda arredondada
 * - Redimensionável por drag nas bordas (CSS resize)
 * - Largura padrão de 600px
 * - Botão de expandir para modal fullscreen
 * - Loading state com skeleton
 * - Error handling com fallback visual
 * - React.memo para evitar re-renders desnecessários
 * - Confia no cache HTTP do browser (não usa cache manual)
 */

import React, { useState, useCallback } from 'react'
import { AlertTriangle, RefreshCw, Maximize2 } from 'lucide-react'

interface QuickChartImageProps {
  src: string
  alt?: string
  width?: number
  height?: number
  onExpand?: (src: string, alt: string) => void
}

/**
 * Valida se a URL é de um serviço de chart suportado
 */
export function isValidChartUrl(url: string): boolean {
  try {
    const urlObj = new URL(url)
    const isQuickChart =
      urlObj.hostname === 'quickchart.io' && urlObj.pathname.startsWith('/chart')
    const isCodrChart =
      urlObj.hostname === 'chart.codrstudio.dev' &&
      urlObj.pathname.startsWith('/chart')
    return isQuickChart || isCodrChart
  } catch {
    return false
  }
}

/**
 * Extrai dimensões da URL do chart (se especificadas)
 */
function extractDimensions(url: string): { width?: number; height?: number } {
  try {
    const urlObj = new URL(url)
    const width = urlObj.searchParams.get('width')
    const height = urlObj.searchParams.get('height')
    return {
      width: width ? parseInt(width) : undefined,
      height: height ? parseInt(height) : undefined,
    }
  } catch {
    return {}
  }
}

/**
 * Componente de imagem de gráfico com React.memo para evitar re-renders
 * Browser cacheia automaticamente via HTTP cache (304 Not Modified)
 */
export const QuickChartImage = React.memo(function QuickChartImage({
  src,
  alt,
  width,
  height,
  onExpand,
}: QuickChartImageProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  const [retryCount, setRetryCount] = useState(0)
  const [imgSrc, setImgSrc] = useState(src)

  const dimensions = extractDimensions(src)
  // Largura padrão de 600px
  const finalWidth = width || dimensions.width || 600
  const finalHeight = height || dimensions.height || 300

  const handleRetry = useCallback(() => {
    setIsLoading(true)
    setHasError(false)
    setRetryCount((prev) => prev + 1)
    // Adicionar timestamp para forçar reload (bypass cache)
    const url = new URL(src)
    url.searchParams.set('_retry', Date.now().toString())
    setImgSrc(url.toString())
  }, [src])

  const handleExpand = useCallback(() => {
    if (onExpand) {
      onExpand(src, alt || 'Gráfico')
    }
  }, [onExpand, src, alt])

  const handleImageLoad = useCallback(() => {
    setIsLoading(false)
  }, [])

  const handleImageError = useCallback(() => {
    console.error('Erro ao carregar gráfico:', {
      alt,
      src: src.substring(0, 200),
      retryCount,
    })
    setHasError(true)
    setIsLoading(false)
  }, [alt, src, retryCount])

  if (hasError) {
    return (
      <div
        className="flex flex-col items-center gap-3 p-4 my-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl border border-yellow-200 dark:border-yellow-800/40 text-yellow-800 dark:text-yellow-200"
        style={{ width: finalWidth, maxWidth: '100%' }}
      >
        <div className="flex items-start gap-2 w-full">
          <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <div className="text-sm flex-1">
            <strong>Erro ao carregar gráfico</strong>
            <p className="text-xs mt-1 opacity-80">{alt || 'Gráfico'}</p>
            {retryCount > 0 && (
              <p className="text-xs mt-1 opacity-60">Tentativas: {retryCount}</p>
            )}
          </div>
        </div>

        <div className="flex gap-2 w-full">
          <button
            onClick={handleRetry}
            className="flex items-center gap-1 px-3 py-1.5 text-xs bg-yellow-100 dark:bg-yellow-900/40 hover:bg-yellow-200 dark:hover:bg-yellow-900/60 rounded transition-colors"
          >
            <RefreshCw className="w-3 h-3" />
            Tentar novamente
          </button>

          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 px-3 py-1.5 text-xs bg-yellow-100 dark:bg-yellow-900/40 hover:bg-yellow-200 dark:hover:bg-yellow-900/60 rounded transition-colors"
          >
            Abrir em nova aba
          </a>
        </div>
      </div>
    )
  }

  return (
    <div
      className="group relative my-3 bg-surface-base rounded-xl border border-surface-border shadow-sm hover:shadow-md transition-shadow overflow-hidden"
      style={{
        width: finalWidth,
        minWidth: 280,
        maxWidth: '100%',
        resize: 'horizontal',
      }}
    >
      {/* Botão de expandir - aparece on hover */}
      {onExpand && !isLoading && (
        <button
          onClick={handleExpand}
          className="absolute top-2 right-2 z-10 p-2 rounded-lg bg-black/50 hover:bg-black/70 text-white opacity-0 group-hover:opacity-100 transition-opacity"
          title="Expandir gráfico"
          aria-label="Expandir gráfico em tela cheia"
        >
          <Maximize2 className="w-4 h-4" />
        </button>
      )}

      {/* Loading skeleton */}
      {isLoading && (
        <div
          className="flex flex-col items-center justify-center bg-gray-50 dark:bg-surface-elevated"
          style={{ width: '100%', height: finalHeight }}
        >
          <div className="w-8 h-8 border-3 border-surface-border border-t-primary dark:border-t-primary-light rounded-full animate-spin mb-2" />
          <p className="text-xs text-gray-500 dark:text-slate-400">
            Carregando gráfico...
          </p>
        </div>
      )}

      {/* Imagem do gráfico - SEM crossOrigin para evitar problemas de CORS */}
      <img
        src={imgSrc}
        alt={alt || 'Gráfico'}
        className="w-full h-auto block"
        style={{
          display: isLoading ? 'none' : 'block',
        }}
        loading="lazy"
        onLoad={handleImageLoad}
        onError={handleImageError}
      />

      {/* Indicador visual de resize */}
      <div
        className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize opacity-0 group-hover:opacity-60 transition-opacity"
        style={{
          background:
            'linear-gradient(-45deg, transparent 30%, currentColor 30%, currentColor 40%, transparent 40%, transparent 60%, currentColor 60%, currentColor 70%, transparent 70%)',
          color: 'rgba(156, 163, 175, 0.8)',
        }}
        title="Arraste para redimensionar"
      />
    </div>
  )
})
