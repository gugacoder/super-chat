/**
 * Estilos do Web Component com CSS Variables
 * Suporta theming (light/dark) via classe no host
 */

import { css } from 'lit'

export const chatStyles = css`
  :host {
    /* CSS Variables - Light theme (default) */
    --codr-primary: #8053BA;
    --codr-primary-hover: #6b44a0;
    --codr-primary-light: #9b7cc4;

    --codr-bg: #ffffff;
    --codr-bg-secondary: #f8fafc;
    --codr-bg-tertiary: #f1f5f9;

    --codr-text: #1e293b;
    --codr-text-secondary: #64748b;
    --codr-text-muted: #94a3b8;

    --codr-border: #e2e8f0;
    --codr-border-hover: #cbd5e1;

    --codr-user-bg: var(--codr-primary);
    --codr-user-text: #ffffff;
    --codr-assistant-bg: var(--codr-bg-tertiary);
    --codr-assistant-text: var(--codr-text);

    --codr-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
    --codr-shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);

    --codr-radius: 1rem;
    --codr-radius-lg: 1.5rem;

    display: block;
    width: 100%;
    height: 100%;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  }

  :host(.dark) {
    /* Dark theme */
    --codr-bg: #0f172a;
    --codr-bg-secondary: #1e293b;
    --codr-bg-tertiary: #334155;

    --codr-text: #f8fafc;
    --codr-text-secondary: #94a3b8;
    --codr-text-muted: #64748b;

    --codr-border: #334155;
    --codr-border-hover: #475569;

    --codr-assistant-bg: var(--codr-bg-secondary);
    --codr-assistant-text: var(--codr-text);

    --codr-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.3), 0 2px 4px -2px rgb(0 0 0 / 0.3);
    --codr-shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.3), 0 4px 6px -4px rgb(0 0 0 / 0.3);
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  .chat-container {
    display: flex;
    flex-direction: column;
    height: 100%;
    background: var(--codr-bg);
    color: var(--codr-text);
    border-radius: var(--codr-radius);
    overflow: hidden;
  }

  /* Header */
  .chat-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1rem 1.25rem;
    background: var(--codr-primary);
    color: white;
  }

  .chat-header-title {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .chat-header-icon {
    width: 2.5rem;
    height: 2.5rem;
    background: rgba(255, 255, 255, 0.2);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .chat-header h3 {
    font-size: 1rem;
    font-weight: 600;
    margin: 0;
  }

  .chat-header-subtitle {
    font-size: 0.75rem;
    opacity: 0.8;
  }

  .chat-header-actions {
    display: flex;
    gap: 0.25rem;
  }

  .header-btn {
    background: transparent;
    border: none;
    color: white;
    padding: 0.5rem;
    border-radius: 0.5rem;
    cursor: pointer;
    transition: background 0.2s;
  }

  .header-btn:hover {
    background: rgba(255, 255, 255, 0.2);
  }

  /* Messages area */
  .chat-messages {
    flex: 1;
    overflow-y: auto;
    padding: 1rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    background: var(--codr-bg-secondary);
  }

  .chat-messages::-webkit-scrollbar {
    width: 6px;
  }

  .chat-messages::-webkit-scrollbar-track {
    background: transparent;
  }

  .chat-messages::-webkit-scrollbar-thumb {
    background: var(--codr-border);
    border-radius: 3px;
  }

  /* Empty state */
  .chat-empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100%;
    text-align: center;
    padding: 2rem;
  }

  .chat-empty-icon {
    width: 4rem;
    height: 4rem;
    background: var(--codr-bg-tertiary);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 1rem;
  }

  .chat-empty h4 {
    font-size: 1.125rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
  }

  .chat-empty p {
    color: var(--codr-text-secondary);
    font-size: 0.875rem;
  }

  /* Message bubbles */
  .message {
    display: flex;
    gap: 0.75rem;
    max-width: 85%;
  }

  .message.user {
    align-self: flex-end;
    flex-direction: row-reverse;
  }

  .message-avatar {
    width: 2rem;
    height: 2rem;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .message.user .message-avatar {
    background: var(--codr-primary);
    color: white;
  }

  .message.assistant .message-avatar {
    background: var(--codr-bg-tertiary);
    color: var(--codr-text-secondary);
  }

  .message-content {
    padding: 0.75rem 1rem;
    border-radius: var(--codr-radius);
    line-height: 1.5;
    font-size: 0.9375rem;
    white-space: pre-wrap;
    word-break: break-word;
  }

  .message.user .message-content {
    background: var(--codr-user-bg);
    color: var(--codr-user-text);
    border-bottom-right-radius: 0.25rem;
  }

  .message.assistant .message-content {
    background: var(--codr-assistant-bg);
    color: var(--codr-assistant-text);
    border-bottom-left-radius: 0.25rem;
  }

  /* Loading indicator */
  .loading-indicator {
    display: flex;
    gap: 0.75rem;
    align-items: flex-start;
  }

  .loading-dots {
    display: flex;
    gap: 0.25rem;
    padding: 0.75rem 1rem;
    background: var(--codr-assistant-bg);
    border-radius: var(--codr-radius);
    border-bottom-left-radius: 0.25rem;
  }

  .loading-dot {
    width: 0.5rem;
    height: 0.5rem;
    background: var(--codr-text-muted);
    border-radius: 50%;
    animation: bounce 1.4s infinite ease-in-out both;
  }

  .loading-dot:nth-child(1) { animation-delay: -0.32s; }
  .loading-dot:nth-child(2) { animation-delay: -0.16s; }

  @keyframes bounce {
    0%, 80%, 100% { transform: scale(0); }
    40% { transform: scale(1); }
  }

  /* Input area */
  .chat-input-container {
    padding: 1rem;
    background: var(--codr-bg);
    border-top: 1px solid var(--codr-border);
  }

  .chat-input-wrapper {
    display: flex;
    align-items: flex-end;
    gap: 0.5rem;
    position: relative;
  }

  .chat-input {
    flex: 1;
    resize: none;
    border: 1px solid var(--codr-border);
    border-radius: var(--codr-radius-lg);
    padding: 0.75rem 1rem;
    padding-right: 3.5rem;
    font-size: 0.9375rem;
    font-family: inherit;
    background: var(--codr-bg);
    color: var(--codr-text);
    min-height: 2.75rem;
    max-height: 10rem;
    overflow-y: auto;
    transition: border-color 0.2s;
  }

  .chat-input:focus {
    outline: none;
    border-color: var(--codr-primary);
    box-shadow: 0 0 0 3px rgba(128, 83, 186, 0.1);
  }

  .chat-input::placeholder {
    color: var(--codr-text-muted);
  }

  .chat-input:disabled {
    background: var(--codr-bg-secondary);
    cursor: not-allowed;
  }

  .send-btn {
    position: absolute;
    right: 0.5rem;
    bottom: 0.375rem;
    width: 2rem;
    height: 2rem;
    border: none;
    border-radius: 50%;
    background: var(--codr-primary);
    color: white;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.2s, transform 0.1s;
  }

  .send-btn:hover:not(:disabled) {
    background: var(--codr-primary-hover);
  }

  .send-btn:active:not(:disabled) {
    transform: scale(0.95);
  }

  .send-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .send-btn.cancel {
    background: #ef4444;
  }

  .send-btn.cancel:hover {
    background: #dc2626;
  }

  /* Icons (inline SVG) */
  .icon {
    width: 1.25rem;
    height: 1.25rem;
    fill: currentColor;
  }

  .icon-sm {
    width: 1rem;
    height: 1rem;
  }
`
