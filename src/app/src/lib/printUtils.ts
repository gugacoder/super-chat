/**
 * Utilitários para impressão de mensagens do chat
 * Converte MessageContent para HTML formatado e abre dialog de impressão
 */

import { MessageContent, ContentBlock, EventSeverity } from '@/types/streaming'
import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkGfm from 'remark-gfm'
import remarkHtml from 'remark-html'

/**
 * Converte markdown para HTML usando unified (mesmos plugins que ReactMarkdown)
 */
function markdownToHTML(markdown: string): string {
  try {
    const result = unified()
      .use(remarkParse)
      .use(remarkGfm)
      .use(remarkHtml, { sanitize: false })
      .processSync(markdown)

    return String(result)
  } catch (error) {
    console.error('Erro ao converter markdown para HTML:', error)
    return `<p>${escapeHtml(markdown)}</p>`
  }
}

/**
 * Escapa HTML em texto plano
 */
function escapeHtml(text: string): string {
  const div = document.createElement('div')
  div.textContent = text
  return div.innerHTML
}

/**
 * Resolve URLs relativas de imagens para absolutas
 */
function resolveImageUrl(src: string): string {
  if (src.startsWith('http') || src.startsWith('data:')) return src
  try {
    return new URL(src, window.location.href).href
  } catch {
    return src
  }
}

/**
 * Processa HTML convertido para adicionar estilos inline e resolver URLs
 */
function processHTML(html: string): string {
  // Resolver URLs de imagens
  html = html.replace(/<img\s+([^>]*\s)?src="([^"]+)"/gi, (match, attrs, src) => {
    const resolvedSrc = resolveImageUrl(src)
    return `<img ${attrs || ''}src="${resolvedSrc}"`
  })

  // Detectar e substituir blocos Mermaid
  html = html.replace(/<code class="language-mermaid">[\s\S]*?<\/code>/gi, () => {
    return '<div class="mermaid-placeholder" style="padding: 1rem; background: #f5f5f5; border: 1px dashed #999; text-align: center; color: #666; font-family: Arial, sans-serif;">[Diagrama Mermaid - não disponível na impressão]</div>'
  })

  return html
}

/**
 * Renderiza um bloco de evento com cores baseadas em severity
 */
function renderEventBlock(text: string, severity?: EventSeverity): string {
  const severityMap: Record<string, { color: string; bg: string; label: string }> = {
    warning: { color: '#ff9800', bg: '#fff8e1', label: 'Aviso' },
    error: { color: '#f44336', bg: '#ffebee', label: 'Erro' },
    success: { color: '#4caf50', bg: '#e8f5e9', label: 'Sucesso' },
    info: { color: '#2196f3', bg: '#e3f2fd', label: 'Info' },
    default: { color: '#2196f3', bg: '#e3f2fd', label: 'Info' }
  }

  const style = severityMap[severity || 'info'] || severityMap.default

  return `
    <div class="event-block event-${severity || 'info'}" style="
      padding: 0.75rem;
      margin: 1rem 0;
      border-left: 4px solid ${style.color};
      background: ${style.bg};
      page-break-inside: avoid;
      font-family: Arial, sans-serif;
    ">
      <strong style="color: ${style.color};">${style.label}:</strong>
      <p style="margin: 0.5rem 0 0 0; color: #333;">${escapeHtml(text)}</p>
    </div>
  `
}

/**
 * Renderiza um artifact como badge
 */
function renderArtifactBlock(block: ContentBlock): string {
  const title = block.metadata?.title || 'Artifact'
  const description = block.metadata?.description || ''

  return `
    <div class="artifact-badge" style="
      padding: 0.75rem;
      margin: 1rem 0;
      border: 2px solid #9c27b0;
      border-radius: 8px;
      background: #f3e5f5;
      page-break-inside: avoid;
      font-family: Arial, sans-serif;
    ">
      <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
        <span style="font-size: 1.2rem;">📎</span>
        <strong style="color: #9c27b0;">${escapeHtml(title)}</strong>
      </div>
      ${description ? `<p style="margin: 0; color: #666; font-size: 0.9rem;">${escapeHtml(description)}</p>` : ''}
    </div>
  `
}

/**
 * Renderiza um embed como caixa informativa
 */
function renderEmbedBlock(text: string): string {
  return `
    <div class="embed-block" style="
      padding: 1rem;
      margin: 1rem 0;
      border: 1px solid #ddd;
      border-radius: 8px;
      background: #f9f9f9;
      page-break-inside: avoid;
      font-family: Arial, sans-serif;
    ">
      <div style="color: #333;">${markdownToHTML(text)}</div>
    </div>
  `
}

/**
 * Renderiza um bloco de thinking (pensamento da IA)
 */
function renderThinkingBlock(block: ContentBlock): string {
  if (!block.thinkingBlock) return ''

  const thoughts = block.thinkingBlock.thoughts || []
  const thoughtsHTML = thoughts.map(thought =>
    `<p style="margin: 0.5rem 0; color: #555; font-style: italic;">${escapeHtml(thought)}</p>`
  ).join('')

  return `
    <details class="thinking-block" style="
      padding: 0.75rem;
      margin: 1rem 0;
      border: 1px solid #ccc;
      border-radius: 8px;
      background: #fafafa;
      page-break-inside: avoid;
      font-family: Arial, sans-serif;
    ">
      <summary style="
        cursor: pointer;
        font-weight: bold;
        color: #666;
        margin-bottom: 0.5rem;
      ">💭 Processo de Raciocínio</summary>
      <div style="margin-top: 0.5rem;">
        ${thoughtsHTML}
      </div>
    </details>
  `
}

/**
 * Converte MessageContent para HTML formatado para impressão
 * @param content - Conteúdo da mensagem (novo formato ou string legacy)
 * @param excludeThinking - Se true, exclui blocos de thinking
 * @returns HTML string formatado
 */
export function convertMessageContentToHTML(
  content: MessageContent | string,
  excludeThinking: boolean
): string {
  // Formato legacy: string simples
  if (typeof content === 'string') {
    return processHTML(markdownToHTML(content))
  }

  // Novo formato: MessageContent com blocks
  if (!content.blocks || !Array.isArray(content.blocks)) {
    return '<p style="color: #999; font-style: italic;">Conteúdo vazio</p>'
  }

  // Filtrar blocos
  const blocksToRender = content.blocks.filter(block => {
    if (excludeThinking && block.type === 'thinking') return false
    return true
  })

  // Verificar se sobrou algum bloco
  if (blocksToRender.length === 0) {
    return ''
  }

  // Renderizar cada bloco baseado no tipo
  const htmlParts = blocksToRender.map(block => {
    switch (block.type) {
      case 'block':
        return processHTML(markdownToHTML(block.text || ''))

      case 'event':
        return renderEventBlock(block.text || '', block.severity)

      case 'artifact':
        return renderArtifactBlock(block)

      case 'embed':
        return renderEmbedBlock(block.text || '')

      case 'thinking':
        return renderThinkingBlock(block)

      default:
        return ''
    }
  }).filter(html => html.length > 0)

  return htmlParts.join('\n')
}

/**
 * Formata timestamp para exibição
 * @param date - Data a formatar
 * @param format - 'short' para título, 'full' para timestamp completo
 */
export function formatTimestamp(date: Date, format: 'short' | 'full'): string {
  const dateObj = date instanceof Date ? date : new Date(date)

  if (format === 'short') {
    return dateObj.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  // format === 'full'
  return dateObj.toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

/**
 * Gera estilos CSS otimizados para impressão
 */
export function generatePrintStyles(): string {
  return `
    @media print {
      @page {
        margin: 2cm;
        size: A4;
      }

      body {
        background: white !important;
        color: black !important;
        font-family: Georgia, 'Times New Roman', serif;
        font-size: 11pt;
        line-height: 1.6;
      }

      .no-print {
        display: none !important;
      }

      /* Message blocks */
      .message-block {
        margin-bottom: 1.5rem;
        page-break-inside: avoid;
        border-radius: 8px;
      }

      .message-user {
        background: #f5f5f5;
        border-left: 4px solid #0066cc;
        padding: 1rem;
        margin-left: 20%;
      }

      .message-assistant {
        background: #fafafa;
        border-left: 4px solid #666;
        padding: 1rem;
        margin-right: 20%;
      }

      .message-role {
        font-weight: bold;
        font-size: 10pt;
        color: #333;
        margin-bottom: 0.5rem;
      }

      .message-timestamp {
        font-size: 9pt;
        color: #666;
        margin-top: 0.5rem;
        border-top: 1px solid #ddd;
        padding-top: 0.5rem;
      }

      /* Typography */
      h1, h2, h3, h4, h5, h6 {
        page-break-after: avoid;
        color: black;
        font-family: Georgia, 'Times New Roman', serif;
      }

      h1 { font-size: 18pt; margin: 1rem 0 0.5rem 0; }
      h2 { font-size: 16pt; margin: 0.8rem 0 0.4rem 0; }
      h3 { font-size: 14pt; margin: 0.6rem 0 0.3rem 0; }

      p {
        margin: 0.5rem 0;
        orphans: 3;
        widows: 3;
      }

      /* Code blocks */
      pre {
        background: #f8f8f8 !important;
        border: 1px solid #ddd !important;
        padding: 1rem !important;
        overflow-x: auto;
        page-break-inside: avoid;
        font-family: 'Courier New', Courier, monospace !important;
        font-size: 10pt;
        line-height: 1.4;
      }

      code {
        background: #f0f0f0 !important;
        padding: 0.2rem 0.4rem !important;
        font-family: 'Courier New', Courier, monospace !important;
        font-size: 10pt;
        border-radius: 3px;
      }

      pre code {
        background: transparent !important;
        padding: 0 !important;
      }

      /* Tables */
      table {
        border-collapse: collapse;
        width: 100%;
        page-break-inside: avoid;
        margin: 1rem 0;
        font-size: 10pt;
      }

      th, td {
        border: 1px solid #ddd;
        padding: 0.5rem;
        text-align: left;
      }

      th {
        background: #f0f0f0 !important;
        font-weight: bold;
        color: black !important;
      }

      /* Lists */
      ul, ol {
        margin: 0.5rem 0;
        padding-left: 2rem;
      }

      li {
        margin: 0.25rem 0;
      }

      /* Images */
      img {
        max-width: 100%;
        height: auto;
        page-break-inside: avoid;
        display: block;
        margin: 1rem auto;
      }

      /* Links */
      a {
        color: #0066cc;
        text-decoration: underline;
      }

      a[href]:after {
        content: " (" attr(href) ")";
        font-size: 9pt;
        color: #666;
      }

      /* Blockquotes */
      blockquote {
        border-left: 4px solid #ddd;
        padding-left: 1rem;
        margin: 1rem 0;
        color: #555;
        font-style: italic;
      }

      /* Strong/Bold */
      strong, b {
        font-weight: bold;
        color: black;
      }

      /* Emphasis */
      em, i {
        font-style: italic;
      }
    }

    /* Screen styles */
    @media screen {
      body {
        background: white;
        padding: 2rem;
        max-width: 800px;
        margin: 0 auto;
        font-family: Arial, sans-serif;
      }

      .print-container {
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        padding: 2rem;
        background: white;
      }

      .print-header {
        border-bottom: 2px solid #333;
        padding-bottom: 1rem;
        margin-bottom: 2rem;
      }

      .print-header h1 {
        margin: 0;
        font-size: 24pt;
        color: #333;
      }

      .print-date {
        margin: 0.5rem 0 0 0;
        color: #666;
        font-size: 12pt;
      }

      .print-footer {
        margin-top: 2rem;
        padding-top: 1rem;
        border-top: 1px solid #ddd;
        text-align: center;
        color: #999;
        font-size: 10pt;
      }

      .whitespace-pre-wrap {
        white-space: pre-wrap;
        word-wrap: break-word;
      }
    }
  `
}

/**
 * Abre uma nova janela com o conteúdo formatado e dispara o diálogo de impressão
 * @param htmlContent - Conteúdo HTML a imprimir
 * @param title - Título do documento
 */
export function createPrintWindow(htmlContent: string, title: string): void {
  // Abrir nova janela
  const printWindow = window.open('', '_blank')

  if (!printWindow) {
    alert('Não foi possível abrir a janela de impressão. Verifique se pop-ups estão bloqueados.')
    return
  }

  // Template HTML completo
  const fullHTML = `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)}</title>
  <style>
    ${generatePrintStyles()}
  </style>
</head>
<body>
  <div class="print-container">
    <header class="print-header">
      <h1>${escapeHtml(title)}</h1>
      <p class="print-date">${formatTimestamp(new Date(), 'full')}</p>
    </header>

    <main class="print-content">
      ${htmlContent}
    </main>

    <footer class="print-footer">
      <p>Gerado pelo Chat IA - Super Chat</p>
    </footer>
  </div>

  <script>
    // Aguardar carregamento completo antes de imprimir
    window.onload = function() {
      setTimeout(function() {
        window.print();
      }, 250);
    };

    // Opcional: Fechar janela após impressão ou cancelamento
    window.onafterprint = function() {
      window.close();
    };
  </script>
</body>
</html>
  `

  // Escrever HTML na nova janela
  printWindow.document.write(fullHTML)
  printWindow.document.close()
}
