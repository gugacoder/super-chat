# Super Chat

> Dashboard e Chat Analítico com IA para Super Chat

## Sobre o Projeto

Este repositório contém o sistema de transformação digital da **Super Chat**, empresa especializada em cuidados domiciliares em Juiz de Fora/MG. O objetivo é implementar soluções de inteligência artificial e automação para otimizar processos operacionais, melhorar a qualidade do atendimento e escalar as operações da empresa.

## Quick Start

```bash
npm run install:all   # Instala dependências (raiz + app)
npm run dev:all       # Inicia frontend + API em modo desenvolvimento
npm run build:all     # Build de produção
npm run start:all     # Inicia em modo produção
```

## Scripts Disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run dev:all` | Inicia frontend (Vite) + API (Express) em modo desenvolvimento |
| `npm run build:all` | Build de produção do frontend |
| `npm run start:all` | Inicia em modo produção |
| `npm run install:all` | Instala dependências de todos os pacotes |

## Estrutura do Projeto

```
super-chat/
├── src/app/              # Aplicação principal
│   ├── api/              # Backend Express (proxy para n8n)
│   ├── src/              # Frontend React
│   │   ├── components/   # Componentes React
│   │   ├── contexts/     # Contexts (Auth, Theme, etc.)
│   │   ├── hooks/        # Custom hooks
│   │   ├── pages/        # Páginas da aplicação
│   │   ├── services/     # Serviços e API clients
│   │   └── types/        # TypeScript types
│   └── dist/             # Build de produção (gitignored)
├── .env                  # Variáveis de ambiente
└── package.json          # Scripts da raiz
```

## Stack Técnico

- **Frontend**: React 18 + TypeScript + Vite + Tailwind CSS
- **Backend**: Express 5 + TypeScript
- **Automação**: n8n (workflow automation)
- **IA**: OpenAI API, Claude API
- **UI**: Headless UI + Lucide Icons
- **Dados**: MongoDB, Recharts

## Sobre a Super Chat

A Super Chat é uma empresa com 13 anos de atuação no mercado de cuidados domiciliares, reconhecida por seu diferencial competitivo de contratar todos os cuidadores sob regime CLT.

### Dados Corporativos

- **Razão Social**: Super Chat Ltda
- **CNPJ**: 14.983.244/0001-46
- **Fundação**: 2012
- **Estrutura**: 150 funcionários ativos
- **Base de Clientes**: Mais de 500 famílias atendidas
- **Endereço**: Rua Dr. Constantino Paleta, 229 – Centro, Juiz de Fora/MG

### Serviços Oferecidos

- **Cuidados Domiciliares Especializados**: Atendimento focado em idosos
- **Atendimento Pós-Cirúrgico**: Suporte durante recuperação
- **Guardião do Lar**: Acompanhamento nas atividades diárias
- **Prontuário Digital 24/7**: Acesso em tempo real às informações
- **Supervisão Profissional**: Equipe de enfermagem qualificada

## Sistema de Branding

O projeto suporta múltiplas marcas (white-label) através de um sistema de temas dinâmico.

### Estrutura

```
brand/
├── brand.json              # Define currentBrand
├── superchat/
│   ├── brand.json          # Configuração de cores e textos
│   ├── favicon.ico
│   ├── icon-light.svg
│   ├── icon-dark.svg
│   ├── logotype-light.svg
│   ├── logotype-dark.svg
│   ├── banner-light.svg
│   └── banner-dark.svg
└── nic/
    └── ...                 # Mesma estrutura
```

### Configuração de Cores (`brand/{marca}/brand.json`)

```json
{
  "brand": "nic",
  "title": "NIC",
  "slogan": "Como posso te ajudar hoje",
  "temas": {
    "light": {
      "primary": "#dedede",
      "primaryText": "#181818",
      "accent": "#3d95d3",
      "surface": "#e8e8e8"
    },
    "dark": {
      "primary": "#181818",
      "primaryText": "#dedede",
      "accent": "#5fbcd3",
      "surface": "#2d2d2d"
    }
  }
}
```

### Derivação Automática de Cores

A partir da cor `surface`, o sistema deriva automaticamente 5 variações usando ajustes de luminosidade HSL:

| Variação | Light Mode | Dark Mode | Uso |
|----------|------------|-----------|-----|
| `subtle` | +6 | -12 | Fundo da página |
| `muted` | +3 | -6 | Sidebar, painéis secundários |
| `base` | 0 | 0 | Área principal |
| `elevated` | -8 | +8 | Cards, modais |
| `border` | -15 | +15 | Bordas |

### Arquivos de Processamento

| Arquivo | Função |
|---------|--------|
| `src/app/vite-plugin-theme.ts` | Plugin Vite que injeta `window.__THEME__` |
| `src/app/tailwind.config.js` | Carrega cores do brand para Tailwind |
| `src/app/src/styles/globals.css` | CSS variables fallback |

### Trocar de Marca

1. Edite `brand/brand.json`:
   ```json
   { "currentBrand": "superchat" }
   ```
2. Reinicie o servidor de desenvolvimento

## Conformidade e Segurança

- **LGPD**: Políticas de privacidade e consentimento explícito
- **Segurança**: Auditoria de sistemas e backups redundantes
- **Integração**: Compatibilidade com PrimeCare

---

*Este projeto está em desenvolvimento ativo.*
