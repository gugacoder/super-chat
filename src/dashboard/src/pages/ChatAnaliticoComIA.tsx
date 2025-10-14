import { MarkdownContent } from '@/components/MarkdownContent'
import { getMarkdownContent } from '@/lib/markdown'

export function ChatAnaliticoComIA() {
  const content = getMarkdownContent('Chat-Analítico-com-IA')

  return <MarkdownContent content={content} />
}
