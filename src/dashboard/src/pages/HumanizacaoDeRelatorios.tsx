import { MarkdownContent } from '@/components/MarkdownContent'
import { getMarkdownContent } from '@/lib/markdown'

export function HumanizacaoDeRelatorios() {
  const content = getMarkdownContent('Humanização-de-Relatórios')

  return <MarkdownContent content={content} />
}
