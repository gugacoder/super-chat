```markdown
# Padrão de Models - CODR Studio

## Visão Geral

Este documento define o padrão de estrutura para definição de models (agentes/assistentes) utilizados nas aplicações CODR Studio e CiaPrimeCare.

---

## Estrutura do Arquivo

O arquivo segue o formato JSON com a seguinte estrutura raiz:

```json
{
  "object": "list",
  "data": [ ... ]
}
```

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `object` | string | Tipo do objeto. Sempre `"list"` |
| `data` | array | Lista de models disponíveis |

---

## Estrutura de um Model

Cada model no array `data` segue esta estrutura:

```json
{
  "id": "string",
  "object": "model",
  "created": 1728518400,
  "owned_by": "string",
  "metadata": {
    "icon": [],
    "title": "string",
    "description": "string"
  }
}
```

### Campos Principais

| Campo | Tipo | Obrigatório | Descrição |
|-------|------|-------------|-----------|
| `id` | string | ✅ | Identificador único do model (kebab-case, sem espaços) |
| `object` | string | ✅ | Tipo do objeto. Sempre `"model"` |
| `created` | integer | ✅ | Timestamp Unix da criação |
| `owned_by` | string | ✅ | Domínio ou identificador do proprietário |
| `metadata` | object | ✅ | Metadados de exibição e configuração |

### Objeto `metadata`

| Campo | Tipo | Obrigatório | Descrição |
|-------|------|-------------|-----------|
| `icon` | array | ✅ | Lista de referências de ícones (ver seção abaixo) |
| `title` | string | ✅ | Nome amigável para exibição na UI |
| `description` | string | ✅ | Descrição curta do propósito do model |

---

## Padrão de Ícones

O campo `icon` é um array que contém múltiplas referências para o mesmo ícone em diferentes bibliotecas, permitindo fallback automático.

### Formato

```json
"icon": ["base", "fa-*", "mdi-*", "luc-*", "emoji-*", "🎨"]
```

### Prefixos

| Prefixo | Biblioteca | Exemplo |
|---------|-----------|---------|
| *(sem prefixo)* | Nome base/genérico | `"sparkles"` |
| `fa-` | Font Awesome | `"fa-magic"` |
| `mdi-` | Material Design Icons | `"mdi-creation"` |
| `luc-` | Lucide Icons | `"luc-sparkles"` |
| `emoji-` | Nome do emoji | `"emoji-sparkles"` |
| *(emoji direto)* | Emoji Unicode | `"✨"` |

### Estratégia de Fallback

O aplicativo deve tentar carregar os ícones na ordem do array:

1. Tenta carregar da biblioteca de ícones preferida
2. Se falhar, tenta a próxima biblioteca
3. Como último fallback, usa o emoji Unicode direto

### Exemplo Completo

```json
"icon": ["sparkles", "fa-magic", "mdi-creation", "luc-sparkles", "emoji-sparkles", "✨"]
```

---

## Models Disponíveis

| ID | Ícone | Title | Descrição |
|----|-------|-------|-----------|
| `chat` | 💬 | Chat | Conversa livre e interação direta com o assistente de IA |
| `assistente` | ✨ | Assistente | Assistente virtual para atendimento e suporte geral ao usuário |
| `analista` | 📊 | Analista de Dados | Especialista em consultas, métricas e análise de dados operacionais |
| `simulador` | 🧪 | Simulador | Ferramenta para simulação de cenários e projeções operacionais |

---

## Exemplo Completo

```json
{
  "object": "list",
  "data": [
    {
      "id": "chat",
      "object": "model",
      "created": 1728518400,
      "owned_by": "ciacuidadores.com.br",
      "metadata": {
        "icon": ["message-circle", "fa-comment", "mdi-message", "luc-message-circle", "emoji-message", "💬"],
        "title": "Chat",
        "description": "Conversa livre e interação direta com o assistente de IA."
      }
    },
    {
      "id": "assistente",
      "object": "model",
      "created": 1728518400,
      "owned_by": "ciacuidadores.com.br",
      "metadata": {
        "icon": ["sparkles", "fa-magic", "mdi-creation", "luc-sparkles", "emoji-sparkles", "✨"],
        "title": "Assistente",
        "description": "Assistente virtual para atendimento e suporte geral ao usuário."
      }
    },
    {
      "id": "analista",
      "object": "model",
      "created": 1728518400,
      "owned_by": "ciacuidadores.com.br",
      "metadata": {
        "icon": ["chart-bar", "fa-chart-bar", "mdi-chart-bar", "luc-chart-bar", "emoji-chart", "📊"],
        "title": "Analista de Dados",
        "description": "Especialista em consultas, métricas e análise de dados operacionais."
      }
    },
    {
      "id": "simulador",
      "object": "model",
      "created": 1728518400,
      "owned_by": "ciacuidadores.com.br",
      "metadata": {
        "icon": ["flask", "fa-flask", "mdi-flask", "luc-flask-conical", "emoji-flask", "🧪"],
        "title": "Simulador",
        "description": "Ferramenta para simulação de cenários e projeções operacionais."
      }
    }
  ]
}
```

---

## Boas Práticas

1. **IDs únicos:** Use identificadores únicos em kebab-case
2. **Ícones validados:** Sempre verifique se os ícones existem nas bibliotecas referenciadas
3. **Fallback garantido:** Sempre inclua o emoji Unicode como último item do array
4. **Descrições concisas:** Mantenha descrições curtas e objetivas (máx. 100 caracteres)
5. **Consistência:** Use o mesmo `owned_by` para models do mesmo tenant

---

## Referências

- [Font Awesome](https://fontawesome.com/icons)
- [Material Design Icons](https://pictogrammers.com/library/mdi/)
- [Lucide Icons](https://lucide.dev/icons)

---

*Última atualização: Novembro 2025*
*Versão: 1.0*
```

Quer que eu salve como arquivo `.md` para download?