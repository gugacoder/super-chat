/**
 * TableWithViewButton - Wrapper para tabelas markdown com botão de view
 * Adiciona botão overlay que abre tabela no sidebar com CSVViewer
 */

import React, { useState } from 'react'
import { Maximize2 } from 'lucide-react'
import { htmlTableToCSV, isTableTooLarge, generateTableTitle } from '@/utils/csvConverter'
import { generateTableArtifactId } from '@/utils/artifactId'
import type { ContentBlock } from '@/types/streaming'

interface TableWithViewButtonProps {
  children: React.ReactNode
  tableIndex: number
  messageId: string
  onCreateArtifact: (artifact: ContentBlock) => void
}

export const TableWithViewButton: React.FC<TableWithViewButtonProps> = ({
  children,
  tableIndex,
  messageId,
  onCreateArtifact,
}) => {
  // ✅ Callback ref pattern para acesso confiável ao DOM
  const [tableElement, setTableElement] = useState<HTMLTableElement | null>(null)

  const handleViewTable = () => {
    try {
      if (!tableElement) {
        console.error('Table element not available')
        return
      }

      // Validar tamanho
      if (isTableTooLarge(tableElement)) {
        // TODO: Mostrar AlertDialog (não alert!)
        console.warn('Table too large (>1000 cells)')
        return
      }

      // Converter para CSV
      const csvContent = htmlTableToCSV(tableElement)

      if (!csvContent || csvContent.trim().length === 0) {
        console.warn('Table conversion resulted in empty CSV')
        return
      }

      // Gerar metadata
      const artifactId = generateTableArtifactId(messageId, tableIndex)
      const title = generateTableTitle(tableElement, tableIndex)
      const rowCount =
        tableElement.querySelectorAll('tbody tr').length || tableElement.rows.length

      // Criar artifact
      const artifact: ContentBlock = {
        type: 'artifact',
        text: csvContent,
        metadata: {
          id: artifactId,
          title: title,
          filename: `table-${rowCount}-rows.csv`,
          mimetype: 'text/csv',
          createdAt: new Date().toISOString(),
        },
      }

      // Disparar criação
      onCreateArtifact(artifact)
    } catch (error) {
      console.error('Failed to convert table to CSV:', error)
      // TODO: Toast notification para usuário
    }
  }

  return (
    <div className="group my-4">
      {/* Barra de ação discreta acima da tabela */}
      <div
        className="opacity-0 group-hover:opacity-100 transition-opacity duration-200
                   flex items-center justify-end gap-2 mb-1 px-2 py-1"
      >
        <button
          onClick={handleViewTable}
          className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-slate-400
                     hover:text-gray-700 dark:hover:text-slate-200
                     transition-colors"
          title="Abrir tabela no visualizador rico"
          aria-label="View table in rich viewer"
        >
          <Maximize2 className="w-3.5 h-3.5" />
          <span>Visualizar tabela</span>
        </button>
      </div>

      {/* Tabela */}
      <div
        ref={(node) => {
          // Callback ref: encontra primeiro <table> dentro
          if (node) {
            const table = node.querySelector('table')
            setTableElement(table)
          }
        }}
      >
        {children}
      </div>
    </div>
  )
}
