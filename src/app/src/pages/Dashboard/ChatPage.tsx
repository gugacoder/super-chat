/**
 * ChatPage - Página principal do Chat Analítico com IA
 * Interface conversacional para análise de dados em linguagem natural
 */

import { useState, Fragment, useMemo, useRef, useCallback, useEffect } from 'react'
import { Plus, Maximize2, Minimize2, Download, AlertTriangle, Printer, Loader2 } from 'lucide-react'
import { Listbox, Transition, Dialog } from '@headlessui/react'
import { ChevronDown, Check } from 'lucide-react'
import { useChat } from '@/hooks/useChat'
import { useSessionUrlSync } from '@/hooks/useSessionUrlSync'
import { ChatHistory } from '@/components/chat/ChatHistory'
import { ChatInput } from '@/components/chat/ChatInput'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { AlertDialog } from '@/components/ui/AlertDialog'
import { ErrorBoundary } from '@/components/ui/ErrorBoundary'
import { MessageContent, ContentBlock } from '@/types/streaming'
import { ArtifactsPanel } from '@/components/chat/artifacts/ArtifactsPanel'
import { RightPanel } from '@/components/chat/RightPanel'
import { ModelIcon } from '@/components/ui/ModelIcon'
import { convertMessageContentToHTML, createPrintWindow, formatTimestamp } from '@/lib/printUtils'

export function ChatPage() {
  // Sincronização de sessão com URL (deep linking)
  const { isLoadingFromUrl } = useSessionUrlSync()

  // Tudo vem do ChatContext - única fonte de verdade
  const {
    messages, isLoading, sendMessage, cancelMessage, clearHistory,
    selectedModel, setSelectedModel,
    models, modelsLoading, modelsError,
    unreadInsightsCount, markInsightsAsRead,
    historyState, loadMoreHistoryMessages
  } = useChat()

  const [isExpanded, setIsExpanded] = useState(true)
  const [showConfirmDialog, setShowConfirmDialog] = useState(false)
  const [showEmptyAlertDialog, setShowEmptyAlertDialog] = useState(false)

  // Estado de artifacts dinâmicos (tabelas markdown convertidas)
  const [dynamicArtifacts, setDynamicArtifacts] = useState<Record<string, ContentBlock>>({})

  // Estado do painel de artifacts
  const [artifactsPanelState, setArtifactsPanelState] = useState<{
    isOpen: boolean
    activeId: string | null
    pinnedIds: string[]
  }>({
    isOpen: false,
    activeId: null,
    pinnedIds: []
  })

  // Estado do popup expandido
  const [isArtifactPopupOpen, setIsArtifactPopupOpen] = useState(false)

  // Estado de resize do painel
  const [panelWidth, setPanelWidth] = useState<number>(() => {
    const saved = localStorage.getItem('artifactsPanelWidth')
    return saved ? parseInt(saved, 10) : 600
  })
  const [isResizing, setIsResizing] = useState(false)
  const resizeRef = useRef<{ startX: number; startWidth: number }>({ startX: 0, startWidth: 0 })

  // Marcar insights como lidos quando visualizar a página de chat
  useEffect(() => {
    if (unreadInsightsCount > 0) {
      markInsightsAsRead()
    }
  }, [unreadInsightsCount, markInsightsAsRead])

  // Coletar todos os artifacts de todas as mensagens + artifacts dinâmicos
  const allArtifacts = useMemo(() => {
    const artifacts: ContentBlock[] = []
    messages.forEach((message) => {
      if (typeof message.content !== 'string') {
        const content = message.content as MessageContent

        // Validar se blocks existe e é um array antes de iterar
        if (!content.blocks || !Array.isArray(content.blocks)) {
          return
        }

        content.blocks.forEach((block) => {
          if (block.type === 'artifact' && block.metadata) {
            artifacts.push(block)
          }
        })
      }
    })

    // ✅ Merge com dynamic artifacts
    const dynamicArtifactBlocks = Object.values(dynamicArtifacts)
    return [...artifacts, ...dynamicArtifactBlocks]
  }, [messages, dynamicArtifacts]) // ⚠️ Adicionar dependência

  const handleOpenArtifact = (artifactId: string) => {
    setArtifactsPanelState((prev) => ({
      ...prev,
      isOpen: true,
      activeId: artifactId
    }))
  }

  const handleCreateArtifact = useCallback((artifact: ContentBlock) => {
    if (!artifact.metadata?.id) {
      console.error('Artifact missing ID')
      return
    }

    const artifactId = artifact.metadata.id

    // Adiciona ao estado dinâmico
    setDynamicArtifacts((prev) => ({
      ...prev,
      [artifactId]: artifact,
    }))

    // Define o artifact ativo SEM abrir o painel lateral
    setArtifactsPanelState((prev) => ({
      ...prev,
      activeId: artifactId,
      // isOpen: false (mantém o valor atual, não força abertura)
    }))

    // Abre diretamente no modal expandido
    setIsArtifactPopupOpen(true)
  }, [])

  const handleCloseArtifactsPanel = () => {
    setArtifactsPanelState((prev) => ({
      ...prev,
      isOpen: false
    }))
  }

  const handleSetActiveArtifact = (artifactId: string) => {
    setArtifactsPanelState((prev) => ({
      ...prev,
      activeId: artifactId
    }))
  }

  const handleTogglePinArtifact = (artifactId: string) => {
    setArtifactsPanelState((prev) => {
      const isPinned = prev.pinnedIds.includes(artifactId)
      return {
        ...prev,
        pinnedIds: isPinned
          ? prev.pinnedIds.filter((id) => id !== artifactId)
          : [...prev.pinnedIds, artifactId]
      }
    })
  }

  const handleExpandArtifact = () => {
    setIsArtifactPopupOpen(true)
  }

  const handleClosePopup = () => {
    setIsArtifactPopupOpen(false)
  }

  // Handlers de resize do painel
  const handleResizeStart = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    setIsResizing(true)
    resizeRef.current = {
      startX: e.clientX,
      startWidth: panelWidth
    }
  }, [panelWidth])

  const handleResizeMove = useCallback((e: MouseEvent) => {
    if (!isResizing) return

    const deltaX = resizeRef.current.startX - e.clientX
    const newWidth = Math.min(Math.max(resizeRef.current.startWidth + deltaX, 400), 900)
    setPanelWidth(newWidth)
  }, [isResizing])

  const handleResizeEnd = useCallback(() => {
    if (isResizing) {
      setIsResizing(false)
      localStorage.setItem('artifactsPanelWidth', panelWidth.toString())
    }
  }, [isResizing, panelWidth])

  // Event listeners para resize
  useEffect(() => {
    if (isResizing) {
      document.addEventListener('mousemove', handleResizeMove)
      document.addEventListener('mouseup', handleResizeEnd)
      return () => {
        document.removeEventListener('mousemove', handleResizeMove)
        document.removeEventListener('mouseup', handleResizeEnd)
      }
    }
  }, [isResizing, handleResizeMove, handleResizeEnd])

  const handleNewConversation = () => {
    // Se estiver recebendo resposta, avisar sobre interrupção
    if (isLoading) {
      setShowConfirmDialog(true)
    } else {
      // Senão, iniciar novo chat diretamente (histórico fica salvo no servidor)
      clearHistory()
      setDynamicArtifacts({}) // ✅ Limpar dynamic artifacts
    }
  }

  const handleConfirmClearHistory = () => {
    cancelMessage() // Cancelar a mensagem em andamento
    clearHistory()
    setDynamicArtifacts({}) // ✅ Limpar dynamic artifacts
  }

  const exportChatToMarkdown = () => {
    // Verificar se há mensagens
    if (messages.length === 0) {
      setShowEmptyAlertDialog(true)
      return
    }

    // Gerar timestamp de exportação
    const exportDate = new Date()
    const dateStr = exportDate.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })

    // Construir markdown
    let markdown = `# Chat Export\n**Exportado em:** ${dateStr}\n\n---\n\n`

    messages.forEach((message, index) => {
      // Header da mensagem
      const role = message.role === 'user' ? 'User' : 'Assistant'
      const timeStr = new Date(message.timestamp).toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit'
      })

      markdown += `## ${role} | ${timeStr}\n\n`

      // Processar conteúdo
      if (typeof message.content === 'string') {
        // Formato legado (string simples)
        markdown += `${message.content}\n\n`
      } else {
        // Novo formato (MessageContent)
        const content = message.content as MessageContent

        // Thinking process (se existir)
        if (content.thinking) {
          markdown += `<details>\n<summary>💭 Processo de Raciocínio</summary>\n\n${content.thinking.text}\n\n</details>\n\n`
        }

        // Blocos de conteúdo - validar se existe antes de iterar
        if (content.blocks && Array.isArray(content.blocks)) {
          content.blocks.forEach((block) => {
            if (block.type === 'event') {
              // Eventos com severidade
              const severityEmoji = {
                trace: '🔍',
                default: '📝',
                information: 'ℹ️',
                highlight: '⭐',
                success: '✅',
                warning: '⚠️',
                error: '❌',
                critical: '🚨'
              }
              const emoji = severityEmoji[block.severity || 'default']
              markdown += `> ${emoji} **${block.severity?.toUpperCase() || 'INFO'}:** ${block.text}\n\n`
            } else if (block.type === 'embed') {
              // Embeds (gráficos, imagens)
              markdown += `![Embed](${block.text})\n\n`
            } else {
              // Blocos normais de texto
              markdown += `${block.text}\n\n`
            }
          })
        }
      }

      markdown += `---\n\n`
    })

    // Criar e baixar arquivo
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `chat-export-${new Date().toISOString().slice(0, 10)}.md`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const handlePrintChat = () => {
    // Validar se há mensagens
    if (messages.length === 0) {
      setShowEmptyAlertDialog(true)
      return
    }

    // Alerta para conversas longas
    const MAX_MESSAGES = 500
    if (messages.length > MAX_MESSAGES) {
      const confirmPrint = confirm(
        `Esta conversa tem ${messages.length} mensagens. ` +
        `Imprimir conversas longas pode demorar. Deseja continuar?`
      )
      if (!confirmPrint) return
    }

    // Helper para escapar HTML em mensagens de usuário
    const escapeHtml = (text: string): string => {
      const div = document.createElement('div')
      div.textContent = text
      return div.innerHTML
    }

    // Gerar HTML para todas as mensagens
    const messagesHTML = messages.map(msg => {
      const isUser = msg.role === 'user'

      let htmlContent: string
      if (isUser) {
        // User: texto plano escapado
        const textContent = typeof msg.content === 'string'
          ? msg.content
          : msg.content.blocks.map(b => b.text || '').join('\n\n')
        htmlContent = `<div class="whitespace-pre-wrap">${escapeHtml(textContent)}</div>`
      } else {
        // AI: markdown completo (incluir thinking para chat completo)
        htmlContent = convertMessageContentToHTML(msg.content, false)
      }

      const messageClass = isUser ? 'message-user' : 'message-assistant'
      const roleLabel = isUser ? 'Você' : 'Assistente'

      return `
        <div class="message-block ${messageClass}">
          <div class="message-role">${roleLabel}</div>
          ${htmlContent}
          <div class="message-timestamp">
            ${formatTimestamp(msg.timestamp, 'full')}
          </div>
        </div>
      `
    }).join('\n')

    const title = `Conversa IA - ${formatTimestamp(new Date(), 'short')}`
    createPrintWindow(messagesHTML, title)
  }

  return (
    <div className="h-[calc(100vh)] flex flex-col bg-surface-subtle relative">
      {/* Loading overlay para carregamento de sessão via URL */}
      {isLoadingFromUrl && (
        <div className="absolute inset-0 bg-surface-subtle/80 z-50 flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto mb-2" />
            <p className="text-sm text-gray-600 dark:text-slate-400">
              Carregando sessão...
            </p>
          </div>
        </div>
      )}

      {/* Main - Container horizontal com chat + painel artifacts + sidebar */}
      <main className={`flex-1 overflow-hidden flex pl-4 pt-4 pb-4 ${artifactsPanelState.isOpen ? '' : 'gap-4'}`}>
        {/* Chat Area - lado esquerdo */}
        <div className={`flex flex-col transition-all duration-300 flex-1 min-w-0 overflow-hidden ${!artifactsPanelState.isOpen && !isExpanded ? 'max-w-[792px] mx-auto' : ''}`}>
          {/* Chat Container - Scroll interno */}
          <div className="flex-1 flex flex-col bg-surface-base rounded-xl shadow-lg overflow-hidden">
            {/* Toolbar - Barra discreta no topo */}
            <div className="flex-shrink-0 px-3 py-2 bg-surface-muted/30">
              <div className="flex items-center justify-between gap-3">
                {/* Agent Selector - SEMPRE um combo fixo */}
                <div className="flex items-center gap-2 min-w-[200px]">
                  <Listbox value={selectedModel ?? undefined} onChange={setSelectedModel} disabled={models.length === 0}>
                    <div className="relative">
                      <Listbox.Button className={`relative w-full rounded-md bg-surface-elevated py-1.5 pl-3 pr-8 text-left text-sm transition-colors focus:outline-none focus:ring-1 focus:ring-primary ${models.length > 0 ? 'cursor-pointer' : 'cursor-default'}`}>
                        <span className="flex items-center gap-2">
                          {selectedModel ? (
                            <>
                              <ModelIcon
                                iconArray={selectedModel.metadata?.icon}
                                size={16}
                                className="flex-shrink-0"
                              />
                              <span className="block truncate font-medium text-gray-900 dark:text-slate-100">
                                {selectedModel.metadata?.title || selectedModel.name}
                              </span>
                              {modelsLoading && (
                                <span className="w-3 h-3 border border-surface-border border-t-primary rounded-full animate-spin" />
                              )}
                            </>
                          ) : (
                            <span className="block truncate text-gray-500 dark:text-slate-400">
                              {modelsLoading ? 'Carregando...' : (modelsError || 'Nenhum modelo disponível')}
                            </span>
                          )}
                        </span>
                        <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
                          <ChevronDown className="h-3.5 w-3.5 text-gray-400" aria-hidden="true" />
                        </span>
                      </Listbox.Button>
                      {models.length > 0 && (
                        <Transition
                          as={Fragment}
                          leave="transition ease-in duration-100"
                          leaveFrom="opacity-100"
                          leaveTo="opacity-0"
                        >
                          <Listbox.Options className="absolute z-10 mt-1 max-h-60 w-64 overflow-auto rounded-lg bg-surface-elevated py-1 text-sm shadow-xl focus:outline-none">
                            {models.map((model) => (
                              <Listbox.Option
                                key={model.id}
                                className={({ active }) =>
                                  `relative cursor-pointer select-none py-2 pl-9 pr-4 ${
                                    active ? 'bg-primary/10 text-primary' : 'text-gray-900 dark:text-slate-100'
                                  }`
                                }
                                value={model}
                              >
                                {({ selected, active }) => (
                                  <>
                                    <div className="flex items-start gap-2">
                                      <ModelIcon
                                        iconArray={model.metadata?.icon}
                                        size={16}
                                        className={`flex-shrink-0 mt-0.5 ${active ? 'text-primary' : ''}`}
                                      />
                                      <div className="flex-1 min-w-0">
                                        <span className={`block truncate ${selected ? 'font-semibold' : 'font-medium'}`}>
                                          {model.metadata?.title || model.name}
                                        </span>
                                        <span className="block truncate text-xs text-gray-500 dark:text-slate-400">
                                          {model.metadata?.description || model.description}
                                        </span>
                                      </div>
                                    </div>
                                    {selected && (
                                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-primary">
                                        <Check className="h-4 w-4" aria-hidden="true" />
                                      </span>
                                    )}
                                  </>
                                )}
                              </Listbox.Option>
                            ))}
                          </Listbox.Options>
                        </Transition>
                      )}
                    </div>
                  </Listbox>
                </div>

                {/* Actions - Direita (flex-shrink-0 garante que nunca encolhem) */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  {/* New Conversation Button */}
                  <button
                    onClick={handleNewConversation}
                    className="px-3 py-1.5 text-sm font-medium text-gray-700 dark:text-slate-300 hover:bg-interactive-hover rounded-md transition-colors flex items-center gap-1.5 group"
                    title="Iniciar nova conversa"
                  >
                    <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform" />
                    <span className="hidden sm:inline">Nova Conversa</span>
                  </button>

                  {/* Export Chat Button */}
                  <button
                    onClick={exportChatToMarkdown}
                    className="p-1.5 text-gray-700 dark:text-slate-300 hover:bg-interactive-hover rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent"
                    title="Exportar conversa como Markdown"
                    disabled={messages.length === 0}
                  >
                    <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                  </button>

                  {/* Print Chat Button */}
                  <button
                    onClick={handlePrintChat}
                    className="p-1.5 text-gray-700 dark:text-slate-300 hover:bg-interactive-hover rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent"
                    title="Imprimir conversa"
                    disabled={messages.length === 0}
                    data-testid="print-chat-button"
                  >
                    <Printer className="w-4 h-4" />
                  </button>

                  {/* Expand/Collapse Button */}
                  <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="p-1.5 text-gray-700 dark:text-slate-300 hover:bg-interactive-hover rounded-md transition-colors"
                    title={isExpanded ? 'Recolher chat' : 'Expandir chat'}
                  >
                    {isExpanded ? (
                      <Minimize2 className="w-4 h-4" />
                    ) : (
                      <Maximize2 className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Messages - Área com scroll */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden">
              <ChatHistory
                messages={messages}
                isLoading={isLoading}
                onOpenArtifact={handleOpenArtifact}
                onCreateArtifact={handleCreateArtifact}
                onResendMessage={sendMessage}
                hasMoreHistory={historyState.hasMore}
                isLoadingMoreHistory={historyState.isLoadingMore}
                onLoadMoreHistory={loadMoreHistoryMessages}
              />
            </div>

            {/* Input - Fixo na base */}
            <div className="flex-shrink-0 border-surface-border">
              <ChatInput
                onSend={sendMessage}
                onCancel={cancelMessage}
                isDisabled={isLoading}
                messages={messages}
              />
            </div>
          </div>
        </div>

        {/* Resize Handle - Borda arrastável */}
        {artifactsPanelState.isOpen && (
          <div
            onMouseDown={handleResizeStart}
            className={`
              w-1 cursor-col-resize
              hover:bg-primary/50 dark:hover:bg-primary-light/50
              transition-colors
              ${isResizing ? 'bg-primary dark:bg-primary-light' : 'bg-transparent'}
            `}
            title="Arraste para redimensionar"
          />
        )}

        {/* Artifacts Panel - lado direito (condicional) */}
        {artifactsPanelState.isOpen && (
          <div style={{ width: `${panelWidth}px` }} className="flex-shrink-0">
            <ErrorBoundary
              context="ArtifactsPanel"
              resetKeys={artifactsPanelState.activeId ? [artifactsPanelState.activeId] : []}
              fallback={
                <div className="h-full flex items-center justify-center p-6 bg-surface-base rounded-lg">
                  <div className="text-center max-w-sm">
                    <AlertTriangle className="w-12 h-12 text-yellow-600 dark:text-yellow-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-100 mb-2">
                      Erro no painel de artifacts
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-slate-400 mb-4">
                      Não foi possível carregar o painel de artifacts.
                    </p>
                    <button
                      onClick={handleCloseArtifactsPanel}
                      className="px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary-dark dark:bg-primary-light rounded-md transition-colors"
                    >
                      Fechar painel
                    </button>
                  </div>
                </div>
              }
            >
              <ArtifactsPanel
                artifacts={allArtifacts}
                activeId={artifactsPanelState.activeId}
                pinnedIds={artifactsPanelState.pinnedIds}
                onClose={handleCloseArtifactsPanel}
                onSetActive={handleSetActiveArtifact}
                onTogglePin={handleTogglePinArtifact}
                onExpand={handleExpandArtifact}
              />
            </ErrorBoundary>
          </div>
        )}

        {/* Right Panel - Lado direito (Sugestões + Histórico) */}
        <RightPanel />
      </main>

      {/* Confirm Dialog para Nova Conversa (durante resposta) */}
      <ConfirmDialog
        isOpen={showConfirmDialog}
        onClose={() => setShowConfirmDialog(false)}
        onConfirm={handleConfirmClearHistory}
        title="Resposta em andamento"
        message="O assistente ainda está respondendo. Deseja interromper e iniciar uma nova conversa?"
        variant="warning"
        confirmText="Interromper e iniciar"
        cancelText="Continuar aguardando"
      />

      {/* Alert Dialog para Chat Vazio */}
      <AlertDialog
        isOpen={showEmptyAlertDialog}
        onClose={() => setShowEmptyAlertDialog(false)}
        title="Chat Vazio"
        message="Não há mensagens para exportar. Inicie uma conversa primeiro."
        variant="info"
      />

      {/* Dialog de Artifact Expandido */}
      <Transition appear show={isArtifactPopupOpen} as={Fragment}>
        <Dialog as="div" className="relative z-50" onClose={handleClosePopup}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/50 dark:bg-black/70" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="w-full max-w-[95vw] h-[90vh] transform overflow-hidden rounded-2xl bg-surface-base shadow-2xl transition-all">
                  {artifactsPanelState.activeId && (
                    <ErrorBoundary
                      context="ArtifactsPanel-Popup"
                      resetKeys={artifactsPanelState.activeId ? [artifactsPanelState.activeId] : []}
                      fallback={
                        <div className="h-full flex items-center justify-center p-6">
                          <div className="text-center max-w-sm">
                            <AlertTriangle className="w-12 h-12 text-yellow-600 dark:text-yellow-400 mx-auto mb-4" />
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-100 mb-2">
                              Erro ao carregar artifact
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-slate-400 mb-4">
                              Não foi possível exibir este artifact.
                            </p>
                            <button
                              onClick={handleClosePopup}
                              className="px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary-dark dark:bg-primary-light rounded-md transition-colors"
                            >
                              Fechar
                            </button>
                          </div>
                        </div>
                      }
                    >
                      <ArtifactsPanel
                        artifacts={allArtifacts}
                        activeId={artifactsPanelState.activeId}
                        pinnedIds={artifactsPanelState.pinnedIds}
                        onClose={handleClosePopup}
                        onSetActive={handleSetActiveArtifact}
                        onTogglePin={handleTogglePinArtifact}
                        onExpand={handleExpandArtifact}
                        isPopup={true}
                      />
                    </ErrorBoundary>
                  )}
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </div>
  )
}
