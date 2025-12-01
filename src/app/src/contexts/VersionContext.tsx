import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

interface VersionContextType {
  hasUpdate: boolean
  reload: () => void
}

const VersionContext = createContext<VersionContextType | null>(null)

export function VersionProvider({ children }: { children: ReactNode }) {
  const [hasUpdate, setHasUpdate] = useState(false)

  useEffect(() => {
    // Em modo de desenvolvimento, não verificar atualizações
    if (import.meta.env.DEV) {
      return
    }

    fetch('/api/version', { cache: 'no-store' })
      .then(r => r.json())
      .then(({ buildTime }) => {
        if (buildTime !== __BUILD_TIME__ && buildTime !== '__DEV__') {
          setHasUpdate(true)
        }
      })
      .catch(() => {})
  }, [])

  const reload = () => location.reload()

  return (
    <VersionContext.Provider value={{ hasUpdate, reload }}>
      {children}
    </VersionContext.Provider>
  )
}

export const useVersion = () => useContext(VersionContext)
