/**
 * useDocs Hook
 * Simplifica acesso ao DocsContext
 */

import { useContext } from 'react'
import { DocsContext } from '@/contexts/DocsContext'

export function useDocs() {
  const context = useContext(DocsContext)

  if (!context) {
    throw new Error('useDocs must be used within a DocsProvider')
  }

  return context
}
