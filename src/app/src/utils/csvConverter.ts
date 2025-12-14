/**
 * CSV Converter Utilities
 * Converte tabelas HTML para formato CSV usando papaparse
 */

import Papa from 'papaparse'

/**
 * Converte HTML table element para CSV string usando papaparse
 * Handles: vírgulas, quotes, newlines, tabelas sem headers
 */
export function htmlTableToCSV(table: HTMLTableElement): string {
  const data = extractTableData(table)
  return Papa.unparse(data, {
    quotes: true, // Quote all fields
    delimiter: ',',
    newline: '\n',
  })
}

/**
 * Extrai dados da table HTML
 * Returns: array de objetos { header1: value1, header2: value2, ... }
 */
function extractTableData(table: HTMLTableElement): Record<string, string>[] {
  const thead = table.querySelector('thead')
  const tbody = table.querySelector('tbody')

  // Determinar número máximo de colunas (pode variar entre header e body)
  const dataRows = tbody?.rows || table.rows
  let maxCols = 0

  // Contar colunas no header
  if (thead && thead.rows.length > 0) {
    maxCols = Math.max(maxCols, thead.rows[0].cells.length)
  }

  // Contar colunas no body
  for (let i = 0; i < dataRows.length; i++) {
    maxCols = Math.max(maxCols, dataRows[i].cells.length)
  }

  // Extract headers
  let headers: string[] = []
  if (thead && thead.rows.length > 0) {
    const headerCells = Array.from(thead.rows[0].cells)
    headers = headerCells.map((th) => th.textContent?.trim() || '')
  }

  // Garantir que temos headers para todas as colunas
  // (caso o body tenha mais colunas que o header)
  while (headers.length < maxCols) {
    headers.push(`Column${headers.length + 1}`)
  }

  // Se não tínhamos headers, gerar automáticos
  if (headers.every(h => !h)) {
    headers = Array.from({ length: maxCols }, (_, i) => `Column${i + 1}`)
  }

  // Extract rows
  const rows: Record<string, string>[] = []

  for (let i = 0; i < dataRows.length; i++) {
    const row = dataRows[i]
    const cells = Array.from(row.cells)
    const rowData: Record<string, string> = {}

    // Processar todas as colunas possíveis
    for (let j = 0; j < maxCols; j++) {
      const header = headers[j] || `Column${j + 1}`
      rowData[header] = cells[j]?.textContent?.trim() || ''
    }

    rows.push(rowData)
  }

  return rows
}

/**
 * Valida se tabela não é muito grande para conversão
 */
export function isTableTooLarge(table: HTMLTableElement): boolean {
  const MAX_CELLS = 1000
  const rows = table.rows.length
  const cols = table.rows[0]?.cells.length || 0
  return rows * cols > MAX_CELLS
}

/**
 * Gera título inteligente para tabela
 */
export function generateTableTitle(table: HTMLTableElement, index: number): string {
  // Try caption element
  const caption = table.querySelector('caption')
  if (caption?.textContent?.trim()) {
    return caption.textContent.trim()
  }

  // Try headers summary (se 3 ou menos colunas)
  const thead = table.querySelector('thead')
  if (thead) {
    const headers = Array.from(thead.rows[0]?.cells || [])
      .map((th) => th.textContent?.trim())
      .filter(Boolean)

    if (headers.length > 0 && headers.length <= 3) {
      return headers.join(', ')
    }
  }

  // Fallback: contagem de linhas
  const rowCount = table.querySelectorAll('tbody tr').length || table.rows.length
  return `Tabela (${rowCount} linhas)`
}
