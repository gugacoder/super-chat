/**
 * SessionItem - Item individual na lista de sessões
 * Suporta edição inline do título
 */

import { useState, useRef, useEffect } from 'react'
import { MessageSquare, Pencil, Check, X, Loader2, Trash2, Info } from 'lucide-react'
import { SessionListItem, SessionInfo } from '@/types/session'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { SessionInfoDialog } from './SessionInfoDialog'

interface SessionItemProps {
  session: SessionListItem
  isActive: boolean
  isLoading?: boolean
  onSelect: (sessionId: string) => void
  onRename: (sessionId: string, newTitle: string) => Promise<void>
  onDelete: (sessionId: string) => Promise<void>
  onGetInfo: (sessionId: string) => Promise<SessionInfo>
}

/**
 * Formata timestamp para data relativa
 */
function formatRelativeDate(timestamp: number): string {
  const date = new Date(timestamp)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
  const diffMinutes = Math.floor(diffMs / (1000 * 60))

  if (diffMinutes < 1) return 'Agora'
  if (diffMinutes < 60) return `Há ${diffMinutes} min`
  if (diffHours < 24) return `Há ${diffHours}h`
  if (diffDays === 1) return 'Ontem'
  if (diffDays < 7) return `Há ${diffDays} dias`

  return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })
}

export function SessionItem({ session, isActive, isLoading, onSelect, onRename, onDelete, onGetInfo }: SessionItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(session.title)
  const [isSaving, setIsSaving] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [showInfoDialog, setShowInfoDialog] = useState(false)
  const [sessionInfo, setSessionInfo] = useState<SessionInfo | null>(null)
  const [isLoadingInfo, setIsLoadingInfo] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  // Foca no input quando entra em modo de edição
  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [isEditing])

  const handleStartEdit = (e: React.MouseEvent) => {
    e.stopPropagation()
    setEditValue(session.title)
    setIsEditing(true)
  }

  const handleCancelEdit = () => {
    setIsEditing(false)
    setEditValue(session.title)
  }

  const handleSaveEdit = async () => {
    const trimmedValue = editValue.trim()
    if (!trimmedValue || trimmedValue === session.title) {
      handleCancelEdit()
      return
    }

    setIsSaving(true)
    try {
      await onRename(session.id, trimmedValue)
      setIsEditing(false)
    } catch {
      // Erro já logado no context
      setEditValue(session.title)
    } finally {
      setIsSaving(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSaveEdit()
    } else if (e.key === 'Escape') {
      handleCancelEdit()
    }
  }

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    setShowDeleteConfirm(true)
  }

  const handleInfoClick = async (e: React.MouseEvent) => {
    e.stopPropagation()
    setShowInfoDialog(true)
    setIsLoadingInfo(true)
    try {
      const info = await onGetInfo(session.id)
      setSessionInfo(info)
    } catch {
      // Erro já logado no context
      setSessionInfo(null)
    } finally {
      setIsLoadingInfo(false)
    }
  }

  const handleConfirmDelete = async () => {
    setIsDeleting(true)
    try {
      await onDelete(session.id)
      setShowDeleteConfirm(false)
    } catch {
      // Erro já logado no context
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <div
      onClick={() => !isEditing && !isLoading && !isDeleting && onSelect(session.id)}
      className={`
        group relative p-3 rounded-lg transition-all duration-300
        ${isDeleting
          ? 'opacity-0 -translate-x-4 scale-95 pointer-events-none'
          : ''
        }
        ${isLoading
          ? 'cursor-wait opacity-70'
          : isDeleting ? '' : 'cursor-pointer'
        }
        ${isActive
          ? 'bg-interactive-selected border-l-2 border-primary'
          : 'hover:bg-interactive-hover border-l-2 border-transparent'
        }
      `}
    >
      <div className="flex items-start gap-2">
        {isLoading ? (
          <Loader2 className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary animate-spin" />
        ) : (
          <MessageSquare className={`
            w-4 h-4 mt-0.5 flex-shrink-0
            ${isActive
              ? 'text-primary dark:text-primary-light'
              : 'text-gray-400 dark:text-slate-500'
            }
          `} />
        )}

        <div className="flex-1 min-w-0">
          {isEditing ? (
            <div className="flex items-center gap-1">
              <input
                ref={inputRef}
                type="text"
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                onKeyDown={handleKeyDown}
                onBlur={handleSaveEdit}
                disabled={isSaving}
                maxLength={100}
                className="
                  flex-1 px-2 py-0.5 text-sm rounded
                  bg-surface-elevated
                  text-gray-900 dark:text-white
                  border border-surface-border
                  focus:outline-none focus:ring-1 focus:ring-primary
                  disabled:opacity-50
                "
              />
              {isSaving ? (
                <Loader2 className="w-4 h-4 text-gray-400 animate-spin" />
              ) : (
                <>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleSaveEdit() }}
                    className="p-0.5 hover:bg-interactive-hover rounded"
                  >
                    <Check className="w-3.5 h-3.5 text-green-500" />
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleCancelEdit() }}
                    className="p-0.5 hover:bg-interactive-hover rounded"
                  >
                    <X className="w-3.5 h-3.5 text-gray-400" />
                  </button>
                </>
              )}
            </div>
          ) : (
            <>
              <h4 className={`
                text-sm font-medium truncate
                ${isActive
                  ? 'text-primary dark:text-primary-light'
                  : 'text-gray-900 dark:text-slate-100'
                }
              `}>
                {session.title}
              </h4>
              <p className="text-xs text-gray-500 dark:text-slate-400 mt-0.5">
                {formatRelativeDate(session.updatedAt)}
              </p>
            </>
          )}
        </div>

        {/* Botões de ação - só aparecem no hover quando não está editando */}
        {!isEditing && (
          <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={handleStartEdit}
              disabled={isDeleting}
              className="
                p-1 rounded hover:bg-interactive-hover
                disabled:opacity-50 disabled:cursor-not-allowed
              "
              title="Renomear"
            >
              <Pencil className="w-3.5 h-3.5 text-gray-400 dark:text-slate-500 hover:text-blue-500 dark:hover:text-blue-400" />
            </button>
            <button
              onClick={handleInfoClick}
              disabled={isDeleting}
              className="
                p-1 rounded hover:bg-blue-100 dark:hover:bg-blue-900/30
                disabled:opacity-50 disabled:cursor-not-allowed
              "
              title="Informações"
            >
              <Info className="w-3.5 h-3.5 text-gray-400 dark:text-slate-500 hover:text-blue-500 dark:hover:text-blue-400" />
            </button>
            <button
              onClick={handleDeleteClick}
              disabled={isDeleting}
              className="
                p-1 rounded hover:bg-red-100 dark:hover:bg-red-900/30
                disabled:opacity-50 disabled:cursor-not-allowed
              "
              title="Excluir"
            >
              {isDeleting ? (
                <Loader2 className="w-3.5 h-3.5 text-gray-400 animate-spin" />
              ) : (
                <Trash2 className="w-3.5 h-3.5 text-gray-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400" />
              )}
            </button>
          </div>
        )}
      </div>

      {/* Dialog de confirmação de exclusão */}
      <ConfirmDialog
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={handleConfirmDelete}
        title="Excluir conversa"
        message={`Tem certeza que deseja excluir "${session.title}"? Esta ação não pode ser desfeita.`}
        variant="error"
        confirmText="Excluir"
        cancelText="Cancelar"
      />

      {/* Dialog de informações da sessão */}
      <SessionInfoDialog
        isOpen={showInfoDialog}
        onClose={() => setShowInfoDialog(false)}
        sessionInfo={sessionInfo}
        isLoading={isLoadingInfo}
      />
    </div>
  )
}
