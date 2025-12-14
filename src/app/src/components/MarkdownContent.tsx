import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

interface MarkdownContentProps {
  content: string
}

/**
 * Componente que renderiza conteúdo markdown com estilização
 * Suporta tabelas, blocos de código ASCII, listas, negrito, itálico
 */
export function MarkdownContent({ content }: MarkdownContentProps) {
  return (
    <div className="prose prose-lg max-w-none
                    prose-headings:text-primary
                    prose-h1:text-4xl prose-h1:font-bold prose-h1:mb-6
                    prose-h2:text-3xl prose-h2:font-bold prose-h2:mb-4 prose-h2:mt-8
                    prose-h3:text-2xl prose-h3:font-semibold prose-h3:mb-3 prose-h3:mt-6
                    prose-a:text-primary prose-a:no-underline hover:prose-a:underline
                    prose-code:bg-gray-100 prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-code:text-sm
                    prose-pre:bg-gray-900 prose-pre:text-gray-100 prose-pre:p-4 prose-pre:rounded-lg prose-pre:overflow-x-auto
                    prose-table:border-collapse prose-table:w-full
                    prose-th:bg-primary prose-th:text-white prose-th:p-3 prose-th:text-left
                    prose-td:border prose-td:border-surface-border prose-td:p-3
                    prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:pl-4 prose-blockquote:italic
                    prose-ul:list-disc prose-ul:ml-6
                    prose-ol:list-decimal prose-ol:ml-6
                    prose-li:mb-2
                    prose-strong:text-gray-900 prose-strong:font-semibold
                    prose-em:italic
                    prose-hr:border-surface-border prose-hr:my-8">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {content}
      </ReactMarkdown>
    </div>
  )
}
