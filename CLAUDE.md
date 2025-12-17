# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Super Chat** is an AI-powered analytics dashboard and chat interface for Super Chat, a home care company in Juiz de Fora/MG, Brazil. The application provides:
- AI chat with streaming responses (via n8n backbone)
- Session management and chat history
- Documentation explorer (LYT system)
- Optional journey/onboarding system

## Commands

**Para desenvolvimento, sempre use `npm run dev:all` na raiz do projeto.**

```bash
# Development (from root)
npm run install:all    # Install all dependencies
npm run dev:all        # Start frontend (5000) + API (5005) ← USAR ESTE
npm run build:all      # Production build
npm run start:all      # Run production build

# From src/app/ directory
npm run dev            # Start both servers
npm run dev:vite       # Frontend only (port 5000)
npm run dev:api        # API only (port 5005)
npm run test:e2e       # Playwright E2E tests
npm run test:e2e:ui    # Interactive test runner
npm run test:e2e:debug # Debug mode
```

## Architecture

### Frontend (React 18 + TypeScript + Vite)

Located in `src/app/src/`:

```
src/
├── app/             # Entry point (main.tsx, App.tsx)
├── components/      # React components
│   ├── ui/          # Base UI (AlertDialog, ErrorBoundary, Toast, Modal)
│   ├── chat/        # Chat components and artifacts
│   ├── docs/        # Documentation explorer
│   ├── journey/     # Onboarding journey system
│   └── queue/       # Task queue UI
├── contexts/        # React Context providers
├── hooks/           # Custom hooks
├── services/        # API clients
├── lib/             # Core utilities
│   ├── tokenManager.ts    # Token storage
│   ├── logoutCleanup.ts   # Centralized cleanup registry
│   └── featureFlags.ts    # Feature toggles
├── types/           # TypeScript definitions
├── utils/           # Helper functions
└── pages/           # Route pages
```

**Context Provider Hierarchy** (in `main.tsx`):
```
ErrorBoundary
  → ThemeProvider
    → VersionProvider
      → ToastProvider
        → BrowserRouter
          → AuthProvider
            → JourneyProviders (conditional)
              → NotificationProvider
                → QueueProvider
                  → SessionProvider
                    → ChatProvider
```

### Backend (Express 5 + TypeScript)

Located in `src/app/api/`:

```
api/
├── server.ts              # Main Express app (routes, streaming proxy)
├── routes/
│   ├── auth.routes.ts     # Login, logout, refresh (proxied to n8n)
│   ├── docs.routes.ts     # Documentation API
│   ├── journey.routes.ts  # Journey/onboarding API
│   └── query.ts           # Query proxy
├── middleware/
│   ├── auth.middleware.ts # Token extraction
│   └── errorHandler.ts    # Error handling
├── services/
│   ├── backbone.service.ts  # n8n proxy client
│   ├── docs.service.ts      # Docs filesystem reader
│   └── journey.service.ts   # Journey state management
└── utils/                 # JWT, errors, URL helpers
```

**API Routes** (prefix `/api/1/`):
- `POST /auth/login` - Authentication
- `POST /auth/refresh` - Token refresh
- `POST /auth/logout` - Logout current session
- `GET /sessions` - List chat sessions
- `GET /sessions/history` - Get session history
- `DELETE /sessions/remove` - Delete session
- `GET /models` - Available chat models
- `POST /chat/stream` - Chat streaming endpoint (at `/api/chat/stream`)
- `GET /docs/*` - Documentation API (when `DOCS_ENABLED=true`)
- `GET /journey/*` - Journey API (when `VITE_JOURNEY_ENABLED=true`)

## Key Patterns

### Authentication
- HTTP-only cookies for secure token storage (set by backend)
- User data stored in localStorage for UI persistence
- Tokens validated via refresh endpoint on app load
- Role-based authorization via `ALLOWED_ROLES`/`ALLOWED_EMAILS` env vars

### Logout Cleanup (`lib/logoutCleanup.ts`)
When adding new localStorage/sessionStorage keys or contexts with user data, register cleanup:
```typescript
import { registerLogoutCleanup } from '@/lib/logoutCleanup'

// In your context/hook initialization
useEffect(() => {
  const cleanup = () => {
    setMessages([])
    setSessionId(null)
  }
  registerLogoutCleanup(cleanup)
  return () => unregisterLogoutCleanup(cleanup)
}, [])
```

For storage keys, add them to `USER_STORAGE_KEYS` array in `logoutCleanup.ts`.

### Chat Architecture
- Streaming via SSE through n8n backbone (`/api/chat/stream`)
- Messages support thinking blocks (collapsible `<details>`)
- Artifacts: tables, code blocks, charts, CSV, images
- Session-isolated chat history with search

### Feature Flags (`lib/featureFlags.ts`)
```typescript
NOTIFICATIONS_ENABLED  // VITE_NOTIFICATIONS_ENABLED=true
JOURNEY_ENABLED        // VITE_JOURNEY_ENABLED=true
SUGGESTIONS_ENABLED    // VITE_SUGGESTIONS_ENABLED=true
```

### UI Components
**AlertDialog** - Use instead of native `alert()`/`confirm()`:
```tsx
<AlertDialog
  isOpen={show}
  onClose={() => setShow(false)}
  title="Confirmar"
  message="Deseja continuar?"
  variant="warning"  // info | warning | error
  onConfirm={handleConfirm}
/>
```

## Environment Variables

Create `.env` in project root (see `.env.example`):

```env
# Required
BACKBONE_N8N_PREFIX=https://your-n8n/webhook/api/1
API_PORT=5005

# Authentication
ALLOWED_ROLES=Administrador
ALLOWED_EMAILS=

# Optional features
DOCS_ENABLED=true
DOCS_FOLDER=./docs/v1
VITE_JOURNEY_ENABLED=false
JOURNEY_DOCS_FOLDER=./docs/journey
VITE_NOTIFICATIONS_ENABLED=false

# Chat logging (optional)
LOG_CHAT_MESSAGES=false
LOG_CHAT_MESSAGES_FOLDER=./chatlogs

# Custom chat models via env (optional)
# Pattern: CHAT_MODEL_{ID}_{FIELD}
CHAT_MODEL_FLEXIVEL_ENABLED=true
CHAT_MODEL_FLEXIVEL_TITLE=Flexivel
CHAT_MODEL_FLEXIVEL_DESCRIPTION="Modelo experimental"
CHAT_MODEL_FLEXIVEL_METADATA_ICON=shuffle,🔀
```

## Critical Rules

1. **Never use `alert()`, `confirm()`, `prompt()`** - Use `AlertDialog` component
2. **Always register logout cleanup** when adding user-specific state
3. **All API calls include credentials** - Use `credentials: 'include'` in fetch
4. **UTF-8 encoding required** - All files must be UTF-8 for Portuguese characters
5. **LGPD compliance** - All patient/client data is sensitive health information
6. **No killing Node processes** - Hot reload is active; don't change ports if occupied

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS |
| UI | Headless UI, Lucide Icons |
| State | React Context API |
| Routing | React Router v6 |
| Backend | Express 5, TypeScript |
| Charts | Recharts, QuickChart |
| Automation | n8n (backbone for AI chat) |
| Auth | JWT + HTTP-only cookies |
- Este projeto utiliza autenticação HTTP-ONLY

## n8n Workflows - Limitações Conhecidas

### Apache + GitLab API - URL Encoding NÃO FUNCIONA
O Apache que faz proxy para o GitLab decodifica automaticamente URLs antes de repassar.
Isso significa que `encodeURIComponent()` não resolve o problema de paths com `/` ou espaços.

**NÃO USAR:**
```
/api/v4/projects/:id/repository/files/{encoded_path}?ref=main
```
Mesmo com encoding, o Apache transforma `%2F` de volta para `/`.

**USAR:**
```
/api/v4/projects/:id/repository/blobs/:sha
```
Passar o SHA/hash do blob (que vem do índice) ao invés do path.
O SHA é hexadecimal puro, sem caracteres especiais.