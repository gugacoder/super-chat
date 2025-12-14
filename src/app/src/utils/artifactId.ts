/**
 * Artifact ID Generation Utilities
 * Gera IDs determinísticos para artifacts dinâmicos
 */

/**
 * Gera ID determinístico para tabela
 * Previne duplicatas quando mesma tabela é re-renderizada
 */
export function generateTableArtifactId(messageId: string, tableIndex: number): string {
  return `table-${messageId}-${tableIndex}`
}
