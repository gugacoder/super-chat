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
4. `calendar/2025-10-09-Prompt para o Manus.md` - Latest strategic discussions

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

### Integration Points
- PrimeCare API/webhooks (primary system)
- WhatsApp Business API
- Social media APIs (Instagram, Facebook)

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

## Notes on Repository State

- **Current Phase**: Active API documentation and integration planning
- **Main Work**: PrimeCare API mapping (effort/on/primecare-api/)
- **Code Status**: Empty `src/` directory - implementation will follow documentation
- **Deliverables**: Tracked in `effort/on/Entregaveis.md` with 3-phase roadmap
- **Documentation**: Strategic analysis, business cases, and technical specifications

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

**Last updated**: 2025-10-12 (Enhanced with PrimeCare API documentation and Quick Start Guide)
**Repository maintained by**: CODR Studio for Cia Cuidadores digital transformation project