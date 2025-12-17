/**
 * DocsExplorer - Arvore de arquivos e navegacao por tags
 */

import { useState, useMemo, useEffect, useRef } from 'react'
import { useDocs } from '@/hooks/useDocs'
import type { TreeNode, Tag } from '@/types/docs'
import {
  ChevronRight,
  ChevronDown,
  Folder,
  FolderOpen,
  FileText,
  Tag as TagIcon,
  Search,
} from 'lucide-react'

type ViewMode = 'tree' | 'tags'

export function DocsExplorer() {
  const { tree, tags, currentPath, navigate, searchByTag, isLoadingTree } = useDocs()
  const [viewMode, setViewMode] = useState<ViewMode>('tree')
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set())
  const [filterText, setFilterText] = useState('')

  // Toggle folder expansion
  const toggleFolder = (path: string) => {
    setExpandedFolders(prev => {
      const next = new Set(prev)
      if (next.has(path)) {
        next.delete(path)
      } else {
        next.add(path)
      }
      return next
    })
  }

  // Filter tree nodes
  const filteredTree = useMemo(() => {
    if (!tree || !filterText) return tree

    const filterNodes = (nodes: TreeNode[]): TreeNode[] => {
      return nodes.reduce<TreeNode[]>((acc, node) => {
        const matchesFilter = node.label.toLowerCase().includes(filterText.toLowerCase())
        const filteredChildren = node.children ? filterNodes(node.children) : []

        if (matchesFilter || filteredChildren.length > 0) {
          acc.push({
            ...node,
            children: filteredChildren,
          })
        }

        return acc
      }, [])
    }

    return filterNodes(tree)
  }, [tree, filterText])

  // Auto-expand folders when filtering
  useMemo(() => {
    if (filterText && filteredTree) {
      const collectFolders = (nodes: TreeNode[]): string[] => {
        return nodes.flatMap(node => {
          if (node.type === 'folder') {
            return [node.path, ...collectFolders(node.children)]
          }
          return []
        })
      }
      setExpandedFolders(new Set(collectFolders(filteredTree)))
    }
  }, [filterText, filteredTree])

  // Ref para evitar re-expansão desnecessária
  const lastExpandedPath = useRef<string | null>(null)

  // Auto-expand folders to show current document when navigating via URL
  useEffect(() => {
    if (!currentPath || currentPath === lastExpandedPath.current) return

    // Extrai as pastas ancestrais do caminho atual
    // Ex: "DOCUMENTACAO/Topicos/arquivo.md" -> ["DOCUMENTACAO/", "DOCUMENTACAO/Topicos/"]
    const parts = currentPath.split('/')
    if (parts.length <= 1) return // Arquivo na raiz, nada a expandir

    const ancestorFolders: string[] = []
    for (let i = 0; i < parts.length - 1; i++) {
      // Adiciona '/' no final para bater com o formato da árvore
      ancestorFolders.push(parts.slice(0, i + 1).join('/') + '/')
    }

    if (ancestorFolders.length > 0) {
      setExpandedFolders(prev => {
        const next = new Set(prev)
        ancestorFolders.forEach(folder => next.add(folder))
        return next
      })
      lastExpandedPath.current = currentPath
    }
  }, [currentPath])

  // Ref para o container da árvore (para scroll)
  const treeContainerRef = useRef<HTMLDivElement>(null)

  // Scroll para o item ativo após expandir pastas
  useEffect(() => {
    if (!currentPath || !treeContainerRef.current) return

    // Pequeno delay para garantir que as pastas foram expandidas e renderizadas
    const timer = setTimeout(() => {
      const activeItem = treeContainerRef.current?.querySelector('[data-active="true"]')
      if (activeItem) {
        activeItem.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
      }
    }, 100)

    return () => clearTimeout(timer)
  }, [currentPath, expandedFolders])

  // Handle file click
  const handleFileClick = (node: TreeNode) => {
    if (node.type === 'file') {
      navigate(node.path)
    } else {
      toggleFolder(node.path)
    }
  }

  // Handle tag click
  const handleTagClick = (tag: Tag) => {
    searchByTag(tag.name)
  }

  // Render tree node recursively
  const renderNode = (node: TreeNode, depth = 0) => {
    const isExpanded = expandedFolders.has(node.path)
    const isActive = currentPath === node.path
    const isFolder = node.type === 'folder'

    return (
      <div key={node.id}>
        <button
          onClick={() => handleFileClick(node)}
          data-active={isActive}
          className={`
            w-full flex items-center gap-1.5 px-2 py-1.5 text-left text-sm
            hover:bg-gray-100 dark:hover:bg-slate-800 rounded-md
            ${isActive ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400' : 'text-gray-700 dark:text-slate-300'}
          `}
          style={{ paddingLeft: `${depth * 12 + 8}px` }}
        >
          {/* Expand/Collapse Icon */}
          {isFolder ? (
            <span className="w-4 h-4 flex items-center justify-center">
              {isExpanded ? (
                <ChevronDown size={14} className="text-gray-400" />
              ) : (
                <ChevronRight size={14} className="text-gray-400" />
              )}
            </span>
          ) : (
            <span className="w-4" />
          )}

          {/* Icon */}
          {isFolder ? (
            isExpanded ? (
              <FolderOpen size={16} className="text-amber-500 flex-shrink-0" />
            ) : (
              <Folder size={16} className="text-amber-500 flex-shrink-0" />
            )
          ) : (
            <FileText size={16} className="text-gray-400 dark:text-slate-500 flex-shrink-0" />
          )}

          {/* Label */}
          <span className="truncate">{node.label}</span>
        </button>

        {/* Children */}
        {isFolder && isExpanded && node.children.length > 0 && (
          <div>
            {node.children.map(child => renderNode(child, depth + 1))}
          </div>
        )}
      </div>
    )
  }

  // Render tags
  const renderTags = () => {
    if (!tags || tags.length === 0) {
      return (
        <div className="p-4 text-sm text-gray-500 dark:text-slate-400 text-center">
          Nenhuma tag encontrada
        </div>
      )
    }

    return (
      <div className="p-3 space-y-2">
        {tags.map(tag => (
          <button
            key={tag.name}
            onClick={() => handleTagClick(tag)}
            className="flex items-center justify-between w-full px-3 py-2 text-sm rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-700 dark:text-slate-300"
          >
            <span className="flex items-center gap-2">
              <TagIcon size={14} className="text-gray-400" />
              {tag.name}
            </span>
            <span className="text-xs text-gray-400 bg-gray-100 dark:bg-slate-800 px-2 py-0.5 rounded-full">
              {tag.count}
            </span>
          </button>
        ))}
      </div>
    )
  }

  if (isLoadingTree) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-emerald-500" />
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col">
      {/* View Mode Tabs */}
      <div className="flex border-b border-gray-200 dark:border-slate-700">
        <button
          onClick={() => setViewMode('tree')}
          className={`flex-1 px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            viewMode === 'tree'
              ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400'
              : 'border-transparent text-gray-500 dark:text-slate-400 hover:text-gray-700 dark:hover:text-slate-300'
          }`}
        >
          Arquivos
        </button>
        <button
          onClick={() => setViewMode('tags')}
          className={`flex-1 px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            viewMode === 'tags'
              ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400'
              : 'border-transparent text-gray-500 dark:text-slate-400 hover:text-gray-700 dark:hover:text-slate-300'
          }`}
        >
          Tags
        </button>
      </div>

      {/* Filter (only for tree view) */}
      {viewMode === 'tree' && (
        <div className="p-2 border-b border-gray-200 dark:border-slate-700">
          <div className="relative">
            <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={filterText}
              onChange={e => setFilterText(e.target.value)}
              placeholder="Filtrar arquivos..."
              className="w-full pl-8 pr-3 py-1.5 text-sm bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-md focus:outline-none focus:ring-1 focus:ring-emerald-500 text-gray-700 dark:text-slate-300"
            />
          </div>
        </div>
      )}

      {/* Content */}
      <div ref={treeContainerRef} className="flex-1 overflow-auto p-2">
        {viewMode === 'tree' ? (
          filteredTree && filteredTree.length > 0 ? (
            filteredTree.map(node => renderNode(node))
          ) : (
            <div className="p-4 text-sm text-gray-500 dark:text-slate-400 text-center">
              {filterText ? 'Nenhum arquivo encontrado' : 'Biblioteca vazia'}
            </div>
          )
        ) : (
          renderTags()
        )}
      </div>
    </div>
  )
}
