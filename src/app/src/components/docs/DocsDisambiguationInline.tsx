/**
 * DocsDisambiguationInline - Lista inline para seleção de arquivos com mesmo nome
 *
 * Mostra como conteúdo markdown em vez de popup.
 * Cada opção mostra o nome do arquivo e o caminho completo para ajudar na decisão.
 */

import { FileText, FolderOpen, AlertCircle } from 'lucide-react'
import type { ResolveMatch } from '@/types/docs'

interface Props {
  target: string
  options: ResolveMatch[]
  onSelect: (path: string) => void
}

export function DocsDisambiguationInline({ target, options, onSelect }: Props) {
  return (
    <div className="max-w-3xl mx-auto p-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-surface-border">
        <AlertCircle className="w-6 h-6 text-amber-500" />
        <div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-slate-100">
            Múltiplos arquivos encontrados
          </h2>
          <p className="text-sm text-gray-600 dark:text-slate-400">
            Existem {options.length} arquivos chamados "{target}". Selecione qual deseja abrir:
          </p>
        </div>
      </div>

      {/* Lista de opções */}
      <div className="space-y-3">
        {options.map((option) => {
          const lastSlash = option.path.lastIndexOf('/')
          const folder = lastSlash !== -1 ? option.path.slice(0, lastSlash) : ''
          const file = lastSlash !== -1 ? option.path.slice(lastSlash + 1) : option.path

          return (
            <button
              key={option.path}
              onClick={() => onSelect(option.path)}
              className="w-full text-left p-4 rounded-lg border border-surface-border
                bg-surface-base hover:bg-interactive-hover hover:border-brand-300
                dark:hover:border-brand-700 transition-all group"
            >
              {/* Nome do arquivo como link */}
              <div className="flex items-center gap-2 mb-1">
                <FileText className="w-5 h-5 text-brand-500 group-hover:text-brand-600" />
                <span className="font-medium text-brand-600 dark:text-brand-400 group-hover:underline">
                  {file.replace(/\.md$/, '')}
                </span>
              </div>

              {/* Caminho completo */}
              <div className="flex items-center gap-2 ml-7">
                <FolderOpen className="w-4 h-4 text-gray-400 dark:text-slate-500" />
                <code className="text-sm text-gray-600 dark:text-slate-400 font-mono">
                  {option.path}
                </code>
              </div>

              {/* Score de proximidade (se diferente de 0) */}
              {option.score !== undefined && option.score !== Infinity && (
                <div className="ml-7 mt-1">
                  <span className="text-xs text-gray-500 dark:text-slate-500">
                    Proximidade: {option.score === 0 ? 'Mesmo diretório' : `${option.score} nível(is)`}
                  </span>
                </div>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
