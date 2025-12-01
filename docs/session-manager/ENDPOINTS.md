# Session Manager API

API para gestão de sessões de chat do CiaPrime Chat.

**Base URL:** `https://n8n.cia.codr.studio/webhook`

## Autenticação

A API suporta dois métodos de autenticação:

### Via Cookie (Recomendado para frontend)
```
Cookie: access_token=<JWT_TOKEN>
```

### Via Header Authorization
```
Authorization: Bearer <JWT_TOKEN>
```

O JWT contém informações do usuário autenticado:
- `sub`: ID do usuário (UUID)
- `tenant_id`: ID do tenant
- `name`: Nome do usuário
- `email`: Email do usuário
- `roles`: Lista de roles

---

## Endpoints

| # | Método | Endpoint | Descrição |
|---|--------|----------|-----------|
| 1 | GET | `/api/v1/sessions` | Listar todas as sessões |
| 2 | GET | `/api/v1/sessions/info` | Obter informações de uma sessão |
| 3 | GET | `/api/v1/sessions/history` | Obter histórico de mensagens |
| 4 | PATCH | `/api/v1/sessions/update` | Atualizar título da sessão |
| 5 | GET | `/api/v1/sessions/search` | Pesquisar sessões por termo |
| 6 | DELETE | `/api/v1/sessions/remove` | Deletar sessão |

---

### 1. Listar Sessões

Retorna todas as sessões do usuário autenticado com suporte a paginação.

**Endpoint:** `GET /api/v1/sessions`

**Headers:**
```
Cookie: access_token=<JWT_TOKEN>
```

**Query Parameters:**
| Parâmetro | Tipo | Obrigatório | Default | Descrição |
|-----------|------|-------------|---------|-----------|
| `limit` | number | Não | 20 | Número máximo de sessões a retornar |
| `offset` | number | Não | 0 | Número de sessões a pular (para paginação) |

**Request Body:** Nenhum

**Exemplo de Requisição:**
```bash
# Listar todas (com defaults)
curl -s "https://n8n.cia.codr.studio/webhook/api/v1/sessions" \
  -H "Cookie: access_token=<JWT_TOKEN>"

# Com paginação (pular 3, retornar 6)
curl -s "https://n8n.cia.codr.studio/webhook/api/v1/sessions?offset=3&limit=6" \
  -H "Cookie: access_token=<JWT_TOKEN>"
```

**Exemplo de Resposta (200):**
```json
{
  "code": 200,
  "data": [
    {
      "sessionId": "users:af4374c5-1cb7-498a-8624-19e492b91fd0:sessions:8b45777c-74d6-49b8-99f2-71ef65eba447",
      "title": "Teste de Atualizacao",
      "createdAt": 1764520822056,
      "updateAt": 1764520822056
    },
    {
      "sessionId": "9250f1f8-2c32-466a-bee5-47c32920007a",
      "title": "No título para o chat",
      "createdAt": 1764525402564,
      "updateAt": 1764526482141
    }
  ]
}
```

**Campos da Resposta:**
| Campo | Tipo | Descrição |
|-------|------|-----------|
| `sessionId` | string | Identificador único da sessão |
| `title` | string | Título da sessão |
| `createdAt` | number | Timestamp de criação (milliseconds) |
| `updateAt` | number | Timestamp da última atualização |

---

### 2. Obter Informações da Sessão

Retorna metadados de uma sessão específica.

**Endpoint:** `GET /api/v1/sessions/info`

**Headers:**
```
Cookie: access_token=<JWT_TOKEN>
```

**Query Parameters:**
| Parâmetro | Tipo | Obrigatório | Descrição |
|-----------|------|-------------|-----------|
| `sessionId` | string | Sim | ID da sessão (UUID simples) |

**Exemplo de Requisição:**
```bash
curl -s "https://n8n.cia.codr.studio/webhook/api/v1/sessions/info?sessionId=9250f1f8-2c32-466a-bee5-47c32920007a" \
  -H "Cookie: access_token=<JWT_TOKEN>"
```

**Exemplo de Resposta (200):**
```json
{
  "code": 200,
  "data": {
    "createdAt": "1764525402564",
    "sessionId": "9250f1f8-2c32-466a-bee5-47c32920007a",
    "updateAt": "1764526482141",
    "title": "No título para o chat"
  }
}
```

**Erro (404):**
```json
{
  "code": 404,
  "message": "Sessão não encontrada"
}
```

---

### 3. Obter Histórico da Sessão

Retorna as mensagens de uma sessão com suporte a paginação.

**Endpoint:** `GET /api/v1/sessions/history`

**Headers:**
```
Cookie: access_token=<JWT_TOKEN>
```

**Query Parameters:**
| Parâmetro | Tipo | Obrigatório | Default | Descrição |
|-----------|------|-------------|---------|-----------|
| `sessionId` | string | Sim | - | ID da sessão (UUID simples) |
| `limit` | number | Não | todos | Número máximo de mensagens a retornar |
| `offset` | number | Não | 0 | Número de mensagens a pular (para paginação) |

**Exemplo de Requisição:**
```bash
# Sem paginação (retorna todas)
curl -s "https://n8n.cia.codr.studio/webhook/api/v1/sessions/history?sessionId=9250f1f8-2c32-466a-bee5-47c32920007a" \
  -H "Cookie: access_token=<JWT_TOKEN>"

# Com paginação (primeiras 30 mensagens mais recentes)
curl -s "https://n8n.cia.codr.studio/webhook/api/v1/sessions/history?sessionId=9250f1f8-2c32-466a-bee5-47c32920007a&limit=30&offset=0" \
  -H "Cookie: access_token=<JWT_TOKEN>"

# Próximas 30 mensagens
curl -s "https://n8n.cia.codr.studio/webhook/api/v1/sessions/history?sessionId=9250f1f8-2c32-466a-bee5-47c32920007a&limit=30&offset=30" \
  -H "Cookie: access_token=<JWT_TOKEN>"
```

**Exemplo de Resposta (200):**
```json
{
  "code": 200,
  "data": {
    "createdAt": "1764525402564",
    "sessionId": "9250f1f8-2c32-466a-bee5-47c32920007a",
    "updateAt": "1764526482141",
    "title": "No título para o chat",
    "history": [
      {
        "type": "ai",
        "data": {
          "content": "Aqui estão os 10 primeiros funcionários...",
          "tool_calls": [],
          "invalid_tool_calls": [],
          "additional_kwargs": {},
          "response_metadata": {}
        }
      },
      {
        "type": "human",
        "data": {
          "content": "lista os 10 primeiros funcionarios\n\n<user_context>...</user_context>",
          "additional_kwargs": {},
          "response_metadata": {}
        }
      }
    ]
  }
}
```

**Campos do History:**
| Campo | Tipo | Descrição |
|-------|------|-----------|
| `type` | string | Tipo da mensagem: `human` (usuário) ou `ai` (assistente) |
| `data.content` | string | Conteúdo da mensagem |
| `data.tool_calls` | array | Chamadas de ferramentas (apenas em `ai`) |
| `data.additional_kwargs` | object | Metadados adicionais |
| `data.response_metadata` | object | Metadados da resposta |

**Nota:** O array `history` está em ordem **reversa** (mensagens mais recentes primeiro).

**Erro (404):**
```json
{
  "code": 404,
  "message": "Sessão não encontrada"
}
```

---

### 4. Atualizar Sessão

Atualiza metadados de uma sessão (ex: título).

**Endpoint:** `PATCH /api/v1/sessions/update`

**Headers:**
```
Cookie: access_token=<JWT_TOKEN>
Content-Type: application/json
```

**Request Body:**
```json
{
  "sessionId": "9250f1f8-2c32-466a-bee5-47c32920007a",
  "title": "Novo Título da Conversa"
}
```

| Campo | Tipo | Obrigatório | Descrição |
|-------|------|-------------|-----------|
| `sessionId` | string | Sim | ID da sessão (UUID simples) |
| `title` | string | Sim | Novo título |

**Exemplo de Requisição:**
```bash
curl -s -X PATCH "https://n8n.cia.codr.studio/webhook/api/v1/sessions/update" \
  -H "Cookie: access_token=<JWT_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"sessionId": "9250f1f8-2c32-466a-bee5-47c32920007a", "title": "Titulo Atualizado"}'
```

**Exemplo de Resposta (200):**
```json
{
  "code": 200,
  "data": {
    "sessionId": "9250f1f8-2c32-466a-bee5-47c32920007a",
    "title": "Titulo Atualizado",
    "createdAt": "1764525402564",
    "updateAt": "1764526482141"
  }
}
```

---

### 5. Pesquisar Sessões

Pesquisa sessões por termo em títulos e conteúdo das mensagens, com suporte a paginação.

**Endpoint:** `GET /api/v1/sessions/search`

**Headers:**
```
Cookie: access_token=<JWT_TOKEN>
```

**Query Parameters:**
| Parâmetro | Tipo | Obrigatório | Default | Descrição |
|-----------|------|-------------|---------|-----------|
| `q` | string | Sim | - | Termo de busca |
| `limit` | number | Não | 20 | Número máximo de resultados a retornar |
| `offset` | number | Não | 0 | Número de resultados a pular (para paginação) |

**Exemplo de Requisição:**
```bash
# Pesquisa simples
curl -s "https://n8n.cia.codr.studio/webhook/api/v1/sessions/search?q=funcionario" \
  -H "Cookie: access_token=<JWT_TOKEN>"

# Com paginação (pular 3, retornar 6)
curl -s "https://n8n.cia.codr.studio/webhook/api/v1/sessions/search?q=funcionario&offset=3&limit=6" \
  -H "Cookie: access_token=<JWT_TOKEN>"
```

**Exemplo de Resposta (200):**
```json
{
  "code": 200,
  "data": {
    "searchQuery": "funcionario",
    "match": true,
    "matches": [
      {
        "sessionId": "9250f1f8-2c32-466a-bee5-47c32920007a",
        "title": "Titulo Atualizado",
        "createdAt": "1764525402564",
        "updateAt": "1764526482141",
        "snippets": [
          {
            "term": "funcionario",
            "position": 1282,
            "snippet": "...lista os 10 primeiros funcionarios..."
          }
        ]
      }
    ]
  }
}
```

**Campos da Resposta:**
| Campo | Tipo | Descrição |
|-------|------|-----------|
| `searchQuery` | string | Termo pesquisado |
| `match` | boolean | Se encontrou resultados |
| `matches` | array | Lista de sessões com matches |
| `matches[].sessionId` | string | ID da sessão |
| `matches[].title` | string \| null | Título da sessão (pode ser null) |
| `matches[].createdAt` | string \| null | Timestamp de criação (pode ser null) |
| `matches[].updateAt` | string \| null | Timestamp de atualização (pode ser null) |
| `matches[].snippets` | array | Trechos onde o termo aparece |
| `matches[].snippets[].term` | string | Termo encontrado |
| `matches[].snippets[].position` | number | Posição no texto |
| `matches[].snippets[].snippet` | string | Trecho com contexto |

**Resposta sem resultados:**
```json
{
  "code": 200,
  "data": {
    "searchQuery": "xyz",
    "match": false,
    "matches": []
  }
}
```

---

### 6. Deletar Sessão

Remove permanentemente uma sessão e todo seu histórico.

**Endpoint:** `DELETE /api/v1/sessions/remove`

**Headers:**
```
Cookie: access_token=<JWT_TOKEN>
Content-Type: application/json
```

**Request Body:**
```json
{
  "sessionId": "9250f1f8-2c32-466a-bee5-47c32920007a"
}
```

| Campo | Tipo | Obrigatório | Descrição |
|-------|------|-------------|-----------|
| `sessionId` | string | Sim | ID da sessão (UUID simples) |

**Exemplo de Requisição:**
```bash
curl -s -X DELETE "https://n8n.cia.codr.studio/webhook/api/v1/sessions/remove" \
  -H "Cookie: access_token=<JWT_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"sessionId": "9250f1f8-2c32-466a-bee5-47c32920007a"}'
```

**Exemplo de Resposta (200):**
```json
{
  "code": 200,
  "message": "Sessão removida com sucesso"
}
```

**Erro (404):**
```json
{
  "code": 200,
  "message": "Sessão não encontrada"
}
```

**Nota:** O endpoint retorna código 200 mesmo quando a sessão não é encontrada, diferenciando pelo campo `message`.

---

## Códigos de Status

| Código | Descrição |
|--------|-----------|
| 200 | Sucesso |
| 401 | Não autenticado (token inválido ou ausente) |
| 404 | Sessão não encontrada |
| 500 | Erro interno do servidor |

---

## Notas de Implementação

### Formato do sessionId

O `sessionId` pode estar em dois formatos:
1. **UUID simples:** `9250f1f8-2c32-466a-bee5-47c32920007a`
2. **Formato completo:** `users:<userId>:sessions:<sessionId>`

Para os endpoints `/info`, `/history` e `/update`, use o **UUID simples**.

O endpoint `/sessions` (listar) pode retornar ambos os formatos.

### Timestamps

Todos os timestamps estão em **milliseconds desde Unix epoch** (formato JavaScript `Date.now()`).

Para converter para ISO 8601:
```javascript
new Date(1764520822056).toISOString()
// "2025-11-30T12:00:22.056Z"
```

### Mapeamento de Tipos para o Frontend

Para converter o histórico do backend para o formato do frontend:

```typescript
interface BackendMessage {
  type: 'human' | 'ai'
  data: {
    content: string
    tool_calls?: any[]
    additional_kwargs?: object
    response_metadata?: object
  }
}

interface FrontendMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp?: Date
}

function mapHistory(history: BackendMessage[]): FrontendMessage[] {
  return history
    .reverse() // Inverter para ordem cronológica
    .map((msg, index) => ({
      id: `msg-${index}`,
      role: msg.type === 'human' ? 'user' : 'assistant',
      content: msg.data.content
    }))
}
```
