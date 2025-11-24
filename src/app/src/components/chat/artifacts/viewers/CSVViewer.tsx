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

interface CSVViewerProps {
  artifact: ContentBlock
}

/**
 * Parser de CSV simples (substitui por biblioteca se necessário)
 */
function parseCSV(csvText: string): { headers: string[]; rows: Record<string, string>[] } {
  const lines = csvText.trim().split('\n')
  if (lines.length === 0) {
    return { headers: [], rows: [] }
  }

  // Primeira linha: headers
  const headers = lines[0].split(',').map((h) => h.trim().replace(/^"|"$/g, ''))

  // Demais linhas: dados
  const rows = lines.slice(1).map((line) => {
    const values = line.split(',').map((v) => v.trim().replace(/^"|"$/g, ''))
    const row: Record<string, string> = {}
    headers.forEach((header, index) => {
      row[header] = values[index] || ''
    })
    return row
  })

  return { headers, rows }
}

export function CSVViewer({ artifact }: CSVViewerProps) {
  const { metadata, text } = artifact
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState('')
  const [showExportMenu, setShowExportMenu] = useState(false)

  // Parse CSV
  const { headers, rows } = useMemo(() => parseCSV(text), [text])

  // Definir colunas dinamicamente
  const columns = useMemo<ColumnDef<Record<string, string>>[]>(
    () =>
      headers.map((header) => ({
        accessorKey: header,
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
      })),
    [headers]
  )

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
    <div className="flex flex-col h-full bg-white dark:bg-slate-900">
      {/* Toolbar */}
      <div className="flex-shrink-0 flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-slate-700">
        <div className="flex items-center gap-3 flex-1">
          <Search className="w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={globalFilter ?? ''}
            onChange={(e) => setGlobalFilter(e.target.value)}
            placeholder="Buscar em todas as colunas..."
            className="flex-1 px-2 py-1 text-sm bg-transparent border-b border-gray-300 dark:border-slate-600 focus:outline-none focus:border-primary dark:focus:border-primary-light"
          />
        </div>
        {/* Dropdown de Exportação */}
        <div className="relative ml-4">
          <button
            onClick={() => setShowExportMenu(!showExportMenu)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700"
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
              <div className="absolute right-0 mt-1 w-40 bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-gray-200 dark:border-slate-700 z-20 overflow-hidden">
                <button
                  onClick={handleDownloadCSV}
                  className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors flex items-center gap-2"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>CSV</span>
                </button>
                <button
                  onClick={handleDownloadXLSX}
                  className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors flex items-center gap-2"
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
          <thead className="sticky top-0 bg-gray-50 dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700">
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
              <tr key={row.id} className="hover:bg-gray-50 dark:hover:bg-slate-800/50">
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
      <div className="flex-shrink-0 flex items-center justify-between px-4 py-3 border-t border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-800">
        <div className="text-sm text-gray-600 dark:text-slate-400">
          {table.getFilteredRowModel().rows.length} linhas
          {globalFilter && ` (filtradas de ${rows.length})`}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            className="px-3 py-1 text-sm rounded bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 hover:bg-gray-50 dark:hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Anterior
          </button>
          <span className="text-sm text-gray-600 dark:text-slate-400">
            Página {table.getState().pagination.pageIndex + 1} de {table.getPageCount()}
          </span>
          <button
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            className="px-3 py-1 text-sm rounded bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 hover:bg-gray-50 dark:hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Próxima
          </button>
        </div>
      </div>
    </div>
  )
}
