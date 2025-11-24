/**
 * ChatPage - Página principal do Chat Analítico com IA
 * Interface conversacional para análise de dados em linguagem natural
 */

import { useState, Fragment, useEffect } from 'react'
import { Plus, Maximize2, Minimize2 } from 'lucide-react'
import { Listbox, Transition } from '@headlessui/react'
import { ChevronDown, Check } from 'lucide-react'
import { useChat } from '@/hooks/useChat'
import { useModels } from '@/hooks/useModels'
import { ChatHistory } from '@/components/chat/ChatHistory'
import { ChatInput } from '@/components/chat/ChatInput'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'

export function ChatPage() {
  const { messages, isLoading, sendMessage, cancelMessage, clearHistory, selectedModel: chatModel, setSelectedModel: setChatModel } = useChat()
  const { models, selectedModel: localModel, setSelectedModel: setLocalModel, isLoading: modelsLoading, error: modelsError } = useModels()
  const [isExpanded, setIsExpanded] = useState(true)
  const [showConfirmDialog, setShowConfirmDialog] = useState(false)

  // Sincroniza modelo selecionado entre useModels (UI) e ChatContext (lógica)
  useEffect(() => {
    if (localModel) {
      setChatModel(localModel.id)
    }
  }, [localModel, setChatModel])

  const handleNewConversation = () => {
    if (messages.length > 0) {
      setShowConfirmDialog(true)
    }
  }

  const handleConfirmClearHistory = () => {
    clearHistory()
  }

  return (
    <div className="h-[calc(100vh)] flex flex-col bg-gradient-to-br from-gray-50 to-gray-100 dark:from-slate-900 dark:to-slate-800">
      {/* Main - Container centralizado com largura máxima */}
      <main className="flex-1 overflow-hidden flex justify-center p-4">
        <div className={`w-full flex flex-col transition-all duration-300 ${isExpanded ? 'max-w-full' : 'max-w-4xl'}`}>
          {/* Chat Area - Scroll interno */}
          <div className="flex-1 flex flex-col bg-white dark:bg-slate-900 rounded-xl shadow-lg border border-gray-200 dark:border-slate-700 overflow-hidden">
            {/* Toolbar - Barra discreta no topo */}
            <div className="flex-shrink-0 px-3 py-2 border-b border-gray-100 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-800/30">
              <div className="flex items-center justify-between gap-3">
                {/* Agent Selector - Esquerda */}
                {modelsLoading ? (
                  <div className="px-3 py-1.5 text-sm text-gray-500 dark:text-slate-400">
                    Carregando modelos...
                  </div>
                ) : modelsError ? (
                  <div className="px-3 py-1.5 text-sm text-amber-600 dark:text-amber-400" title={modelsError}>
                    ⚠️ {modelsError}
                  </div>
                ) : localModel ? (
                  <Listbox value={localModel} onChange={setLocalModel}>
                    <div className="relative">
                      <Listbox.Button className="relative w-full cursor-pointer rounded-md bg-white dark:bg-slate-800 py-1.5 pl-3 pr-8 text-left text-sm border border-gray-200 dark:border-slate-700 hover:border-gray-300 dark:hover:border-slate-600 transition-colors focus:outline-none focus:ring-1 focus:ring-primary">
                        <span className="block truncate font-medium text-gray-900 dark:text-slate-100">
                          {localModel.name}
                        </span>
                        <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
                          <ChevronDown className="h-3.5 w-3.5 text-gray-400" aria-hidden="true" />
                        </span>
                      </Listbox.Button>
                      <Transition
                        as={Fragment}
                        leave="transition ease-in duration-100"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                      >
                        <Listbox.Options className="absolute z-10 mt-1 max-h-60 w-64 overflow-auto rounded-lg bg-white dark:bg-slate-800 py-1 text-sm shadow-xl border border-gray-200 dark:border-slate-700 focus:outline-none">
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
                              {({ selected }) => (
                                <>
                                  <div>
                                    <span className={`block truncate ${selected ? 'font-semibold' : 'font-medium'}`}>
                                      {model.name}
                                    </span>
                                    <span className="block truncate text-xs text-gray-500 dark:text-slate-400">
                                      {model.description}
                                    </span>
                                  </div>
                                  {selected ? (
                                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-primary">
                                      <Check className="h-4 w-4" aria-hidden="true" />
                                    </span>
                                  ) : null}
                                </>
                              )}
                            </Listbox.Option>
                          ))}
                        </Listbox.Options>
                      </Transition>
                    </div>
                  </Listbox>
                ) : null}

                {/* Actions - Direita */}
                <div className="flex items-center gap-2">
                  {/* New Conversation Button */}
                  <button
                    onClick={handleNewConversation}
                    className="px-3 py-1.5 text-sm font-medium text-gray-700 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-md transition-colors flex items-center gap-1.5 group"
                    title="Iniciar nova conversa"
                  >
                    <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform" />
                    <span className="hidden sm:inline">Nova Conversa</span>
                  </button>

                  {/* Expand/Collapse Button */}
                  <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="p-1.5 text-gray-700 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-md transition-colors"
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
            <div className="flex-1 overflow-y-auto">
              <ChatHistory messages={messages} isLoading={isLoading} />
            </div>

            {/* Input - Fixo na base */}
            <div className="flex-shrink-0 border-t border-gray-200 dark:border-slate-700">
              <ChatInput onSend={sendMessage} onCancel={cancelMessage} isDisabled={isLoading} />
            </div>
          </div>
        </div>

        {/* Sugestões removidas para manter foco no chat */}
        {/* <aside className="hidden lg:block lg:w-1/3 overflow-y-auto">
          <SuggestedQuestions
            questions={SUGGESTED_QUESTIONS}
            onSelect={handleSuggestedQuestion}
            isDisabled={isLoading}
          />
        </aside> */}
      </main>

      {/* Confirm Dialog para Nova Conversa */}
      <ConfirmDialog
        isOpen={showConfirmDialog}
        onClose={() => setShowConfirmDialog(false)}
        onConfirm={handleConfirmClearHistory}
        title="Iniciar nova conversa"
        message="Deseja iniciar uma nova conversa? O histórico atual será limpo."
        variant="warning"
        confirmText="Limpar e iniciar"
        cancelText="Cancelar"
      />
    </div>
  )
}
