/**
 * Hook para acessar o SessionContext
 */

import { useContext } from 'react'
import { SessionContext } from '@/contexts/SessionContext'
import { SessionContextType } from '@/types/session'

export function useSession(): SessionContextType {
  const context = useContext(SessionContext)

  if (!context) {
    throw new Error('useSession must be used within a SessionProvider')
  }

  return context
}
