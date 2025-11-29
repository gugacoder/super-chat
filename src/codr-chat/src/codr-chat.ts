/**
 * CodrChat - Web Component de Chat com Streaming SSE
 *
 * Uso:
 * <codr-chat
 *   api-url="https://n8n.cia.codr.studio/webhook/api/v1"
 *   theme="auto"
 *   primary-color="#8053BA"
 * ></codr-chat>
 *
 * Eventos:
 * - codr-chat:unauthorized - Quando recebe 401 (sessão expirada)
 * - codr-chat:message-sent - Quando uma mensagem é enviada
 * - codr-chat:message-received - Quando uma resposta é recebida
 * - codr-chat:error - Quando ocorre um erro
 */

import { LitElement, html, PropertyValues } from 'lit'
import { customElement, property, state, query } from 'lit/decorators.js'
import { chatStyles } from './styles'
import { Message, Theme } from './types'
import {
  streamChatCompletion,
  extractTextFromContent,
  fixCallouts,
  generateSessionId,
  UnauthorizedError
} from './chat-service'

@customElement('codr-chat')
export class CodrChat extends LitElement {
  static styles = chatStyles

  // Atributos públicos
  @property({ type: String, attribute: 'api-url' })
  apiUrl = ''

  @property({ type: String })
  theme: Theme = 'auto'

  @property({ type: String, attribute: 'primary-color' })
  primaryColor = '#8053BA'

  // Estado interno
  @state()
  private messages: Message[] = []

  @state()
  private isLoading = false

  @state()
  private inputValue = ''

  @state()
  private sessionId = ''

  @state()
  private currentTheme: 'light' | 'dark' = 'light'

  // Referências DOM
  @query('.chat-messages')
  private messagesContainer!: HTMLDivElement

  // AbortController para cancelar streaming
  private abortController: AbortController | null = null

  // Storage key para tema
  private readonly THEME_STORAGE_KEY = 'codr-chat-theme'

  connectedCallback() {
    super.connectedCallback()
    this.sessionId = generateSessionId()
    this.initTheme()
    this.applyPrimaryColor()
  }

  updated(changedProperties: PropertyValues) {
    if (changedProperties.has('theme')) {
      this.initTheme()
    }
    if (changedProperties.has('primaryColor')) {
      this.applyPrimaryColor()
    }
  }

  /**
   * Inicializa o tema baseado no atributo ou preferência do sistema
   */
  private initTheme() {
    if (this.theme === 'auto') {
      // Verificar localStorage primeiro
      const saved = localStorage.getItem(this.THEME_STORAGE_KEY) as 'light' | 'dark' | null
      if (saved) {
        this.currentTheme = saved
      } else {
        // Usar preferência do sistema
        this.currentTheme = window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light'
      }

      // Ouvir mudanças no sistema
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (this.theme === 'auto' && !localStorage.getItem(this.THEME_STORAGE_KEY)) {
          this.currentTheme = e.matches ? 'dark' : 'light'
          this.updateThemeClass()
        }
      })
    } else {
      this.currentTheme = this.theme
    }
    this.updateThemeClass()
  }

  private updateThemeClass() {
    if (this.currentTheme === 'dark') {
      this.classList.add('dark')
    } else {
      this.classList.remove('dark')
    }
  }

  /**
   * Aplica a cor primária customizada via CSS variable
   */
  private applyPrimaryColor() {
    if (this.primaryColor) {
      this.style.setProperty('--codr-primary', this.primaryColor)
      // Gerar cores derivadas
      this.style.setProperty('--codr-primary-hover', this.adjustColor(this.primaryColor, -15))
      this.style.setProperty('--codr-primary-light', this.adjustColor(this.primaryColor, 20))
    }
  }

  /**
   * Ajusta luminosidade de uma cor hex
   */
  private adjustColor(hex: string, percent: number): string {
    const num = parseInt(hex.replace('#', ''), 16)
    const r = Math.min(255, Math.max(0, (num >> 16) + percent))
    const g = Math.min(255, Math.max(0, ((num >> 8) & 0x00FF) + percent))
    const b = Math.min(255, Math.max(0, (num & 0x0000FF) + percent))
    return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`
  }

  /**
   * Toggle do tema (para uso via API pública)
   */
  public toggleTheme() {
    this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light'
    localStorage.setItem(this.THEME_STORAGE_KEY, this.currentTheme)
    this.updateThemeClass()
  }

  /**
   * Envia uma mensagem
   */
  private async sendMessage() {
    const content = this.inputValue.trim()
    if (!content || this.isLoading) return

    // Validar apiUrl
    if (!this.apiUrl) {
      console.error('[codr-chat] api-url attribute is required')
      return
    }

    // Adicionar mensagem do usuário
    const userMessage: Message = {
      id: generateSessionId(),
      role: 'user',
      content,
      timestamp: new Date()
    }
    this.messages = [...this.messages, userMessage]
    this.inputValue = ''
    this.scrollToBottom()

    // Emitir evento
    this.dispatchEvent(new CustomEvent('codr-chat:message-sent', {
      detail: { content },
      bubbles: true,
      composed: true
    }))

    // Iniciar loading
    this.isLoading = true
    this.abortController = new AbortController()

    // Adicionar mensagem vazia do assistant
    const assistantMessage: Message = {
      id: generateSessionId(),
      role: 'assistant',
      content: '',
      timestamp: new Date()
    }
    this.messages = [...this.messages, assistantMessage]

    try {
      let fullResponse = ''

      for await (const event of streamChatCompletion(
        this.apiUrl,
        this.sessionId,
        content,
        'assistente',
        this.abortController.signal
      )) {
        if (event.type === 'item' && event.content) {
          const text = extractTextFromContent(event.content)
          fullResponse += text

          // Atualizar última mensagem
          // IMPORTANTE: fixCallouts corrige callouts concatenados (padrão Obsidian)
          // O servidor pode enviar "> [!info] texto> [!warning] texto" sem quebra de linha
          // porque são processos diferentes emitindo mensagens sem conhecimento um do outro
          this.messages = this.messages.map((msg, idx) =>
            idx === this.messages.length - 1
              ? { ...msg, content: fixCallouts(fullResponse) }
              : msg
          )
          this.scrollToBottom()
        }
      }

      // Emitir evento de resposta recebida
      this.dispatchEvent(new CustomEvent('codr-chat:message-received', {
        detail: { content: fullResponse },
        bubbles: true,
        composed: true
      }))

    } catch (error) {
      if (error instanceof UnauthorizedError) {
        // Emitir evento de não autorizado
        this.dispatchEvent(new CustomEvent('codr-chat:unauthorized', {
          bubbles: true,
          composed: true
        }))
      } else if (error instanceof Error && error.name !== 'AbortError') {
        console.error('[codr-chat] Error:', error)
        this.dispatchEvent(new CustomEvent('codr-chat:error', {
          detail: { error },
          bubbles: true,
          composed: true
        }))

        // Atualizar mensagem com erro
        this.messages = this.messages.map((msg, idx) =>
          idx === this.messages.length - 1
            ? { ...msg, content: '❌ Erro ao processar mensagem. Tente novamente.' }
            : msg
        )
      }
    } finally {
      this.isLoading = false
      this.abortController = null
    }
  }

  /**
   * Cancela o streaming atual
   */
  private cancelMessage() {
    if (this.abortController) {
      this.abortController.abort()
      this.isLoading = false
    }
  }

  /**
   * Inicia uma nova conversa
   */
  public startNewChat() {
    this.messages = []
    this.sessionId = generateSessionId()
    if (this.abortController) {
      this.abortController.abort()
    }
    this.isLoading = false
  }

  /**
   * Scroll para o final das mensagens
   */
  private scrollToBottom() {
    requestAnimationFrame(() => {
      if (this.messagesContainer) {
        this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight
      }
    })
  }

  /**
   * Handler de input
   */
  private handleInput(e: Event) {
    const target = e.target as HTMLTextAreaElement
    this.inputValue = target.value
    this.autoResizeTextarea(target)
  }

  /**
   * Auto-resize do textarea
   */
  private autoResizeTextarea(textarea: HTMLTextAreaElement) {
    textarea.style.height = 'auto'
    textarea.style.height = Math.min(textarea.scrollHeight, 160) + 'px'
  }

  /**
   * Handler de teclas
   */
  private handleKeyDown(e: KeyboardEvent) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      this.sendMessage()
    }
  }

  // Icons como SVG inline
  private renderBotIcon() {
    return html`
      <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1H2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a7 7 0 0 1 7-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 0 1 2-2z"/>
        <circle cx="7.5" cy="14.5" r="1.5"/>
        <circle cx="16.5" cy="14.5" r="1.5"/>
      </svg>
    `
  }

  private renderUserIcon() {
    return html`
      <svg class="icon-sm" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
      </svg>
    `
  }

  private renderSendIcon() {
    return html`
      <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
      </svg>
    `
  }

  private renderStopIcon() {
    return html`
      <svg class="icon-sm" viewBox="0 0 24 24" fill="currentColor">
        <path d="M6 6h12v12H6z"/>
      </svg>
    `
  }

  private renderNewChatIcon() {
    return html`
      <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M12 5v14M5 12h14"/>
      </svg>
    `
  }

  private renderThemeIcon() {
    return this.currentTheme === 'dark'
      ? html`<svg class="icon-sm" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>`
      : html`<svg class="icon-sm" viewBox="0 0 24 24" fill="currentColor"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>`
  }

  render() {
    return html`
      <div class="chat-container">
        <!-- Header -->
        <div class="chat-header">
          <div class="chat-header-title">
            <div class="chat-header-icon">
              ${this.renderBotIcon()}
            </div>
            <div>
              <h3>Chat</h3>
              <span class="chat-header-subtitle">Assistente IA</span>
            </div>
          </div>
          <div class="chat-header-actions">
            <button
              class="header-btn"
              @click=${this.toggleTheme}
              title="Alternar tema"
            >
              ${this.renderThemeIcon()}
            </button>
            ${this.messages.length > 0 ? html`
              <button
                class="header-btn"
                @click=${this.startNewChat}
                title="Nova conversa"
              >
                ${this.renderNewChatIcon()}
              </button>
            ` : ''}
          </div>
        </div>

        <!-- Messages -->
        <div class="chat-messages">
          ${this.messages.length === 0 ? html`
            <div class="chat-empty">
              <div class="chat-empty-icon">
                ${this.renderBotIcon()}
              </div>
              <h4>Olá! 👋</h4>
              <p>Como posso ajudar você hoje?</p>
            </div>
          ` : html`
            ${this.messages.map(msg => html`
              <div class="message ${msg.role}">
                <div class="message-avatar">
                  ${msg.role === 'user' ? this.renderUserIcon() : this.renderBotIcon()}
                </div>
                <div class="message-content">${msg.content}</div>
              </div>
            `)}
            ${this.isLoading && this.messages[this.messages.length - 1]?.content === '' ? html`
              <div class="loading-indicator">
                <div class="message-avatar" style="background: var(--codr-bg-tertiary); color: var(--codr-text-secondary);">
                  ${this.renderBotIcon()}
                </div>
                <div class="loading-dots">
                  <span class="loading-dot"></span>
                  <span class="loading-dot"></span>
                  <span class="loading-dot"></span>
                </div>
              </div>
            ` : ''}
          `}
        </div>

        <!-- Input -->
        <div class="chat-input-container">
          <div class="chat-input-wrapper">
            <textarea
              class="chat-input"
              placeholder="Digite sua mensagem..."
              .value=${this.inputValue}
              @input=${this.handleInput}
              @keydown=${this.handleKeyDown}
              ?disabled=${this.isLoading}
              rows="1"
            ></textarea>
            <button
              class="send-btn ${this.isLoading ? 'cancel' : ''}"
              @click=${this.isLoading ? this.cancelMessage : this.sendMessage}
              ?disabled=${!this.isLoading && !this.inputValue.trim()}
              title=${this.isLoading ? 'Parar' : 'Enviar'}
            >
              ${this.isLoading ? this.renderStopIcon() : this.renderSendIcon()}
            </button>
          </div>
        </div>
      </div>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'codr-chat': CodrChat
  }
}
