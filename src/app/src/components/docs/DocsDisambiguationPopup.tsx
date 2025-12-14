/**
 * DocsDisambiguationPopup - Popup para seleção quando há múltiplos arquivos com mesmo nome
 */

import { FileText, FolderOpen } from 'lucide-react'
import { Modal } from '@/components/ui/Modal'
import type { ResolveMatch } from '@/types/docs'

interface Props {
  target: string
  options: ResolveMatch[]
  onSelect: (path: string) => void
  onClose: () => void
}

/**
 * Extrai informações de exibição de um path
 * "A/B/README.md" → { folder: "A/B", file: "README.md" }
 */
function parsePath(path: string): { folder: string; file: string } {
  const lastSlash = path.lastIndexOf('/')
  if (lastSlash === -1) {
    return { folder: '', file: path }
  }
  return {
    folder: path.slice(0, lastSlash),
    file: path.slice(lastSlash + 1),
  }
}

export function DocsDisambiguationPopup({ target, options, onSelect, onClose }: Props) {
  return (
    <Modal
      isOpen={true}
      onClose={onClose}
      title={`Múltiplos "${target}" encontrados`}
      size="md"
    >
      <div className="space-y-2">
        <p className="text-sm text-gray-600 dark:text-slate-400 mb-4">
          Selecione qual documento deseja abrir:
        </p>

        <div className="space-y-1">
          {options.map((option, index) => {
            const { folder, file } = parsePath(option.path)

            return (
              <button
                key={option.path}
                onClick={() => onSelect(option.path)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left
                  hover:bg-interactive-hover transition-colors
                  focus:outline-none focus:ring-2 focus:ring-brand-500"
              >
                <FileText className="w-5 h-5 text-brand-500 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-gray-900 dark:text-slate-100 truncate">
                    {file.replace(/\.md$/, '')}
                  </div>
                  {folder && (
                    <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-slate-500">
                      <FolderOpen className="w-3 h-3" />
                      <span className="truncate">{folder}</span>
                    </div>
                  )}
                </div>
                {index === 0 && (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300">
                    Mais próximo
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <button
          onClick={onClose}
          className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-slate-300
            hover:bg-interactive-hover rounded-lg transition-colors"
        >
          Cancelar
        </button>
      </div>
    </Modal>
  )
}
