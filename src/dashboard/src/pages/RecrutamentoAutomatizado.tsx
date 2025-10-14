import { MarkdownContent } from '@/components/MarkdownContent'
import { getMarkdownContent } from '@/lib/markdown'

export function RecrutamentoAutomatizado() {
  const content = getMarkdownContent('Recrutamento-Automatizado')

  return <MarkdownContent content={content} />
}
