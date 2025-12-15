/**
 * DocsFolderBrowser - Navegador de pastas estilo file explorer
 * Mostra conteúdo da pasta atual com navegação por breadcrumbs
 */

import { useMemo, useCallback } from 'react'
import {
  FolderOpen,
  FileText,
  ChevronRight,
  Home,
  ArrowLeft,
} from 'lucide-react'
import { useDocs } from '@/hooks/useDocs'
import type { TreeNode } from '@/types/docs'

interface DocsFolderBrowserProps {
  /** Callback chamado quando um item é selecionado (para fechar o painel hover) */
  onSelectItem?: () => void
}

/**
 * Encontra um nó na árvore pelo path
 */
function findNodeByPath(nodes: TreeNode[], path: string): TreeNode | null {
  for (const node of nodes) {
    if (node.path === path || node.path === path + '/') {
      return node
    }
    if (node.children.length > 0) {
      const found = findNodeByPath(node.children, path)
      if (found) return found
    }
  }
  return null
}

export function DocsFolderBrowser({ onSelectItem }: DocsFolderBrowserProps) {
  const { tree, loadDoc, currentDoc, isLoadingMenu, explorerPath, setExplorerPath } = useDocs()
  // Usa explorerPath do contexto (persiste entre remontagens)
  const currentPath = explorerPath
  const setCurrentPath = setExplorerPath

  // Detecta raiz virtual: se há apenas uma pasta na raiz, ela é o prefixo
  // Ex: "50-Base-IA-para-IA-Oficial" - navegamos diretamente no seu conteúdo
  const virtualRoot = useMemo(() => {
    if (!tree || tree.length !== 1) return null
    const singleItem = tree[0]
    if (singleItem.type === 'folder' && singleItem.children.length > 0) {
      return singleItem
    }
    return null
  }, [tree])

  // Conteúdo da pasta atual (considera raiz virtual)
  const currentItems = useMemo(() => {
    if (!tree) return []

    // Se tem raiz virtual e estamos na raiz, mostrar conteúdo da raiz virtual
    const effectiveTree = virtualRoot ? virtualRoot.children : tree

    if (!currentPath) {
      return effectiveTree
    }

    // Encontrar pasta atual
    const searchIn = virtualRoot ? virtualRoot.children : tree
    const currentNode = findNodeByPath(searchIn, currentPath)
    return currentNode?.children || []
  }, [tree, currentPath, virtualRoot])

  // Breadcrumbs (remove prefixo da raiz virtual para exibição, mantém path real para navegação)
  const breadcrumbs = useMemo(() => {
    if (!currentPath) return []

    const parts = currentPath.replace(/\/$/, '').split('/')
    let startIndex = 0

    // Se tem raiz virtual, pular o prefixo na exibição
    if (virtualRoot) {
      const virtualRootParts = virtualRoot.path.replace(/\/$/, '').split('/')
      startIndex = virtualRootParts.length
    }

    // Gerar breadcrumbs com label de exibição e path real para navegação
    const crumbs: { label: string; path: string }[] = []
    for (let i = startIndex; i < parts.length; i++) {
      crumbs.push({
        label: parts[i],
        path: parts.slice(0, i + 1).join('/') + '/',
      })
    }

    return crumbs
  }, [currentPath, virtualRoot])

  // Navegar para pasta
  const navigateToFolder = useCallback((path: string) => {
    setCurrentPath(path)
  }, [setCurrentPath])

  // Voltar uma pasta (considera raiz virtual)
  const goBack = useCallback(() => {
    if (!currentPath) return

    const parts = currentPath.replace(/\/$/, '').split('/')

    // Se tem raiz virtual, a "raiz" é o primeiro nível dentro dela
    if (virtualRoot) {
      const virtualRootParts = virtualRoot.path.replace(/\/$/, '').split('/')
      // Se estamos no primeiro nível dentro da raiz virtual, voltar vai para ''
      if (parts.length <= virtualRootParts.length + 1) {
        setCurrentPath('')
        return
      }
    } else {
      if (parts.length <= 1) {
        setCurrentPath('')
        return
      }
    }

    setCurrentPath(parts.slice(0, -1).join('/') + '/')
  }, [currentPath, virtualRoot, setCurrentPath])

  // Ir para home
  const goHome = useCallback(() => {
    setCurrentPath('')
  }, [setCurrentPath])

  // Clicar em item
  const handleItemClick = useCallback((item: TreeNode) => {
    if (item.type === 'folder') {
      navigateToFolder(item.path)
    } else {
      // Extrair folder e filename do path
      const pathWithoutSlash = item.path.replace(/\/$/, '')
      const lastSlash = pathWithoutSlash.lastIndexOf('/')
      let folder = lastSlash === -1 ? '' : pathWithoutSlash.slice(0, lastSlash)
      const filename = lastSlash === -1 ? pathWithoutSlash : pathWithoutSlash.slice(lastSlash + 1)

      // Remove prefixo da raiz virtual (o n8n já adiciona gitlab_folder internamente)
      if (virtualRoot && folder.startsWith(virtualRoot.path.replace(/\/$/, ''))) {
        const prefix = virtualRoot.path.replace(/\/$/, '')
        folder = folder.slice(prefix.length).replace(/^\//, '')
      }

      loadDoc(folder, filename)
      onSelectItem?.()
    }
  }, [navigateToFolder, loadDoc, onSelectItem, virtualRoot])

  // Verificar se item está ativo
  const isItemActive = useCallback((item: TreeNode) => {
    if (!currentDoc || item.type === 'folder') return false
    const docPath = currentDoc.folder
      ? `${currentDoc.folder}/${currentDoc.filename}`
      : currentDoc.filename
    return item.path === docPath
  }, [currentDoc])

  // Loading
  if (isLoadingMenu) {
    return (
      <div className="space-y-2 px-3 py-2">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-9 bg-gray-100 dark:bg-surface-elevated rounded-lg animate-pulse" />
        ))}
      </div>
    )
  }

  // Sem dados
  if (!tree || tree.length === 0) {
    return (
      <div className="px-3 py-8 text-center text-sm text-gray-400 dark:text-slate-500">
        Nenhum documento encontrado
      </div>
    )
  }

  // Separar pastas e arquivos
  const folders = currentItems.filter(item => item.type === 'folder')
  const files = currentItems.filter(item => item.type === 'file')

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar: Home + Back */}
      <div className="flex-shrink-0 flex items-center gap-1 px-2 py-1.5 border-b border-surface-border">
        <button
          onClick={goHome}
          disabled={!currentPath}
          className={`p-1.5 rounded-md transition-colors
            ${currentPath
              ? 'hover:bg-interactive-hover text-gray-600 dark:text-slate-400'
              : 'text-gray-300 dark:text-slate-600 cursor-not-allowed'
            }`}
          title="Ir para raiz"
        >
          <Home className="w-4 h-4" />
        </button>
        <button
          onClick={goBack}
          disabled={!currentPath}
          className={`p-1.5 rounded-md transition-colors
            ${currentPath
              ? 'hover:bg-interactive-hover text-gray-600 dark:text-slate-400'
              : 'text-gray-300 dark:text-slate-600 cursor-not-allowed'
            }`}
          title="Voltar"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        {/* Breadcrumbs inline */}
        <div className="flex-1 flex items-center gap-0.5 min-w-0 ml-1">
          <button
            onClick={goHome}
            className="text-xs text-gray-500 dark:text-slate-400 hover:text-primary
                       dark:hover:text-primary-light transition-colors flex-shrink-0"
          >
            /
          </button>
          {breadcrumbs.map((crumb, idx) => (
            <div key={crumb.path} className="flex items-center gap-0.5 min-w-0">
              <ChevronRight className="w-3 h-3 text-gray-400 dark:text-slate-500 flex-shrink-0" />
              <button
                onClick={() => navigateToFolder(crumb.path)}
                className={`text-xs truncate transition-colors max-w-[80px]
                  ${idx === breadcrumbs.length - 1
                    ? 'text-gray-700 dark:text-slate-200 font-medium'
                    : 'text-gray-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary-light'
                  }`}
                title={crumb.label}
              >
                {crumb.label}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Lista de itens */}
      <div className="flex-1 overflow-y-auto">
        {/* Mensagem se pasta vazia */}
        {currentItems.length === 0 && (
          <div className="px-3 py-8 text-center text-sm text-gray-400 dark:text-slate-500">
            Pasta vazia
          </div>
        )}

        {/* Pastas primeiro */}
        {folders.length > 0 && (
          <div className="py-1">
            {folders.map((item) => (
              <button
                key={item.id}
                onClick={() => handleItemClick(item)}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm
                           text-gray-700 dark:text-slate-300
                           hover:bg-interactive-hover transition-colors text-left"
              >
                <FolderOpen className="w-4 h-4 text-amber-500 dark:text-amber-400 flex-shrink-0" />
                <span className="flex-1 truncate">{item.label}</span>
                <ChevronRight className="w-4 h-4 text-gray-400 dark:text-slate-500 flex-shrink-0" />
              </button>
            ))}
          </div>
        )}

        {/* Separador se tem ambos */}
        {folders.length > 0 && files.length > 0 && (
          <div className="border-t border-surface-border mx-3" />
        )}

        {/* Arquivos */}
        {files.length > 0 && (
          <div className="py-1">
            {files.map((item) => {
              const active = isItemActive(item)
              return (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item)}
                  className={`w-full flex items-center gap-2 px-3 py-2 text-sm
                             transition-colors text-left
                    ${active
                      ? 'bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-light font-medium'
                      : 'text-gray-700 dark:text-slate-300 hover:bg-interactive-hover'
                    }`}
                >
                  <FileText className={`w-4 h-4 flex-shrink-0
                    ${active ? 'text-primary dark:text-primary-light' : 'text-gray-400 dark:text-slate-500'}`}
                  />
                  <span className="flex-1 truncate">{item.label}</span>
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Footer com contagem */}
      <div className="flex-shrink-0 px-3 py-2 border-t border-surface-border
                      text-xs text-gray-400 dark:text-slate-500 text-center">
        {folders.length > 0 && `${folders.length} pasta${folders.length !== 1 ? 's' : ''}`}
        {folders.length > 0 && files.length > 0 && ' • '}
        {files.length > 0 && `${files.length} arquivo${files.length !== 1 ? 's' : ''}`}
        {currentItems.length === 0 && 'Pasta vazia'}
      </div>
    </div>
  )
}
