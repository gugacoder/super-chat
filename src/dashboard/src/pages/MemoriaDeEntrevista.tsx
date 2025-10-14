import { MarkdownContent } from '@/components/MarkdownContent'
import { getMarkdownContent } from '@/lib/markdown'

export function MemoriaDeEntrevista() {
  const content = getMarkdownContent('Memória-de-Entrevista')

  return <MarkdownContent content={content} />
}
