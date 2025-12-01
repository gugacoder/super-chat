# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This repository documents and implements the digital transformation project for **Cia Cuidadores**, a home care services company based in Juiz de Fora/MG, Brazil. The project focuses on implementing AI-driven automation solutions to optimize recruitment, operations, and customer communication processes.

### Key Context
- **Company**: 13-year-old home care company with 150 employees
- **Main System**: PrimeCare (external system at ciaprimecare.com.br) - used for managing caregivers, clients, and operations
- **Focus**: Automation of recruitment, daily report generation, attendance tracking, and data analytics
- **Tech Stack**: n8n (workflow automation), OpenAI API, Python, WhatsApp Business API, Streamlit

## Repository Structure (LYT Methodology)

This repository uses the **LYT (Link Your Thinking)** knowledge management system. Understanding this structure is crucial:

- **`+/`** - Inbox for new, unprocessed ideas and notes (high turnover, temporary)
- **`atlas/`** - Permanent knowledge base
  - `atlas/maps/` - Thematic index documents that organize and connect knowledge
  - `atlas/dots/` - Atomic notes containing specific concepts (one idea per file)
- **`calendar/`** - Chronological log of meetings, decisions, and events (format: `YYYY-MM-DD-Description.md`)
- **`effort/`** - Work in progress, organized by priority:
  - `effort/on/` - Active work (daily review, max 3-5 items)
  - `effort/ongoing/` - Continuous projects (weekly review)
  - `effort/shimmering/` - Slow-progressing ideas (bi-weekly/monthly review)
  - `effort/sleeping/` - Paused projects (can be reactivated)
- **`src/`** - Source code for developed systems and tools
- **`x/`** - Attachments, images, PDFs, and binary files

**Important**: Ideas flow from `+/` → `effort/on/` → `effort/ongoing/` → mature to `atlas/dots/` when ready for permanent storage.

## Development Workflow

### Working with Documentation

1. **New ideas/notes**: Create in `+/` for quick capture
2. **Active development**: Move to `effort/on/` when working on it
3. **Mature concepts**: Create atomic notes in `atlas/dots/` and link from relevant `atlas/maps/`
4. **Meetings/decisions**: Log in `calendar/` with date prefix `YYYY-MM-DD-`

### Working with Code

Code should be organized in `src/` by project/system (when implementation begins):
```
src/
├── whatsapp-bot/          # WhatsApp automation workflows
├── dashboard/             # Analytics dashboard
├── report-humanizer/      # Daily report AI rewriter
└── scripts/               # Utility scripts
```

### Common Commands

**Repository Navigation:**
```bash
# View active work items
ls effort/on/

# Check API documentation
ls effort/on/primecare-api/

# Find recent meetings/decisions
ls -lt calendar/

# Search for specific terms across docs
grep -r "termo" effort/ atlas/ --include="*.md"
```

**Git Workflow:**
```bash
# Check status (always review before committing)
git status

# View changes
git diff

# Commit format (when authorized - see user instructions)
git add <files>
git commit -m "type(scope): description"
# Types: docs, feat, fix, refactor, chore
```

**File Encoding Check (Portuguese files):**
```bash
# Verify UTF-8 encoding
file -i <arquivo.md>

# Convert if needed (Latin-1 to UTF-8)
python3 -c "
with open('file.md', 'r', encoding='latin-1') as f:
    content = f.read()
with open('file.md', 'w', encoding='utf-8') as f:
    f.write(content)
"
```

**MCP Tools Development:**
```bash
# Setup n8n MCP server
cd mcp-tools/n8n
npm install
cp .env.example .env  # Configure N8N_BASE_URL and N8N_API_KEY

# Setup Postman MCP server
cd mcp-tools/postman
npm install
cp .env.example .env  # Configure POSTMAN_API_KEY

# Test MCP servers (requires configured .env)
node mcp-tools/n8n/server.js
node mcp-tools/postman/server.js

# View MCP configuration
cat .mcp.json
```

### LYT Best Practices

- **Atomicity**: One main idea per dot/note
- **Linking**: Use `[[note-name]]` to link between notes
- **Context**: Each note should be self-contained and understandable alone
- **WIP Limit**: Keep maximum 3-5 items in `effort/on/`
- **Progressive elaboration**: Start in `+/`, move through `effort/`, mature to `atlas/`

## Important Business Context

### Key Stakeholders
- **Rachel Christine Menezes Pereira**: Owner and administrator (Gerontology Nurse)
- **Main Contact**: See `atlas/dots/Acessos.md` for system credentials (sensitive)

### Critical Requirements

1. **LGPD Compliance**: All solutions must comply with Brazilian data protection law
2. **PrimeCare Integration**: The existing PrimeCare system is central to operations - integrations must be robust
3. **WhatsApp-First**: WhatsApp Business API is the primary communication channel in Brazil
4. **Portuguese Language**: All automation must handle Brazilian Portuguese correctly

### Three-Phase Roadmap

**Phase 1 (Months 1-2) - Quick Wins**:
- WhatsApp automation for candidate recruitment
- AI-powered daily report humanization
- Intelligent attendance reminders

**Phase 2 (Months 3-6) - Optimization**:
- PrimeCare analytics dashboard
- Intelligent caregiver-client matching system
- Commercial lead follow-up automation

**Phase 3 (Months 7-12) - Expansion**:
- Social media automation
- Integrated platform
- Team training

## Quick Start Guide

When starting work, consult these resources based on task type:

### For API Integration Tasks
1. `effort/on/primecare-api/README.md` - API overview and authentication
2. Module-specific docs in `effort/on/primecare-api/` (candidatos.md, funcionarios.md, etc.)
3. `atlas/dots/Acessos.md` - Credentials (sensitive)
4. `.tmp/*.json` - Real data examples for structure reference

### For Documentation Tasks
1. `atlas/maps/About.md` - LYT methodology guide
2. `effort/on/Entregaveis.md` - Current deliverables and progress
3. Follow LYT folder structure strictly (see Repository Structure section)

### For Implementation Planning
1. `effort/on/Oportunidades.md` - Detailed opportunities with market benchmarks
2. `effort/on/Perfil do Cliente.md` - Client requirements and context
3. `effort/on/Precificação.md` - Solution pricing structure
4. `effort/on/Entregaveis.md` - Implementation progress dashboard
5. `effort/on/entregaveis/` - Individual solution specifications:
   - `Automação WhatsApp Recrutamento.md` - Bot specs and flows
   - `Humanização de Relatórios.md` - AI rewriter configuration
   - `Assistente de Ponto Inteligente.md` - Attendance tracking automation
   - `Dashboard Analítico PrimeCare.md` - BI dashboard requirements
   - `Sistema de Matching Inteligente.md` - AI matching algorithm
   - `Automação Follow-up Comercial.md` - Commercial automation
6. `calendar/2025-10-09-Prompt para o Manus.md` - Latest strategic discussions

**Deliverables Structure:**
- Each solution has 3 phases: Setup (infrastructure), MVP (core features), Production (optimization)
- Tracks dependencies on PrimeCare API endpoints
- Links to relevant technical documentation
- Includes cost estimates and ROI projections

### For Business Context
1. `README.md` - Company overview and challenges
2. `calendar/2025-10-08-Conversa com Raquei.md` - Client meeting notes
3. `effort/on/Perfil do Cliente.md` - Stakeholder information

## Technology Decisions

### Preferred Stack
- **Automation**: n8n (no-code workflow automation)
- **AI/ML**: OpenAI GPT-4, Claude API
- **Data Analysis**: Python + Streamlit/Dash
- **Communication**: WhatsApp Business API
- **Vector Search**: Qdrant (for RAG implementations)
- **Hosting**: Hostinger

### UI/UX Standards

**User Notifications:**
- ❌ **NEVER use `alert()`, `confirm()`, or `prompt()`** - these are unprofessional and break the user experience
- ✅ **USE `AlertDialog` component** (`src/app/src/components/ui/AlertDialog.tsx`) for all user notifications and confirmations
- Based on Catalyst UI + Headless UI for professional, accessible dialogs
- Supports variants: `info`, `warning`, `error`
- Fully responsive with dark mode support
- Supports both simple notifications and confirmation dialogs with custom actions

**Example 1 - Simple notification (replacing `alert()`):**
```tsx
import { AlertDialog } from '@/components/ui/AlertDialog'

const [showAlert, setShowAlert] = useState(false)
const [alertMessage, setAlertMessage] = useState('')

// ❌ WRONG: alert('Please fill all fields')
// ✅ CORRECT:
setAlertMessage('Please fill all fields')
setShowAlert(true)

<AlertDialog
  isOpen={showAlert}
  onClose={() => setShowAlert(false)}
  message={alertMessage}
  variant="warning"
/>
```

**Example 2 - Confirmation dialog (replacing `confirm()`):**
```tsx
import { AlertDialog } from '@/components/ui/AlertDialog'

const [showConfirm, setShowConfirm] = useState(false)
const [pendingAction, setPendingAction] = useState<() => void>()

// ❌ WRONG:
// if (confirm('Deseja iniciar uma nova conversa? O histórico atual será limpo.')) {
//   clearHistory()
// }

// ✅ CORRECT:
const handleNewChat = () => {
  setPendingAction(() => clearHistory)
  setShowConfirm(true)
}

const handleConfirm = () => {
  if (pendingAction) {
    pendingAction()
  }
  setShowConfirm(false)
  setPendingAction(undefined)
}

<AlertDialog
  isOpen={showConfirm}
  onClose={() => setShowConfirm(false)}
  title="Nova Conversa"
  message="Deseja iniciar uma nova conversa? O histórico atual será limpo."
  variant="warning"
  confirmText="Sim, iniciar nova conversa"
  cancelText="Cancelar"
  onConfirm={handleConfirm}
/>
```

### Integration Points
- PrimeCare API/webhooks (primary system)
- WhatsApp Business API
- Social media APIs (Instagram, Facebook)

## MCP Tools Integration

This repository includes custom MCP (Model Context Protocol) servers for external API integrations, enabling AI-assisted automation development.

### Available MCP Servers

**n8n MCP Server** (`mcp-tools/n8n/`)
- Complete n8n API integration with workflow management
- Schema exploration and field projection capabilities
- Smart caching with 15-minute TTL for performance
- File upload/download for workflow data exchange
- Base64 encoding for small files (<10MB)
- Multipart/form-data for large file uploads
- See `mcp-tools/n8n/README.md` for complete documentation

**Postman MCP Server** (`mcp-tools/postman/`)
- Manage workspaces, collections, and environments programmatically
- Create and run monitors for continuous API testing
- Mock server creation for frontend development without backend
- Full CRUD operations on all Postman resources
- See `mcp-tools/postman/README.md` for complete documentation

**MSSQL MCP Server** (`mcp-tools/mssql/`)
- Direct database integration (configuration required)
- Referenced in `.mcp.json` but setup needed

### Using MCP Tools

MCP servers are configured in `.mcp.json` and run as Node.js processes:

```bash
# List available MCP servers
cat .mcp.json

# Each server runs via stdio protocol
node mcp-tools/n8n/server.js      # n8n operations
node mcp-tools/postman/server.js  # Postman operations
```

**Configuration**: Each tool requires a `.env` file in its directory:
- Copy `.env.example` to `.env` in the tool's folder
- Add your API keys and credentials
- Never commit `.env` files (already in `.gitignore`)

**Example n8n setup:**
```bash
cd mcp-tools/n8n
cp .env.example .env
# Edit .env with: N8N_BASE_URL and N8N_API_KEY
npm install
node server.js
```

## Security and Sensitive Data

- **Credentials**: Stored in `atlas/dots/Acessos.md` - never commit additional credentials to this file without explicit authorization
- **Client Data**: All client/patient data is considered sensitive health information (LGPD protected)
- **Compliance**: Implement explicit consent flows, data encryption, and audit logs

## Common Pitfalls to Avoid

1. **Don't create documentation in wrong folders**: Follow LYT structure strictly
2. **Don't store credentials in code**: Use environment variables and reference `atlas/dots/Acessos.md`
3. **Don't ignore LGPD**: Brazilian data protection law is critical in healthcare
4. **Don't overlook WhatsApp**: It's the primary channel, not email/SMS
5. **Don't hardcode Portuguese strings**: Keep them configurable for future improvements
6. **Don't use JavaScript alerts**: Never use `alert()`, `confirm()`, or `prompt()` - use `AlertDialog` component instead (see UI/UX Standards section)

## PrimeCare API Integration

The main active work is documenting and integrating with the PrimeCare API (external system at ciaprimecare.com.br).

### API Documentation Location
- **Complete docs**: `effort/on/primecare-api/` - Organized by module with examples
- **Quick reference**: `effort/on/primecare-api/endpoints.md` - All 18 endpoints mapped
- **Deliverables tracker**: `effort/on/Entregaveis.md` - Implementation progress by phase

### Authentication Requirements

⚠️ **Critical**: PrimeCare API requires TWO authentication headers:

```bash
curl "https://ws.ciaprimecare.com.br/api/{endpoint}" \
  -H "Authorization: Bearer {token}" \
  -H "token: {token}" \
  -H "Accept: application/json"
```

Both `Authorization: Bearer {token}` AND `token: {token}` are mandatory. This is a Laravel-specific implementation.

### Mapped Modules (18 endpoints)
- **Candidatos** (`candidatos.md`) - 4,487 currículos, 1,047 entrevistas, 74 admitidos
- **Funcionários** (`funcionarios.md`) - 720 funcionários totais, 167 ativos
- **Assistidos** (`assistidos.md`) - 186 assistidos, 260 contratantes (familiares)
- **Comercial** (`comercial-financeiro.md`) - 1,276 propostas, 516 serviços, 202 contratos
- **Financeiro** - Contas a pagar/receber
- **Escalas e Ponto** (`escalas-ponto.md`) - Gestão operacional com recorrência iCal

### `.tmp/` Directory

**Purpose**: Contains captured API responses and temporary files for analysis.

- **API Data**: JSON files with real production data (LGPD protected)
- **Volumes**: Large files (5.7MB curriculos.json, 2.5MB contas_pagar.json)
- **Usage**: API exploration, documentation validation, data structure analysis
- **Git**: Already ignored in `.gitignore` - never commit this directory
- **Clean up**: Can be regenerated from PrimeCare API when needed

### API Development Notes

- **Rate Limiting**: 60 requests per minute window
- **Large Datasets**: Most endpoints return full arrays (no pagination except currículos)
- **Caching**: Recommended TTL of 5-15 minutes for large datasets
- **Security**: Production system - GET endpoints only documented (no POST/PUT/DELETE)

## Implementation Status

### Current Phase: Documentation and Planning (Phase 0)

**Completed:**
- ✅ All 18 PrimeCare API endpoints fully documented
- ✅ 6 module-specific documentation files (75 KB total)
- ✅ Business cases and pricing models defined
- ✅ MCP tools configured for n8n and Postman integration
- ✅ Three-phase roadmap established

**Code Status:**
- `src/` directory is **intentionally empty** - no production code yet
- All development is currently in planning and documentation phase
- Ready to begin Phase 1 implementations

### Next Phase: Phase 1 Implementation (Quick Wins)

When beginning implementation, create code in `src/` following this structure:

```
src/
├── whatsapp-bot/          # START HERE - WhatsApp recruitment automation
│   ├── n8n-workflows/     # n8n workflow JSON exports
│   ├── templates/         # Message templates
│   └── README.md
├── report-humanizer/      # Daily report AI rewriter
│   ├── prompts/           # GPT-4 prompt templates
│   ├── api/               # Integration with PrimeCare
│   └── README.md
├── attendance-assistant/  # Intelligent attendance reminders
│   └── README.md
└── scripts/               # Utility scripts for setup/deployment
```

**Implementation Order (Phase 1):**
1. **Week 1-3**: WhatsApp recruitment bot (`src/whatsapp-bot/`)
2. **Week 4-5**: Report humanizer (`src/report-humanizer/`)
3. **Week 6-7**: Attendance assistant (`src/attendance-assistant/`)

**Deliverables Tracking:**
- Detailed progress in `effort/on/Entregaveis.md`
- Each solution has spec in `effort/on/entregaveis/{solution-name}.md`
- See `effort/on/primecare-api/` for complete API reference

## File Naming Conventions

- **Calendar entries**: `YYYY-MM-DD-Description.md`
- **Dots/Maps**: `Descriptive-Title.md` (descriptive, unique names)
- **Code**: Follow language-specific conventions (snake_case for Python, kebab-case for directories)

## File Encoding Standards

**CRITICAL**: All text files in this repository MUST use UTF-8 encoding.

- **Default encoding**: UTF-8 (without BOM)
- **Never use**: Latin-1, ISO-8859-1, Windows-1252, or any other legacy encodings
- **Markdown files**: Always UTF-8 for proper Portuguese character rendering (ç, ã, é, etc.)

### Detecting and Fixing Encoding Issues

If you encounter garbled characters (like "��o" instead of "ção"):

**Check encoding:**
```bash
# Using Python
python3 -c "import sys; f=open('file.md','rb'); print(f.read()[:100])"
```

**Convert to UTF-8:**
```bash
# Using Python (recommended)
python3 -c "
with open('file.md', 'r', encoding='latin-1') as f:
    content = f.read()
with open('file.md', 'w', encoding='utf-8') as f:
    f.write(content)
"
```

**When creating new files:**
- Ensure your editor is set to UTF-8
- Verify no BOM (Byte Order Mark) is added
- Test Portuguese characters: ação, São, José, técnico, próximo

---

**Last updated**: 2025-11-23 (Added UI/UX standards with AlertDialog component guidelines)
**Repository maintained by**: CODR Studio for Cia Cuidadores digital transformation project
- O sistema de login do site usa HTTP-only