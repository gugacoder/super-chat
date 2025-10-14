import { MarkdownContent } from '@/components/MarkdownContent'
import { getMarkdownContent } from '@/lib/markdown'

export function Home() {
  const content = getMarkdownContent('Home')

  return <MarkdownContent content={content} />
}
