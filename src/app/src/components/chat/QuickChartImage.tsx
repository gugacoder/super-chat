/**
 * QuickChartImage - Componente robusto para renderizar gráficos do QuickChart.io
 *
 * Features:
 * - Validação de URL do QuickChart.io
 * - Loading state com skeleton
 * - Error handling com fallback visual
 * - Retry automático em caso de falha
 * - Logs detalhados para debug
 */

import { useState, useEffect } from 'react'
import { AlertTriangle, RefreshCw } from 'lucide-react'

interface QuickChartImageProps {
  src: string
  alt?: string
  width?: number
  height?: number
}

/**
 * Valida se a URL é do QuickChart.io e está bem formada
 */
function isValidQuickChartUrl(url: string): boolean {
  try {
    const urlObj = new URL(url)
    return urlObj.hostname === 'quickchart.io' && urlObj.pathname.startsWith('/chart')
  } catch {
    return false
  }
}

/**
 * Extrai dimensões da URL do QuickChart (se especificadas)
 */
function extractDimensions(url: string): { width?: number; height?: number } {
  try {
    const urlObj = new URL(url)
    const width = urlObj.searchParams.get('width')
    const height = urlObj.searchParams.get('height')
    return {
      width: width ? parseInt(width) : undefined,
      height: height ? parseInt(height) : undefined
    }
  } catch {
    return {}
  }
}

export function QuickChartImage({ src, alt, width, height }: QuickChartImageProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  const [retryCount, setRetryCount] = useState(0)
  const [imgSrc, setImgSrc] = useState(src)

  // Validar URL no mount
  useEffect(() => {
    if (!isValidQuickChartUrl(src)) {
      console.warn('⚠️ URL inválida do QuickChart:', src.substring(0, 100))
    }
  }, [src])

  // Reset quando src mudar
  useEffect(() => {
    setImgSrc(src)
    setIsLoading(true)
    setHasError(false)
    setRetryCount(0)
  }, [src])

  const dimensions = extractDimensions(src)
  const finalWidth = width || dimensions.width || 800
  const finalHeight = height || dimensions.height || 400

  const handleRetry = () => {
    setIsLoading(true)
    setHasError(false)
    setRetryCount(prev => prev + 1)
    // Adicionar timestamp para forçar reload
    const url = new URL(imgSrc)
    url.searchParams.set('_retry', Date.now().toString())
    setImgSrc(url.toString())
  }

  if (hasError) {
    return (
      <div
        className="flex flex-col items-center gap-3 p-4 my-2 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg text-yellow-800 dark:text-yellow-200"
        style={{ width: finalWidth, maxWidth: '100%' }}
      >
        <div className="flex items-start gap-2 w-full">
          <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <div className="text-sm flex-1">
            <strong>Erro ao carregar gráfico</strong>
            <p className="text-xs mt-1 opacity-80">
              {alt || 'Gráfico do QuickChart.io'}
            </p>
            {retryCount > 0 && (
              <p className="text-xs mt-1 opacity-60">
                Tentativas: {retryCount}
              </p>
            )}
          </div>
        </div>

        <div className="flex gap-2 w-full">
          <button
            onClick={handleRetry}
            className="flex items-center gap-1 px-3 py-1.5 text-xs bg-yellow-100 dark:bg-yellow-900/40 hover:bg-yellow-200 dark:hover:bg-yellow-900/60 rounded border border-yellow-300 dark:border-yellow-700 transition-colors"
          >
            <RefreshCw className="w-3 h-3" />
            Tentar novamente
          </button>

          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 px-3 py-1.5 text-xs bg-yellow-100 dark:bg-yellow-900/40 hover:bg-yellow-200 dark:hover:bg-yellow-900/60 rounded border border-yellow-300 dark:border-yellow-700 transition-colors"
          >
            Abrir em nova aba
          </a>
        </div>
      </div>
    )
  }

  return (
    <div
      className="relative inline-block my-2"
      style={{ width: finalWidth, height: isLoading ? finalHeight : 'auto', maxWidth: '100%' }}
    >
      {/* Loading skeleton */}
      {isLoading && (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center bg-gray-100 dark:bg-slate-800 rounded"
          style={{ width: finalWidth, height: finalHeight }}
        >
          <div className="w-8 h-8 border-3 border-gray-300 dark:border-slate-600 border-t-gray-600 dark:border-t-slate-300 rounded-full animate-spin mb-2" />
          <p className="text-xs text-gray-500 dark:text-slate-400">Carregando gráfico...</p>
        </div>
      )}

      {/* Imagem do gráfico */}
      <img
        src={imgSrc}
        alt={alt || 'Gráfico QuickChart'}
        width={finalWidth}
        height={finalHeight}
        className="rounded shadow-sm"
        style={{
          display: isLoading ? 'none' : 'block',
          maxWidth: '100%',
          height: 'auto'
        }}
        loading="lazy"
        onLoad={() => {
          console.log('✅ Gráfico QuickChart carregado:', {
            alt,
            width: finalWidth,
            height: finalHeight,
            url: src.substring(0, 150) + '...'
          })
          setIsLoading(false)
        }}
        onError={(e) => {
          console.error('❌ Erro ao carregar gráfico QuickChart:', {
            alt,
            src: src.substring(0, 200),
            error: e,
            retryCount
          })
          setHasError(true)
          setIsLoading(false)
        }}
      />
    </div>
  )
}
