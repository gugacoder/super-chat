/**
 * CSVViewer - Visualizador para text/csv com TanStack Table
 * Tabela interativa com sort, filter e download
 */

import { ContentBlock } from '@/types/streaming'
import { useMemo, useState } from 'react'
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  flexRender,
  ColumnDef,
  SortingState,
  ColumnFiltersState,
} from '@tanstack/react-table'
import { ArrowUpDown, ArrowUp, ArrowDown, Download, Search, ChevronDown } from 'lucide-react'
import { saveAs } from 'file-saver'
import * as XLSX from 'xlsx'
import Papa from 'papaparse'

interface CSVViewerProps {
  artifact: ContentBlock
}

type ColumnType = 'currency' | 'number' | 'percent' | 'text'

/**
 * Detecta o tipo de dados de uma coluna baseado nos valores
 */
function detectColumnType(values: string[]): ColumnType {
  const nonEmpty = values.filter(v => v?.trim())
  if (nonEmpty.length === 0) return 'text'

  // Moeda brasileira: R$ 1.234,56 ou R$ -1.234,56
  const currencyPattern = /^R\$\s*-?[\d.,]+$/
  if (nonEmpty.every(v => currencyPattern.test(v))) return 'currency'

  // Porcentagem: 50% ou 50,5%
  const percentPattern = /^-?[\d.,]+%$/
  if (nonEmpty.every(v => percentPattern.test(v))) return 'percent'

  // Número: 1.234,56 ou 1234.56 ou 1234
  const numberPattern = /^-?[\d.,]+$/
  if (nonEmpty.every(v => numberPattern.test(v))) return 'number'

  return 'text'
}

/**
 * Converte string formatada para número
 * Suporta: "R$ 1.234,56" → 1234.56
 */
function parseNumericValue(value: string): number {
  if (!value) return 0

  let clean = value
    .replace(/R\$\s*/g, '')  // Remove "R$"
    .replace(/%/g, '')       // Remove "%"
    .replace(/\s/g, '')      // Remove espaços
    .trim()

  // Formato brasileiro: 1.234,56 → 1234.56
  // Detecta se usa vírgula como decimal
  if (clean.includes(',')) {
    clean = clean.replace(/\./g, '').replace(',', '.')
  }

  const num = parseFloat(clean)
  return isNaN(num) ? 0 : num
}

/**
 * Parser de CSV robusto usando papaparse
 * Handles: vírgulas, quotes, newlines em células
 */
function parseCSV(csvText: string): { headers: string[]; rows: Record<string, string>[] } {
  const result = Papa.parse(csvText, {
    header: true,
    skipEmptyLines: true,
    dynamicTyping: false, // Keep as strings for display
    delimiter: ',',
    newline: '\n',
  })

  if (result.errors.length > 0) {
    console.warn('CSV parsing errors:', result.errors)
  }

  return {
    headers: result.meta.fields || [],
    rows: result.data as Record<string, string>[],
  }
}

export function CSVViewer({ artifact }: CSVViewerProps) {
  const { metadata, text } = artifact
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState('')
  const [showExportMenu, setShowExportMenu] = useState(false)

  // Parse CSV
  const { headers, rows } = useMemo(() => parseCSV(text), [text])

  // Definir colunas dinamicamente com ordenação inteligente
  const columns = useMemo<ColumnDef<Record<string, string>>[]>(() => {
    // Detectar tipo de cada coluna
    const columnTypes = headers.reduce((acc, header) => {
      const values = rows.map(row => row[header] || '')
      acc[header] = detectColumnType(values)
      return acc
    }, {} as Record<string, ColumnType>)

    return headers.map((header) => ({
      // Usar accessorFn ao invés de accessorKey para suportar headers com "." (ex: "Qtd. Contas")
      // accessorKey interpreta "." como acesso a propriedade aninhada
      id: header,
      accessorFn: (row: Record<string, string>) => row[header],
      header: ({ column }) => (
        <button
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          className="flex items-center gap-1.5 font-semibold hover:text-primary dark:hover:text-primary-light transition-colors"
        >
          {header}
          {column.getIsSorted() === 'asc' ? (
            <ArrowUp className="w-3.5 h-3.5" />
          ) : column.getIsSorted() === 'desc' ? (
            <ArrowDown className="w-3.5 h-3.5" />
          ) : (
            <ArrowUpDown className="w-3.5 h-3.5 opacity-50" />
          )}
        </button>
      ),
      cell: ({ getValue }) => (
        <div className="py-2 px-3 text-sm">{getValue() as string}</div>
      ),
      // Função de ordenação customizada baseada no tipo da coluna
      sortingFn: (rowA, rowB, columnId) => {
        const colType = columnTypes[columnId]
        const aVal = rowA.getValue(columnId) as string
        const bVal = rowB.getValue(columnId) as string

        if (colType === 'currency' || colType === 'number' || colType === 'percent') {
          return parseNumericValue(aVal) - parseNumericValue(bVal)
        }

        // Texto: ordenação alfabética com suporte a português
        return (aVal || '').localeCompare(bVal || '', 'pt-BR')
      },
    }))
  }, [headers, rows])

  const table = useReactTable({
    data: rows,
    columns,
    state: {
      sorting,
      columnFilters,
      globalFilter,
    },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: {
        pageSize: 50,
      },
    },
  })

  const handleDownloadCSV = () => {
    const blob = new Blob([text], { type: 'text/csv;charset=utf-8' })
    saveAs(blob, metadata?.filename || 'data.csv')
    setShowExportMenu(false)
  }

  const handleDownloadXLSX = () => {
    // Criar worksheet a partir dos dados
    const worksheet = XLSX.utils.json_to_sheet(rows)

    // Criar workbook
    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Dados')

    // Gerar arquivo e fazer download
    const xlsxFilename = (metadata?.filename || 'data.csv').replace(/\.csv$/i, '.xlsx')
    XLSX.writeFile(workbook, xlsxFilename)
    setShowExportMenu(false)
  }

  if (!metadata) {
    return (
      <div className="p-4 text-center text-gray-500 dark:text-slate-400">
        Artifact sem metadata
      </div>
    )
  }

  if (rows.length === 0) {
    return (
      <div className="p-4 text-center text-gray-500 dark:text-slate-400">
        CSV vazio ou formato inválido
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full bg-surface-base">
      {/* Toolbar */}
      <div className="flex-shrink-0 flex items-center justify-between px-4 py-3 border-b border-surface-border">
        <div className="flex items-center gap-3 flex-1">
          <Search className="w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={globalFilter ?? ''}
            onChange={(e) => setGlobalFilter(e.target.value)}
            placeholder="Buscar em todas as colunas..."
            className="flex-1 px-2 py-1 text-sm bg-transparent border-b border-surface-border focus:outline-none focus:border-primary dark:focus:border-primary-light"
          />
        </div>
        {/* Dropdown de Exportação */}
        <div className="relative ml-4">
          <button
            onClick={() => setShowExportMenu(!showExportMenu)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded bg-gray-100 dark:bg-surface-elevated hover:bg-interactive-hover"
            title="Exportar dados"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Exportar</span>
            <ChevronDown className="w-3 h-3" />
          </button>

          {/* Menu Dropdown */}
          {showExportMenu && (
            <>
              {/* Overlay para fechar ao clicar fora */}
              <div
                className="fixed inset-0 z-10"
                onClick={() => setShowExportMenu(false)}
              />

              {/* Menu */}
              <div className="absolute right-0 mt-1 w-40 bg-surface-elevated rounded-lg shadow-lg border border-surface-border z-20 overflow-hidden">
                <button
                  onClick={handleDownloadCSV}
                  className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-slate-300 hover:bg-interactive-hover transition-colors flex items-center gap-2"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>CSV</span>
                </button>
                <button
                  onClick={handleDownloadXLSX}
                  className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-slate-300 hover:bg-interactive-hover transition-colors flex items-center gap-2"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Excel (XLSX)</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Tabela */}
      <div className="flex-1 overflow-auto">
        <table className="w-full text-left">
          <thead className="sticky top-0 bg-gray-50 dark:bg-surface-elevated border-b border-surface-border">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="px-3 py-2 text-xs text-gray-700 dark:text-slate-300 uppercase tracking-wider"
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(header.column.columnDef.header, header.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-slate-700">
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="hover:bg-interactive-hover/50">
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="text-gray-900 dark:text-slate-100">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Paginação */}
      <div className="flex-shrink-0 flex items-center justify-between px-4 py-3 border-t border-surface-border bg-gray-50 dark:bg-surface-elevated">
        <div className="text-sm text-gray-600 dark:text-slate-400">
          {table.getFilteredRowModel().rows.length} linhas
          {globalFilter && ` (filtradas de ${rows.length})`}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            className="px-3 py-1 text-sm rounded bg-white dark:bg-surface-muted text-gray-600 dark:text-slate-400 border border-surface-border hover:bg-interactive-hover disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Anterior
          </button>
          <span className="text-sm text-gray-600 dark:text-slate-400">
            Página {table.getState().pagination.pageIndex + 1} de {table.getPageCount()}
          </span>
          <button
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            className="px-3 py-1 text-sm rounded bg-white dark:bg-surface-muted text-gray-600 dark:text-slate-400 border border-surface-border hover:bg-interactive-hover disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Próxima
          </button>
        </div>
      </div>
    </div>
  )
}
