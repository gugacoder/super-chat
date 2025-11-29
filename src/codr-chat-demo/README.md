# CODR Chat Demo

Demo de integração do Web Component `<codr-chat>` com React e autenticação.

## Setup

```bash
# Instalar dependências
npm install

# Copiar .env
cp .env.example .env

# Rodar em desenvolvimento
npm run dev
```

## Estrutura

```
src/
├── components/
│   └── ProtectedRoute.tsx    # Rota protegida com auth
├── contexts/
│   └── AuthContext.tsx       # Context de autenticação
├── pages/
│   ├── Login.tsx             # Página de login
│   └── Chat.tsx              # Página com o Web Component
├── services/
│   └── auth.service.ts       # Chamadas de auth
└── types/
    └── auth.types.ts         # Tipos TypeScript
```

## Fluxo de Autenticação

1. Usuário acessa `/` sem estar logado
2. `ProtectedRoute` redireciona para `/login`
3. Login envia POST para `{BACKBONE_PREFIX}/auth/login`
4. Backend seta cookie `access_token` (HTTP-only)
5. Redireciona para `/` onde `<codr-chat>` é renderizado
6. Web Component usa cookie automaticamente via `credentials: 'include'`
7. Se receber 401, emite evento `codr-chat:unauthorized`
8. App redireciona de volta para `/login`

## Eventos do Web Component

```tsx
useEffect(() => {
  const chat = chatRef.current

  chat.addEventListener('codr-chat:unauthorized', () => {
    logout()
    navigate('/login')
  })

  chat.addEventListener('codr-chat:message-sent', (e) => {
    console.log('Enviou:', e.detail.content)
  })

  chat.addEventListener('codr-chat:message-received', (e) => {
    console.log('Recebeu:', e.detail.content)
  })
}, [])
```

## Variáveis de Ambiente

| Variável | Descrição |
|----------|-----------|
| `VITE_BACKBONE_PREFIX` | URL base do backbone (ex: `https://n8n.cia.codr.studio/webhook/api/v1`) |
