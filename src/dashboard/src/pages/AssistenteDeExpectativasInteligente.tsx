import { MarkdownContent } from '@/components/MarkdownContent'
import { getMarkdownContent } from '@/lib/markdown'

export function AssistenteDeExpectativasInteligente() {
  const content = getMarkdownContent('Assistente-de-Expectativas-Inteligente')

  return <MarkdownContent content={content} />
}
