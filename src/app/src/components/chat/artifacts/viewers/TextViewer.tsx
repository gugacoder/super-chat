/**
 * TextViewer - Visualizador para text/plain e text/markdown
 * Renderiza texto puro ou markdown formatado
 */

import { ContentBlock } from '@/types/streaming'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'

interface TextViewerProps {
  artifact: ContentBlock
}

export function TextViewer({ artifact }: TextViewerProps) {
  const { metadata, text } = artifact

  if (!metadata) {
    return (
      <div className="p-4 text-center text-gray-500 dark:text-slate-400">
        Artifact sem metadata
      </div>
    )
  }

  const isMarkdown = metadata.mimetype === 'text/markdown'

  if (isMarkdown) {
    // Renderizar como Markdown
    return (
      <div className="p-6 overflow-auto h-full bg-white dark:bg-slate-900">
        <ReactMarkdown
          className="prose prose-sm dark:prose-invert max-w-none
                     prose-p:mt-2 prose-p:mb-3 prose-ul:my-3 prose-ol:my-3
                     prose-li:my-1 prose-strong:font-bold prose-headings:my-3
                     prose-code:bg-gray-100 dark:prose-code:bg-slate-800
                     prose-code:px-1 prose-code:rounded prose-code:text-sm"
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeRaw]}
        >
          {text}
        </ReactMarkdown>
      </div>
    )
  }

  // Renderizar como texto puro (monospace)
  return (
    <div className="p-6 overflow-auto h-full bg-white dark:bg-slate-900">
      <pre className="font-mono text-sm text-gray-900 dark:text-slate-100 whitespace-pre-wrap break-words">
        {text}
      </pre>
    </div>
  )
}
