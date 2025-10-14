/**
 * Importa e retorna o conteúdo de um arquivo markdown
 * da pasta docs/atlas/apresentacao/
 *
 * @param filename - Nome do arquivo sem extensão (ex: 'Home', 'Recrutamento-Automatizado')
 * @returns Conteúdo do arquivo markdown como string
 */
export function getMarkdownContent(filename: string): string {
  // Vite permite import dinâmico com ?raw para arquivos markdown
  // import.meta.glob carrega todos os arquivos .md de forma eager
  const modules = import.meta.glob('../../../docs/atlas/apresentacao/*.md', {
    as: 'raw',
    eager: true
  }) as Record<string, string>

  const path = `../../../docs/atlas/apresentacao/${filename}.md`

  if (!modules[path]) {
    console.error(`Arquivo markdown não encontrado: ${path}`)
    console.log('Arquivos disponíveis:', Object.keys(modules))
    return `# Erro\n\nArquivo ${filename}.md não encontrado.`
  }

  return modules[path]
}

/**
 * Lista dos arquivos markdown disponíveis
 */
export const availableMarkdownFiles = [
  'Home',
  'Recrutamento-Automatizado',
  'Memória-de-Entrevista',
  'Dashboard-Analítico',
  'Chat-Analítico-com-IA',
  'Humanização-de-Relatórios',
  'Assistente-de-Expectativas-Inteligente',
  'Matching-Inteligente-Candidato-Assistido',
  'Plataforma-de-Gestão-para-o-CiaPrime'
] as const
