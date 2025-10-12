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

Code should be organized in `src/` by project/system:
```
src/
├── whatsapp-bot/          # WhatsApp automation workflows
├── dashboard/             # Analytics dashboard
├── report-humanizer/      # Daily report AI rewriter
└── scripts/               # Utility scripts
```

### LYT Best Practices

- **Atomicity**: One main idea per dot/note
- **Linking**: Use `[[note-name]]` to link between notes
- **Context**: Each note should be self-contained and understandable alone
- **WIP Limit**: Keep maximum 3-5 items in `effort/on/`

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

## Key Documents to Review

When starting work, review these files to understand context:
- `README.md` - Project overview and corporate data
- `atlas/maps/About.md` - Complete LYT methodology explanation
- `effort/on/Oportunidades.md` - Detailed opportunities analysis with market benchmarks
- `effort/on/Perfil do Cliente.md` - Client profile and requirements
- `effort/on/Precificação.md` - Pricing structure for solutions
- `calendar/2025-10-09-Prompt para o Manus.md` - Latest strategic discussions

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

## Notes on Repository State

- This is primarily a documentation and planning repository
- Limited production code currently exists (some React components in `+/`)
- The project is in active planning phase (see `effort/on/` for current work)
- Many markdown files contain strategic analysis and business cases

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

**Last updated**: 2025-10-12
**Repository maintained by**: CODR Studio for Cia Cuidadores digital transformation project
- Arquivos e scripts temporário, teste ou apoio da execução devem ser criados em .tmp/ para evitar macular a estrutura do projeto.