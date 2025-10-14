import { MarkdownContent } from '@/components/MarkdownContent'
import { getMarkdownContent } from '@/lib/markdown'

export function PlataformaDeGestaoParaOCiaPrime() {
  const content = getMarkdownContent('Plataforma-de-Gestão-para-o-CiaPrime')

  return <MarkdownContent content={content} />
}
