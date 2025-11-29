# @codr/chat

Web Component de Chat com Streaming SSE.

## Instalação

### Via npm
```bash
npm install @codr/chat
```

```javascript
import '@codr/chat'
```

### Via CDN
```html
<script src="https://cdn.example.com/codr-chat.iife.js"></script>
```

## Uso

```html
<codr-chat
  api-url="https://api.example.com/v1"
  theme="auto"
  primary-color="#8053BA"
></codr-chat>
```

## Atributos

| Atributo | Tipo | Default | Descrição |
|----------|------|---------|-----------|
| `api-url` | string | - | **Obrigatório**. URL base do backbone |
| `theme` | string | `auto` | `light`, `dark`, ou `auto` |
| `primary-color` | string | `#8053BA` | Cor primária de branding |

## Autenticação

O Web Component **NÃO** gerencia login. Ele assume que o cookie `access_token` já foi setado pelo app host.

O app host deve:
1. Fazer login e receber o cookie HTTP-only
2. Renderizar o `<codr-chat>`
3. Ouvir o evento `codr-chat:unauthorized` para redirecionar ao login

## Eventos

```javascript
const chat = document.querySelector('codr-chat')

// Quando recebe 401 - sessão expirada
chat.addEventListener('codr-chat:unauthorized', () => {
  window.location.href = '/login'
})

// Quando uma mensagem é enviada
chat.addEventListener('codr-chat:message-sent', (e) => {
  console.log(e.detail.content)
})

// Quando uma resposta é recebida
chat.addEventListener('codr-chat:message-received', (e) => {
  console.log(e.detail.content)
})

// Quando ocorre um erro
chat.addEventListener('codr-chat:error', (e) => {
  console.error(e.detail.error)
})
```

## API Pública

```javascript
const chat = document.querySelector('codr-chat')

// Alternar tema
chat.toggleTheme()

// Iniciar nova conversa
chat.startNewChat()
```

## Theming

O componente usa CSS Variables:

```css
codr-chat {
  --codr-primary: #8053BA;
  --codr-primary-hover: #6b44a0;
  --codr-bg: #ffffff;
  --codr-text: #1e293b;
}
```

### Dark Mode

O tema escuro é ativado automaticamente quando:
- `theme="dark"` está setado
- `theme="auto"` e o sistema usa dark mode

## Build

```bash
npm install
npm run build
```

Gera:
- `dist/codr-chat.js` - ES Module
- `dist/codr-chat.iife.js` - IIFE para uso direto no browser

## Desenvolvimento

```bash
npm run dev
```

Acesse http://localhost:5173 para ver o demo.
