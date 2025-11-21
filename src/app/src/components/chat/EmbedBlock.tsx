import { useState } from 'react'
import { ImageIcon, X } from 'lucide-react'

interface EmbedBlockProps {
  text: string
}

/**
 * Parser de markdown de imagem: ![alt](url)
 */
function parseImageMarkdown(markdown: string): { alt: string; url: string } | null {
  const regex = /!\[([^\]]*)\]\(([^)]+)\)/
  const match = markdown.match(regex)

  if (match) {
    return {
      alt: match[1] || 'Imagem',
      url: match[2]
    }
  }

  return null
}

export function EmbedBlock({ text }: EmbedBlockProps) {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  const [imageError, setImageError] = useState(false)

  const imageData = parseImageMarkdown(text)

  if (!imageData) {
    // Se não conseguir fazer parse, mostra texto plano
    return (
      <div className="my-3 p-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg">
        <p className="text-sm text-gray-600 dark:text-gray-400">{text}</p>
      </div>
    )
  }

  const { alt, url } = imageData

  return (
    <>
      <div className="my-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-md overflow-hidden">
          {/* Imagem */}
          {!imageError ? (
            <div
              className="relative cursor-pointer hover:opacity-95 transition-opacity"
              onClick={() => setIsLightboxOpen(true)}
            >
              <img
                src={url}
                alt={alt}
                loading="lazy"
                className="w-full h-auto max-h-96 object-contain bg-gray-50 dark:bg-gray-900"
                onError={() => setImageError(true)}
              />

              {/* Overlay ao hover */}
              <div className="absolute inset-0 bg-black/0 hover:bg-black/5 transition-colors flex items-center justify-center opacity-0 hover:opacity-100">
                <span className="text-sm text-gray-700 bg-white/90 px-3 py-1 rounded-full">
                  Clique para ampliar
                </span>
              </div>
            </div>
          ) : (
            // Fallback de erro
            <div className="flex items-center justify-center gap-2 p-8 bg-gray-50 dark:bg-gray-900">
              <ImageIcon className="w-6 h-6 text-gray-400" />
              <p className="text-sm text-gray-500">Não foi possível carregar a imagem</p>
            </div>
          )}

          {/* Caption (se houver alt text) */}
          {alt && (
            <div className="px-4 py-2 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
              <p className="text-xs text-gray-600 dark:text-gray-400 text-center">
                {alt}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Lightbox */}
      {isLightboxOpen && !imageError && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setIsLightboxOpen(false)}
        >
          {/* Botão fechar */}
          <button
            className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
            onClick={() => setIsLightboxOpen(false)}
          >
            <X className="w-6 h-6 text-white" />
          </button>

          {/* Imagem ampliada */}
          <img
            src={url}
            alt={alt}
            className="max-w-full max-h-[90vh] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  )
}
