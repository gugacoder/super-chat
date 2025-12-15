/**
 * DocsMenu - Menu hierárquico de navegação baseado no menu.json
 */

import { useState } from 'react'
import { ChevronDown, ChevronRight } from 'lucide-react'
import { useDocs } from '@/hooks/useDocs'
import type { MenuItem } from '@/types/docs'
import * as LucideIcons from 'lucide-react'

interface DocsMenuProps {
  /** Callback chamado quando um item é selecionado (para fechar o painel hover) */
  onSelectItem?: () => void
}

interface DocsMenuItemProps {
  item: MenuItem
  level?: number
  onSelectItem?: () => void
}

// Mapeamento de nomes de ícones para componentes
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  home: LucideIcons.Home,
  wallet: LucideIcons.Wallet,
  'bar-chart-3': LucideIcons.BarChart3,
  'arrow-left-right': LucideIcons.ArrowLeftRight,
  repeat: LucideIcons.Repeat,
  users: LucideIcons.Users,
  'user-search': LucideIcons.UserSearch,
  'user-plus': LucideIcons.UserPlus,
  'clipboard-check': LucideIcons.ClipboardCheck,
  'heart-pulse': LucideIcons.HeartPulse,
  'file-text': LucideIcons.FileText,
  pill: LucideIcons.Pill,
  'calendar-clock': LucideIcons.CalendarClock,
  briefcase: LucideIcons.Briefcase,
  'message-circle': LucideIcons.MessageCircle,
  'file-signature': LucideIcons.FileSignature,
  settings: LucideIcons.Settings,
  'sliders-horizontal': LucideIcons.SlidersHorizontal,
  'graduation-cap': LucideIcons.GraduationCap,
  database: LucideIcons.Database,
}

function DocsMenuItem({ item, level = 0, onSelectItem }: DocsMenuItemProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const { loadDoc, currentDoc } = useDocs()
  const hasChildren = item.children && item.children.length > 0

  // Verifica se este item ou algum filho está ativo
  const isActive = currentDoc?.filename === item.arquivo
  const hasActiveChild = item.children?.some(
    (child) => currentDoc?.filename === child.arquivo
  )

  // Ícone do item
  const IconComponent = iconMap[item.icone || 'file-text'] || LucideIcons.FileText

  const handleClick = () => {
    if (hasChildren) {
      setIsExpanded(!isExpanded)
    }
    loadDoc(item.pasta, item.arquivo)
    // Notifica que um item foi selecionado
    onSelectItem?.()
  }

  return (
    <div>
      <button
        onClick={handleClick}
        className={`
          w-full flex items-center gap-2 px-3 py-2 text-sm rounded-lg
          transition-colors text-left
          ${isActive
            ? 'bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-light font-medium'
            : 'text-gray-700 dark:text-slate-300 hover:bg-interactive-hover'
          }
        `}
        style={{ paddingLeft: `${12 + level * 16}px` }}
      >
        {/* Seta de expansão */}
        {hasChildren ? (
          <span className="flex-shrink-0 w-4">
            {isExpanded || hasActiveChild ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
          </span>
        ) : (
          <span className="w-4" />
        )}

        {/* Ícone */}
        <IconComponent className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-primary dark:text-primary-light' : ''}`} />

        {/* Label */}
        <span className="flex-1 truncate">{item.titulo}</span>
      </button>

      {/* Children */}
      {hasChildren && (isExpanded || hasActiveChild) && (
        <div className="mt-0.5">
          {item.children!.map((child) => (
            <DocsMenuItem
              key={`${child.pasta}/${child.arquivo}`}
              item={child}
              level={level + 1}
              onSelectItem={onSelectItem}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export function DocsMenu({ onSelectItem }: DocsMenuProps) {
  const { menu, isLoadingMenu } = useDocs()

  if (isLoadingMenu) {
    return (
      <div className="space-y-2 px-3 py-2">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-8 bg-gray-100 dark:bg-surface-elevated rounded-lg animate-pulse" />
        ))}
      </div>
    )
  }

  if (!menu || menu.items.length === 0) {
    return (
      <div className="px-3 py-2 text-sm text-gray-400 dark:text-slate-500">
        Nenhum item no menu
      </div>
    )
  }

  return (
    <div className="space-y-0.5">
      {menu.items.map((item) => (
        <DocsMenuItem
          key={`${item.pasta}/${item.arquivo}`}
          item={item}
          onSelectItem={onSelectItem}
        />
      ))}
    </div>
  )
}
