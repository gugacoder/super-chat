# Implementação da Tool help_search no n8n

Guia completo para adicionar funcionalidade de busca de ajuda no workflow `ciacuidadores.com.br.json`.

## 📋 Visão Geral

A tool `help_search_tool` permite que o agente IA busque na documentação interna do sistema para responder perguntas dos usuários sobre funcionalidades.

**Funcionalidades:**
- Busca full-text na coleção `help_docs`
- Suporta busca por keywords
- Retorna top N resultados mais relevantes
- Melhora a capacidade do agente de explicar o sistema

## 🔧 Passo 1: Adicionar Action no Switch

No nodo `switch` (id: `e41959bd-bb61-4a6d-a420-9c852b70bd76`), adicionar nova condição:

```json
{
  "conditions": {
    "options": {
      "caseSensitive": true,
      "leftValue": "",
      "typeValidation": "strict",
      "version": 2
    },
    "conditions": [
      {
        "id": "help-search-condition-id",
        "leftValue": "={{ $json.action }}",
        "rightValue": "help_search",
        "operator": {
          "type": "string",
          "operation": "equals",
          "name": "filter.operator.equals"
        }
      }
    ],
    "combinator": "and"
  },
  "renameOutput": true,
  "outputKey": "help_search"
}
```

## 🔧 Passo 2: Criar Nodo MongoDB Search

Adicionar nodo MongoDB conectado à saída `help_search` do switch:

```json
{
  "parameters": {
    "operation": "find",
    "collection": "help_docs",
    "options": {
      "limit": "={{ $json.payload.limit || 3 }}",
      "sort": { "score": { "$meta": "textScore" } }
    },
    "query": "={{ JSON.stringify({ $text: { $search: $json.payload.query } }) }}"
  },
  "type": "n8n-nodes-base.mongoDb",
  "typeVersion": 1.2,
  "position": [304, -500],
  "id": "help-search-mongo-node-id",
  "name": "Search Help Docs",
  "credentials": {
    "mongoDb": {
      "id": "sqIDymRQE4IZWAHw",
      "name": "mongo.codrstudio.dev"
    }
  }
}
```

## 🔧 Passo 3: Criar Tool Workflow

Adicionar nodo Tool Workflow para expor a busca ao agente:

```json
{
  "parameters": {
    "description": "Busca na documentação interna do sistema.\\n\\nUse esta ferramenta quando o usuário perguntar:\\n- Como usar uma funcionalidade\\n- O que faz determinado módulo\\n- Onde encontrar algo na plataforma\\n- Ajuda sobre o sistema\\n\\nPayload:\\n```json\\n{\\n  \\\"query\\\": \\\"como funciona recrutamento\\\",\\n  \\\"limit\\\": 3\\n}\\n```\\n\\nExemplos:\\n- \\\"Como funciona o recrutamento automatizado?\\\"\\n- \\\"O que é a fila de aprovações?\\\"\\n- \\\"Como usar o chat analítico?\\\"",
    "workflowId": {
      "__rl": true,
      "value": "232aEO9yov6tYBqq",
      "mode": "list",
      "cachedResultName": "ciacuidadores.com.br"
    },
    "workflowInputs": {
      "mappingMode": "defineBelow",
      "value": {
        "action": "help_search",
        "payload": "={{ /*n8n-auto-generated-fromAI-override*/ $fromAI('payload', ``, 'string') }}"
      },
      "matchingColumns": [],
      "schema": [
        {
          "id": "action",
          "displayName": "action",
          "required": false,
          "defaultMatch": false,
          "display": true,
          "canBeUsedToMatch": true,
          "type": "string"
        },
        {
          "id": "payload",
          "displayName": "payload",
          "required": false,
          "defaultMatch": false,
          "display": true,
          "canBeUsedToMatch": true,
          "type": "object"
        }
      ],
      "attemptToConvertTypes": false,
      "convertFieldsToString": false
    }
  },
  "type": "@n8n/n8n-nodes-langchain.toolWorkflow",
  "typeVersion": 2.2,
  "position": [1648, -1552],
  "id": "help-search-tool-id",
  "name": "help_search_tool"
}
```

## 🔧 Passo 4: Conectar Tool ao Agent

Adicionar conexão da tool ao `ai_agent`:

```json
"help_search_tool": {
  "ai_tool": [
    [
      {
        "node": "ai_agent",
        "type": "ai_tool",
        "index": 0
      }
    ]
  ]
}
```

## 🔧 Passo 5: Atualizar System Prompt (Opcional)

No nodo `ai_agent`, adicionar à seção de ferramentas do system prompt:

```markdown
## Ferramentas de Ajuda

- **help_search_tool**: Busca na documentação interna
  - Quando o usuário perguntar sobre funcionalidades
  - Quando precisar explicar como usar o sistema
  - Para encontrar informações sobre módulos

  Exemplo:
  ```json
  {
    "query": "como funciona o recrutamento",
    "limit": 3
  }
  ```
```

## 📊 Estrutura de Payload

### Input (do usuário/agente)

```json
{
  "action": "help_search",
  "payload": {
    "query": "como funciona recrutamento automatizado",
    "limit": 3  // opcional, padrão: 3
  }
}
```

### Output (do MongoDB)

```json
[
  {
    "_id": "help_recrutamentoautomatizado",
    "titulo": "Recrutamento Automatizado",
    "descricao": "Sistema automatiza toda a jornada...",
    "conteudo": "# Recrutamento Automatizado\\n\\n...",
    "keywords": ["recrutamento", "whatsapp", "ia"],
    "categoria": "funcionalidade",
    "url": "/recrutamento-automatizado",
    "secao": "FASE 1 - QUICK WIN"
  },
  // ... mais 2 resultados
]
```

## 🧪 Testando a Tool

### Teste 1: Via Chat

```
Usuário: Como funciona o recrutamento automatizado?

Agente: (usa help_search_tool internamente)
> Consultando documentação sobre recrutamento...

O Recrutamento Automatizado é uma funcionalidade que...
[resposta baseada nos docs encontrados]
```

### Teste 2: Via API Direct

```bash
curl -X POST https://n8n.exemplo.com/webhook/chat \\
  -H "Content-Type: application/json" \\
  -d '{
    "action": "help_search",
    "payload": {
      "query": "dashboard",
      "limit": 2
    }
  }'
```

## 🔍 Tipos de Busca Suportados

### 1. Busca Full-Text (Recomendado)

```javascript
{
  $text: { $search: "recrutamento candidato" }
}
```

**Vantagens:**
- Busca semântica
- Relevância automática (score)
- Suporta múltiplas palavras

### 2. Busca por Keywords

```javascript
{
  keywords: { $in: ["recrutamento", "dashboard"] }
}
```

**Vantagens:**
- Mais rápida
- Match exato
- Bom para categorização

### 3. Busca por Regex (Fallback)

```javascript
{
  $or: [
    { titulo: { $regex: "recrutamento", $options: "i" } },
    { descricao: { $regex: "recrutamento", $options: "i" } }
  ]
}
```

**Vantagens:**
- Funciona sem índices
- Busca parcial

## 📈 Melhorias Futuras

### Opção A: Rankeamento Manual

Adicionar campo `priority` aos docs:

```json
{
  "_id": "help_home",
  "priority": 10,  // 0-10, maior = mais importante
  ...
}
```

Ordenar por: `priority DESC, score DESC`

### Opção B: Busca Híbrida

Combinar full-text + keywords:

```javascript
{
  $and: [
    { $text: { $search: query } },
    { keywords: { $in: extractedKeywords } }
  ]
}
```

### Opção C: Cache de Respostas

Armazenar perguntas frequentes:

```javascript
// Coleção: faq_cache
{
  "question_normalized": "como funciona recrutamento",
  "doc_ids": ["help_recrutamento", "help_candidato"],
  "access_count": 42,
  "last_accessed": "2025-10-16"
}
```

## 🐛 Troubleshooting

### Erro: "No documents found"

**Causa:** Coleção `help_docs` vazia ou índices não criados

**Solução:**
```bash
python src/scripts/populate-help-docs.py
```

### Erro: "Text search not enabled"

**Causa:** Índice de texto não existe

**Solução:**
```javascript
db.help_docs.createIndex({
  titulo: "text",
  descricao: "text",
  conteudo: "text",
  keywords: "text"
})
```

### Resultados irrelevantes

**Causa:** Query muito genérica

**Solução:** Melhorar a query do agente ou adicionar filtros:
```javascript
{
  $text: { $search: query },
  categoria: "dashboard"  // filtro adicional
}
```

## 📚 Referências

- [MongoDB Text Search](https://docs.mongodb.com/manual/text-search/)
- [n8n MongoDB Node](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.mongodb/)
- [n8n Tool Workflow](https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.toolworkflow/)

---

**Última atualização:** 2025-10-16
**Versão:** 1.0.0
