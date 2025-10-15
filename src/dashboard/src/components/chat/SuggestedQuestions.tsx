/**
 * SuggestedQuestions - Sugestões de perguntas clicáveis
 * Acelera interação do usuário com perguntas estratégicas
 */

import { MessageSquare, Sparkles } from 'lucide-react'

interface SuggestedQuestionsProps {
  questions: string[]
  onSelect: (question: string) => void
  isDisabled?: boolean
}

export function SuggestedQuestions({ questions, onSelect, isDisabled = false }: SuggestedQuestionsProps) {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-200 dark:border-slate-700 p-6 h-full">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-5 h-5 text-primary dark:text-primary-light" />
        <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-100">
          Sugestões de Perguntas
        </h3>
      </div>

      <p className="text-sm text-gray-600 dark:text-slate-400 mb-4">
        Clique em uma pergunta para começar a conversa:
      </p>

      <div className="space-y-2">
        {questions.map((question, index) => (
          <button
            key={index}
            onClick={() => !isDisabled && onSelect(question)}
            disabled={isDisabled}
            className="w-full text-left p-3 rounded-lg border border-gray-200 dark:border-slate-700
                       hover:border-primary dark:hover:border-primary-light
                       hover:bg-primary/5 dark:hover:bg-primary-light/5
                       transition-all group
                       disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:border-gray-200 dark:disabled:hover:border-slate-700"
          >
            <div className="flex items-start gap-2">
              <MessageSquare className="w-4 h-4 text-gray-400 dark:text-slate-500 group-hover:text-primary dark:group-hover:text-primary-light flex-shrink-0 mt-0.5" />
              <span className="text-sm text-gray-700 dark:text-slate-300 group-hover:text-gray-900 dark:group-hover:text-slate-100">
                {question}
              </span>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-6 p-4 bg-gradient-to-br from-primary/10 to-primary/5 dark:from-primary-light/10 dark:to-primary-light/5 rounded-lg border border-primary/20 dark:border-primary-light/20">
        <p className="text-xs text-gray-600 dark:text-slate-400">
          💡 <strong>Dica:</strong> Você também pode digitar suas próprias perguntas sobre candidatos, relatórios, guardiões e métricas operacionais.
        </p>
      </div>
    </div>
  )
}
