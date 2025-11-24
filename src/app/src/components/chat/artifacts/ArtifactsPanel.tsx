/**
 * ArtifactsPanel - Painel lateral para visualização de artifacts
 * Suporta múltiplos artifacts pinados como tabs
 */

import { ContentBlock, ArtifactMimeType } from '@/types/streaming'
import { X, Pin, Maximize2, FileText, FileCode, Table, Globe, FileType, Image as ImageIcon, File } from 'lucide-react'
import { useState, useEffect, useMemo } from 'react'
import { Tab } from '@headlessui/react'
import { ArtifactViewer } from './viewers/ArtifactViewer'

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

export interface ArtifactsPanelProps {
  /** Todos os artifacts disponíveis (de todas as mensagens) */
  artifacts: ContentBlock[]
  /** ID do artifact ativo no momento */
  activeId: string | null
  /** IDs dos artifacts pinados como tabs */
  pinnedIds: string[]
  /** Callback para fechar o painel */
  onClose: () => void
  /** Callback para mudar artifact ativo */
  onSetActive: (id: string) => void
  /** Callback para pinar/despinar artifact */
  onTogglePin: (id: string) => void
  /** Callback para expandir artifact em popup */
  onExpand?: () => void
  /** Se está sendo renderizado em popup mode */
  isPopup?: boolean
}

export function ArtifactsPanel({
  artifacts,
  activeId,
  pinnedIds,
  onClose,
  onSetActive,
  onTogglePin,
  onExpand,
  isPopup = false
}: ArtifactsPanelProps) {
  const [isVisible, setIsVisible] = useState(false)

  // Animação de entrada
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 10)
    return () => clearTimeout(timer)
  }, [])

  // Encontrar artifact ativo
  const activeArtifact = artifacts.find(a => a.metadata?.id === activeId)

  // Filtrar artifacts pinados
  const pinnedArtifacts = useMemo(() => {
    return pinnedIds
      .map(id => artifacts.find(a => a.metadata?.id === id))
      .filter((a): a is ContentBlock => a !== undefined && a.metadata !== undefined)
  }, [artifacts, pinnedIds])

  // Índice ativo para tabs
  const activeTabIndex = useMemo(() => {
    if (!activeId || pinnedArtifacts.length === 0) return 0
    const index = pinnedArtifacts.findIndex(a => a.metadata?.id === activeId)
    return index >= 0 ? index : 0
  }, [activeId, pinnedArtifacts])

  // Fechar com animação
  const handleClose = () => {
    setIsVisible(false)
    setTimeout(onClose, 300)
  }

  // Handler de mudança de tab
  const handleTabChange = (index: number) => {
    const artifact = pinnedArtifacts[index]
    if (artifact?.metadata?.id) {
      onSetActive(artifact.metadata.id)
    }
  }

  if (!activeArtifact || !activeArtifact.metadata) {
    return null
  }

  // Se há artifacts pinados, usar Tab.Group
  const hasPinnedTabs = pinnedArtifacts.length > 0

  return (
    <div
      className={`
        h-full w-full
        flex flex-col
        bg-white dark:bg-slate-900
        rounded-xl shadow-lg
        transition-all duration-300 ease-out
        ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}
      `}
    >
      {/* Barra Unificada de Guias - Tabs + Ações */}
      {hasPinnedTabs ? (
        <Tab.Group selectedIndex={activeTabIndex} onChange={handleTabChange}>
          <Tab.List className="flex-shrink-0 flex items-center gap-1 px-3 py-2 border-b border-gray-200 dark:border-slate-700 bg-gray-50/50 dark:bg-slate-800/30">
            {/* Guias Pinadas */}
            {pinnedArtifacts.map((artifact) => {
              const MimetypeIcon = MIMETYPE_ICONS[artifact.metadata!.mimetype] || File

              return (
                <Tab
                  key={artifact.metadata!.id}
                  className={({ selected }) =>
                    `
                      flex items-center gap-2 rounded-md
                      text-sm font-medium whitespace-nowrap
                      transition-all
                      ${
                        selected
                          ? 'bg-white dark:bg-slate-700 text-gray-900 dark:text-slate-100 shadow-sm px-3 py-1.5'
                          : 'text-gray-600 dark:text-slate-400 hover:text-gray-900 dark:hover:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-700/50 p-1.5'
                      }
                    `
                  }
                >
                  {({ selected }) => (
                    <>
                      <MimetypeIcon className={`flex-shrink-0 ${selected ? 'w-3.5 h-3.5' : 'w-4 h-4'}`} />
                      {/* Título aparece apenas na guia ativa */}
                      {selected && (
                        <>
                          <span className="truncate max-w-[140px]">{artifact.metadata!.title}</span>
                          {artifact.metadata!.id && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                onTogglePin(artifact.metadata!.id!)
                              }}
                              className="ml-1 p-0.5 rounded hover:bg-gray-200 dark:hover:bg-slate-600 transition-colors"
                              title="Despinar artifact"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          )}
                        </>
                      )}
                    </>
                  )}
                </Tab>
              )
            })}

            {/* Spacer - Empurra os botões para a direita */}
            <div className="flex-1" />

            {/* Botões de Ação */}
            <div className="flex items-center gap-1">
              {/* Botão Expandir - apenas se não estiver em popup */}
              {!isPopup && onExpand && (
                <button
                  onClick={onExpand}
                  className="p-1.5 text-gray-700 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-md transition-colors"
                  title="Expandir artefato"
                  aria-label="Expandir artefato"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              )}

              {/* Botão Pin/Unpin - SEMPRE visível */}
              <button
                onClick={() => onTogglePin(activeId!)}
                className={`
                  p-1.5 rounded-md
                  transition-colors
                  ${pinnedIds.includes(activeId!)
                    ? 'text-primary dark:text-primary-light bg-primary/10 dark:bg-primary-light/10'
                    : 'text-gray-700 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-700'
                  }
                `}
                title={pinnedIds.includes(activeId!) ? 'Despinar artefato' : 'Pinar artefato'}
                aria-label={pinnedIds.includes(activeId!) ? 'Despinar artefato' : 'Pinar artefato'}
              >
                <Pin className={`w-4 h-4 ${pinnedIds.includes(activeId!) ? 'fill-current' : ''}`} />
              </button>

              {/* Botão Close */}
              <button
                onClick={handleClose}
                className="p-1.5 text-gray-700 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-md transition-colors"
                title="Fechar painel"
                aria-label="Fechar painel"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </Tab.List>
        </Tab.Group>
      ) : (
        /* Header simples - quando não há guias pinadas */
        <div className="flex-shrink-0 px-3 py-2 border-b border-gray-200 dark:border-slate-700 bg-gray-50/50 dark:bg-slate-800/30">
          <div className="flex items-center justify-between gap-3">
            {/* Ícone + Título */}
            <div className="flex items-center gap-2 flex-1 min-w-0">
              {(() => {
                const MimetypeIcon = MIMETYPE_ICONS[activeArtifact.metadata.mimetype] || File
                return <MimetypeIcon className="w-4 h-4 text-gray-500 dark:text-slate-400 flex-shrink-0" />
              })()}
              <h2 className="text-sm font-medium text-gray-900 dark:text-slate-100 truncate">
                {activeArtifact.metadata.title}
              </h2>
            </div>

            {/* Botões */}
            <div className="flex items-center gap-2">
              {/* Botão Expandir - apenas se não estiver em popup */}
              {!isPopup && onExpand && (
                <button
                  onClick={onExpand}
                  className="p-1.5 text-gray-700 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-md transition-colors"
                  title="Expandir artefato"
                  aria-label="Expandir artefato"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              )}

              {/* Botão Pin */}
              <button
                onClick={() => onTogglePin(activeId!)}
                className={`
                  p-1.5 rounded-md
                  transition-colors
                  ${pinnedIds.includes(activeId!)
                    ? 'text-primary dark:text-primary-light bg-primary/10 dark:bg-primary-light/10'
                    : 'text-gray-700 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-700'
                  }
                `}
                title={pinnedIds.includes(activeId!) ? 'Desafixar artefato' : 'Fixar artefato'}
                aria-label={pinnedIds.includes(activeId!) ? 'Desafixar artefato' : 'Fixar artefato'}
              >
                <Pin className={`w-4 h-4 ${pinnedIds.includes(activeId!) ? 'fill-current' : ''}`} />
              </button>

              {/* Botão Close */}
              <button
                onClick={handleClose}
                className="p-1.5 text-gray-700 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-md transition-colors"
                title="Fechar painel"
                aria-label="Fechar painel"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Content Area - Viewer dinâmico por mimetype */}
      <div className="flex-1 overflow-hidden">
        <ArtifactViewer artifact={activeArtifact} />
      </div>
    </div>
  )
}
