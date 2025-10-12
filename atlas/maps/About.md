# Sobre a Estrutura LYT deste Projeto

Este documento explica a metodologia e estrutura de organização utilizada neste repositório, baseada no sistema **LYT (Link Your Thinking)** desenvolvido por Nick Milo.

## O que é LYT (Link Your Thinking)?

LYT é uma metodologia de gestão de conhecimento que enfatiza a conexão entre ideias através de links, criando uma rede orgânica de pensamentos interconectados. Ao invés de uma hierarquia rígida de pastas, o LYT permite que o conhecimento flua naturalmente, se organize por contexto e evolua ao longo do tempo.

### Princípios Fundamentais

1. **Ideias como Átomos**: Cada nota contém uma ideia atômica que pode ser ligada a outras
2. **Mapas como Índices**: Mapas funcionam como índices vivos que organizam e conectam ideias
3. **Fluxo Natural**: O conhecimento flui de acordo com seu estado de maturidade
4. **Conexões Emergentes**: As relações entre ideias emergem organicamente através dos links

## Estrutura de Pastas

### `+/` - Inbox (Ideias Quentes)

**Propósito**: Ponto de entrada para novas ideias, notas rápidas e informações que ainda precisam ser processadas.

**Como usar**:
- Capture ideias rapidamente sem se preocupar com organização
- Coloque notas de reuniões, insights, artigos salvos
- Revise periodicamente (diário/semanal) para processar o conteúdo
- Mova para locais apropriados quando as ideias "esfriarem"

**Características**:
- Alto volume, alta rotatividade
- Sem estrutura rígida
- Temporário por natureza

### `atlas/` - Base de Conhecimento

**Propósito**: Centro permanente do conhecimento organizado do projeto.

**Estrutura interna**:

#### `atlas/maps/`
Mapas são índices temáticos que organizam e conectam as notas (dots). Funcionam como "tabelas de conteúdo" vivas para áreas específicas do conhecimento.

**Exemplos de mapas**:
- `About.md` - Este documento, explicando a estrutura
- `Automation.md` - Mapa de soluções de automação
- `AI_Solutions.md` - Mapa de implementações de IA
- `Recruitment.md` - Mapa do processo de recrutamento

#### `atlas/dots/`
Dots são notas atômicas contendo conhecimento específico. Cada dot deve ser autocontido e focado em um único conceito.

**Exemplos de dots**:
- `whatsapp_automation.md` - Detalhes técnicos da automação de WhatsApp
- `primecare_integration.md` - Documentação da integração com PrimeCare
- `lgpd_compliance.md` - Diretrizes de conformidade com LGPD

**Como criar dots efetivos**:
- Uma ideia por arquivo
- Título descritivo e único
- Links para dots relacionados
- Referências a mapas relevantes

### `calendar/` - Histórico Datado

**Propósito**: Registro cronológico de ações, decisões e eventos importantes.

**Como usar**:
- Notas diárias: `YYYY-MM-DD.md`
- Registro de reuniões com data
- Decisões importantes tomadas
- Marcos do projeto

**Formato recomendado**:
```markdown
# 2025-10-12

## Reunião com Cliente
- Discutido prioridades da Fase 1
- Aprovado orçamento de R$ 2.900

## Decisões
- Stack escolhido: n8n + OpenAI API

## Próximos Passos
- [[whatsapp_automation]] - iniciar implementação
```

### `effort/` - Mesa de Trabalho

**Propósito**: Notas em progresso ativo. É onde o trabalho acontece.

**Estrutura interna**:

#### `effort/on/`
**Trabalho ativo no momento**. Notas que estão recebendo atenção imediata.
- Alta prioridade
- Revisão diária
- Limite recomendado: 3-5 notas

#### `effort/ongoing/`
**Trabalho contínuo**. Projetos em andamento, mas não necessariamente no foco diário.
- Média prioridade
- Revisão semanal
- Projetos de longo prazo

#### `effort/shimmering/`
**Trabalho lento**. Ideias que estão progredindo, mas de forma muito gradual.
- Baixa prioridade ativa
- Revisão quinzenal/mensal
- "Cozinhando em fogo baixo"

#### `effort/sleeping/`
**Trabalho pausado**. Projetos que estão temporariamente parados, mas não cancelados.
- Sem prioridade ativa
- Revisão mensal/trimestral
- Pode ser reativado quando necessário

**Fluxo de trabalho**:
```
+ (Inbox) → effort/on → effort/ongoing → effort/shimmering
                ↓            ↓                ↓
            atlas/dots   atlas/dots      atlas/dots
                         (quando amadurecer)
```

### `src/` - Códigos Fonte

**Propósito**: Armazenar todos os códigos-fonte dos sistemas e ferramentas desenvolvidas no projeto.

**Como usar**:
- Organize por projeto/sistema
- Mantenha estrutura de pastas coerente
- Documente código com comentários claros
- Inclua README em cada subprojeto

**Exemplo de estrutura**:
```
src/
├── whatsapp-bot/
│   ├── README.md
│   ├── workflows/
│   └── config/
├── dashboard/
│   ├── README.md
│   ├── app.py
│   └── components/
└── scripts/
    └── utils/
```

### `x/` - Anexos e Extras

**Propósito**: Armazenar documentos não-markdown, arquivos binários e recursos auxiliares.

**Tipos de conteúdo**:
- Imagens (`.png`, `.jpg`, `.svg`)
- PDFs e documentos
- Planilhas (`.xlsx`, `.csv`)
- Arquivos de configuração
- Templates
- Recursos de design

**Como referenciar**:
```markdown
![Diagrama de Arquitetura](../x/diagrams/architecture.png)
[Contrato PDF](../x/documents/contrato_fase1.pdf)
```

### `README.md` - Mapa Geral

**Propósito**: Documento principal que apresenta o projeto e serve como ponto de entrada.

**Características**:
- Visão geral do projeto específico (não da metodologia)
- Links para recursos principais
- Guia rápido de navegação
- Informações contextuais importantes

## Fluxo de Trabalho Recomendado

### 1. Captura (Inbox)
```
Nova ideia → +/ideia.md
```
Capture rapidamente sem se preocupar com perfeição.

### 2. Processamento (Effort)
```
+/ideia.md → effort/on/ideia_desenvolvida.md
```
Desenvolva a ideia, pesquise, escreva, conecte com outras notas.

### 3. Maturação (Atlas)
```
effort/on/ideia_desenvolvida.md → atlas/dots/conceito_maduro.md
```
Quando a ideia amadurece, crie um dot permanente no atlas.

### 4. Organização (Maps)
```
atlas/dots/conceito_maduro.md ← linked from → atlas/maps/tema.md
```
Conecte o novo dot aos mapas relevantes.

### 5. Progressão no Effort
```
effort/on → effort/ongoing → effort/shimmering → effort/sleeping
                                                        ↓
                                                (ou de volta ao on)
```

## Boas Práticas

### Para Notes (Dots)

1. **Atomicidade**: Uma ideia principal por nota
2. **Títulos Claros**: Use nomes descritivos e únicos
3. **Links Generosos**: Conecte com outras notas livremente
4. **Contexto Suficiente**: Cada nota deve fazer sentido sozinha
5. **Revisão Regular**: Atualize e refine notas antigas

### Para Mapas (Maps)

1. **Propósito Claro**: Cada mapa deve ter um tema ou objetivo definido
2. **Índice Vivo**: Atualize conforme novos dots são criados
3. **Estrutura Flexível**: Organize por contexto, não por hierarquia rígida
4. **Narrativa**: Mapas podem contar uma história através dos links
5. **Metadados**: Inclua data de criação e última atualização

### Para o Fluxo

1. **Revise o Inbox Regularmente**: Não deixe acumular
2. **Limite o WIP**: Máximo 3-5 notas em `effort/on`
3. **Mova Conscientemente**: Pense antes de mover entre pastas
4. **Delete sem Medo**: Nem tudo precisa ser salvo
5. **Conecte Sempre**: Crie links entre ideias relacionadas

## Diferença entre Nota e Documento

- **Nota (Dot)**: Ideia atômica, reutilizável, altamente linkada
- **Documento**: Entregável completo, autocontido, linear

**Exemplo**:
- Dot: `lgpd_compliance.md` (conceito de conformidade)
- Documento: `contrato_fase1.pdf` (artefato final)

## Vantagens desta Estrutura

1. **Flexibilidade**: Adapta-se ao seu fluxo de pensamento
2. **Escalabilidade**: Cresce organicamente com o projeto
3. **Descoberta**: Facilita encontrar conexões inesperadas
4. **Clareza**: Estado de cada ideia é visualmente claro
5. **Manutenção**: Fácil de manter e revisar

## Ferramentas Recomendadas

- **Obsidian**: Melhor para visualização de grafos e links
- **VSCode**: Ótimo para desenvolvimento com preview de markdown
- **Git**: Versionamento e colaboração
- **grep/ripgrep**: Busca rápida em texto
- **fzf**: Navegação rápida entre arquivos

## Metadados Úteis

Considere adicionar no topo dos seus dots/notas:

```markdown
---
criado: 2025-10-12
atualizado: 2025-10-12
tags: [automacao, whatsapp, ia]
status: maduro
tipo: dot
---
```

## Recursos Adicionais

Para aprender mais sobre LYT:
- [LYT Kit](https://www.linkingyourthinking.com/) - Site oficial
- [Obsidian Community](https://obsidian.md/community) - Comunidade ativa
- [Zettelkasten Method](https://zettelkasten.de/) - Método relacionado

---

**Última atualização**: 2025-10-12

Esta estrutura é viva e deve evoluir conforme as necessidades do projeto. Adapte-a livremente para melhor servir seu propósito.
