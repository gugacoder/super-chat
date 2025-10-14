import { MarkdownContent } from '@/components/MarkdownContent'
import { getMarkdownContent } from '@/lib/markdown'

export function DashboardAnalitico() {
  const content = getMarkdownContent('Dashboard-Analítico')

  return <MarkdownContent content={content} />
}
