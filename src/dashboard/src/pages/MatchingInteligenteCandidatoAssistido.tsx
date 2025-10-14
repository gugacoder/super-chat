import { MarkdownContent } from '@/components/MarkdownContent'
import { getMarkdownContent } from '@/lib/markdown'

export function MatchingInteligenteCandidatoAssistido() {
  const content = getMarkdownContent('Matching-Inteligente-Candidato-Assistido')

  return <MarkdownContent content={content} />
}
