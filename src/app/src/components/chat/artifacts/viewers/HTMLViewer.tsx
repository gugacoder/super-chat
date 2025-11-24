/**
 * HTMLViewer - Visualizador para text/html
 * Renderiza HTML em um iframe sandbox para segurança
 */

import { ContentBlock } from '@/types/streaming'
import { useState, useEffect, useRef } from 'react'
import { Download, Maximize2, Minimize2, RefreshCw, AlertTriangle } from 'lucide-react'
import { saveAs } from 'file-saver'

interface HTMLViewerProps {
  artifact: ContentBlock
}

export function HTMLViewer({ artifact }: HTMLViewerProps) {
  const { metadata, text, href } = artifact
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [hasError, setHasError] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const iframeRef = useRef<HTMLIFrameElement>(null)

  if (!metadata) {
    return (
      <div className="p-4 text-center text-gray-500 dark:text-slate-400">
        Artifact sem metadata
      </div>
    )
  }

  // HTML pode vir como texto inline ou como URL externa
  const htmlContent = text || ''
  const htmlUrl = href

  useEffect(() => {
    // Se temos conteúdo HTML inline, injetá-lo no iframe
    if (iframeRef.current && htmlContent && !htmlUrl) {
      try {
        const iframeDoc = iframeRef.current.contentDocument
        if (iframeDoc) {
          iframeDoc.open()
          iframeDoc.write(htmlContent)
          iframeDoc.close()
          setIsLoading(false)
        }
      } catch (error) {
        console.error('Erro ao renderizar HTML:', error)
        setHasError(true)
        setIsLoading(false)
      }
    }
  }, [htmlContent, htmlUrl])

  const handleDownload = () => {
    try {
      const blob = new Blob([htmlContent], { type: 'text/html' })
      saveAs(blob, metadata.filename)
    } catch (error) {
      console.error('Erro ao baixar HTML:', error)
    }
  }

  const handleRefresh = () => {
    if (iframeRef.current) {
      setIsLoading(true)
      if (htmlUrl) {
        iframeRef.current.src = htmlUrl
      } else {
        const iframeDoc = iframeRef.current.contentDocument
        if (iframeDoc) {
          iframeDoc.open()
          iframeDoc.write(htmlContent)
          iframeDoc.close()
        }
      }
      setIsLoading(false)
    }
  }

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen)
  }

  const handleIframeLoad = () => {
    setIsLoading(false)
  }

  const handleIframeError = () => {
    setIsLoading(false)
    setHasError(true)
  }

  if (hasError) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center">
        <AlertTriangle className="w-12 h-12 text-yellow-600 dark:text-yellow-400 mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-100 mb-2">
          Erro ao carregar HTML
        </h3>
        <p className="text-sm text-gray-600 dark:text-slate-400 mb-4">
          {metadata.filename}
        </p>
        {htmlUrl && (
          <a
            href={htmlUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-primary dark:text-primary-light underline hover:opacity-80"
          >
            Abrir em nova aba
          </a>
        )}
      </div>
    )
  }

  return (
    <div className={`flex flex-col h-full bg-gray-50 dark:bg-slate-950 ${isFullscreen ? 'fixed inset-0 z-50' : ''}`}>
      {/* Toolbar de controles */}
      <div className="flex-shrink-0 flex items-center justify-between px-4 py-2 bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-700">
        <div className="flex items-center gap-2">
          <button
            onClick={handleRefresh}
            className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-slate-800"
            title="Recarregar"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          <span className="text-xs text-gray-600 dark:text-slate-400 ml-2">
            {metadata.filename}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={toggleFullscreen}
            className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-slate-800"
            title={isFullscreen ? 'Sair do fullscreen' : 'Fullscreen'}
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4" />
            ) : (
              <Maximize2 className="w-4 h-4" />
            )}
          </button>
          <button
            onClick={handleDownload}
            className="flex items-center gap-1.5 px-2 py-1.5 text-xs font-medium rounded hover:bg-gray-100 dark:hover:bg-slate-800"
            title="Baixar HTML"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Baixar</span>
          </button>
        </div>
      </div>

      {/* Área de visualização - iframe sandbox */}
      <div className="flex-1 overflow-hidden relative bg-white dark:bg-slate-900">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-white dark:bg-slate-900 z-10">
            <div className="w-8 h-8 border-2 border-gray-300 dark:border-slate-600 border-t-primary dark:border-t-primary-light rounded-full animate-spin" />
          </div>
        )}
        <iframe
          ref={iframeRef}
          src={htmlUrl}
          className="w-full h-full border-0"
          sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
          onLoad={handleIframeLoad}
          onError={handleIframeError}
          title={metadata.title || metadata.filename}
        />
      </div>
    </div>
  )
}
