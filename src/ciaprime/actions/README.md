# CiaPrime Actions - Sistema de Ferramentas para IA

Este diretório contém o mapeamento completo de **ações (tools/functions)** que uma IA pode executar sobre o banco de dados MongoDB do CiaPrime.

## Visão Geral

O sistema de actions permite que agentes de IA operem de forma estruturada e segura sobre as **17 collections** do modelo de dados, executando operações CRUD e workflows complexos.

### Características

- **Auto-descritivo**: Cada action contém descrição, parâmetros e exemplos
- **Validado**: JSON Schema para validação de parâmetros
- **Organizado**: Agrupado por módulo/solução
- **Auditável**: Todas as ações críticas geram logs de auditoria
- **Extensível**: Fácil adicionar novas actions

## Estrutura de Diretórios

```
src/ciaprime/actions/
├── README.md                              # Este arquivo
├── index.json                             # Índice de todas as actions (17 collections, ~150 actions)
│
├── recrutamento/                          # Soluções 1 & 2
│   ├── candidatos.actions.json            # 12 ações
│   ├── entrevistas.actions.json           # 10 ações
│   └── interacoes_whatsapp.actions.json   # 8 ações
│
├── operacao/                              # Solução 7 & Operacional
│   ├── funcionarios.actions.json          # 10 ações
│   ├── assistidos.actions.json            # 8 ações
│   └── matching.actions.json              # 7 ações
│
├── relatorios/                            # Solução 5
│   └── relatorios.actions.json            # 12 ações
│
├── expectativas/                          # Solução 6
│   ├── expectativas.actions.json          # 8 ações
│   ├── registros.actions.json             # 9 ações
│   └── comportamento.actions.json         # 7 ações
│
├── analytics/                             # Soluções 3 & 4
│   ├── metricas.actions.json              # 9 ações
│   ├── insights.actions.json              # 7 ações
│   └── conversas_chat.actions.json        # 6 ações
│
└── plataforma/                            # Solução 8
    ├── notificacoes.actions.json          # 8 ações
    ├── fila_aprovacoes.actions.json       # 10 ações
    ├── audit_logs.actions.json            # 5 ações (read-only)
    └── usuarios.actions.json              # 8 ações
```

## Formato de Action

Cada arquivo `*.actions.json` segue este formato:

```json
{
  "collection": "nome_collection",
  "description": "Descrição da collection e seu propósito",
  "database": "ciaprime_demo",
  "actions": [
    {
      "name": "nome_da_acao",
      "method": "CREATE | READ | UPDATE | DELETE | WORKFLOW",
      "description": "O que esta ação faz",
      "parameters": {
        "required": ["campo1", "campo2"],
        "optional": ["campo3", "campo4"],
        "schema": {
          "type": "object",
          "properties": {
            "campo1": {"type": "string", "description": "..."},
            "campo2": {"type": "number", "minimum": 0}
          }
        }
      },
      "returns": {
        "type": "object",
        "properties": {
          "success": {"type": "boolean"},
          "data": {"type": "object"},
          "message": {"type": "string"}
        }
      },
      "permissions": ["admin", "supervisora"],
      "audit": true,
      "example": {
        "input": { /* parâmetros de exemplo */ },
        "output": { /* resultado esperado */ }
      }
    }
  ]
}
```

## Tipos de Métodos

### CRUD Básico

- **CREATE**: Inserir novos documentos
- **READ**: Buscar/listar documentos
- **UPDATE**: Modificar documentos existentes
- **DELETE**: Remover ou arquivar documentos (soft delete preferencial)

### WORKFLOW

Ações compostas que envolvem múltiplas collections e steps:

```json
{
  "name": "fluxo_completo_entrevista",
  "method": "WORKFLOW",
  "description": "Agenda entrevista e automatiza comunicação",
  "steps": [
    "agendar_entrevista",
    "enviar_confirmacao_whatsapp",
    "agendar_lembrete_24h",
    "atualizar_status_candidato"
  ],
  "collections_affected": ["entrevistas", "interacoes_whatsapp", "candidatos"]
}
```

## Como Usar

### 1. Descobrir Actions Disponíveis

Leia o arquivo `index.json` para obter uma lista completa de todas as actions:

```javascript
// Node.js
const index = require('./index.json');
console.log(index.actions.map(a => a.name));

// Python
import json
with open('index.json') as f:
    index = json.load(f)
    print([a['name'] for a in index['actions']])
```

### 2. Carregar Actions de um Módulo

```javascript
// Node.js
const candidatosActions = require('./recrutamento/candidatos.actions.json');

// Python
import json
with open('recrutamento/candidatos.actions.json') as f:
    candidatos_actions = json.load(f)
```

### 3. Executar uma Action

```javascript
// Exemplo conceitual - requer implementação de executor
const executor = new ActionExecutor('mongodb://localhost:27017', 'ciaprime_demo');

// Executar action
const result = await executor.execute('cadastrar_candidato', {
  nome: "Maria Santos",
  telefone: "+5532999991234",
  email: "maria.santos@email.com",
  experiencia: {
    anos_total: 8,
    areas: ["Alzheimer"]
  }
});

console.log(result);
// {
//   success: true,
//   data: { candidato_id: "cand001", score_confianca: 94 },
//   message: "Candidato cadastrado com sucesso"
// }
```

### 4. Validar Parâmetros Antes de Executar

```javascript
const Ajv = require('ajv');
const ajv = new Ajv();

const action = candidatosActions.actions.find(a => a.name === 'cadastrar_candidato');
const validate = ajv.compile(action.parameters.schema);

const params = { nome: "Maria Santos" /* ... */ };
const valid = validate(params);

if (!valid) {
  console.error(validate.errors);
}
```

## Convenções e Regras

### Nomenclatura

- **Actions**: `verbo_substantivo` (snake_case)
  - Exemplos: `cadastrar_candidato`, `buscar_funcionarios_ativos`, `enviar_relatorio`
- **Parâmetros**: snake_case em português
- **Retornos**: Sempre incluir `success: boolean`

### Segurança

#### Permissões

Cada action especifica quais roles podem executá-la:

```json
{
  "permissions": ["admin", "supervisora"],
  "description": "Apenas admin e supervisora podem executar"
}
```

**Roles disponíveis**:
- `admin`: Acesso total
- `supervisora`: Operações de gestão (exceto configurações críticas)
- `guardiao`: Apenas leitura de seus próprios dados
- `sistema_ia`: Automações (permissões específicas por action)

#### Auditoria

Actions críticas devem ter `"audit": true`:

```json
{
  "name": "aprovar_relatorio",
  "audit": true,
  "audit_details": {
    "tipo_acao": "aprovacao_relatorio",
    "campos_registrados": ["versao_original", "versao_editada", "motivo"]
  }
}
```

Isso gera automaticamente entrada em `audit_logs` collection.

### Soft Delete

**Nunca** delete documentos críticos fisicamente. Use soft delete:

```json
{
  "name": "arquivar_candidato",
  "method": "UPDATE",
  "description": "Marca candidato como arquivado (soft delete)",
  "parameters": {
    "required": ["candidato_id", "motivo_arquivamento"]
  },
  "implementation": {
    "update": {
      "status": "arquivado",
      "arquivado_em": "{{now}}",
      "motivo_arquivamento": "{{params.motivo_arquivamento}}"
    }
  }
}
```

### Validação de Dados

Sempre inclua JSON Schema completo:

```json
{
  "parameters": {
    "schema": {
      "type": "object",
      "required": ["nome", "telefone"],
      "properties": {
        "nome": {
          "type": "string",
          "minLength": 3,
          "maxLength": 100,
          "description": "Nome completo do candidato"
        },
        "telefone": {
          "type": "string",
          "pattern": "^\\+55\\d{10,11}$",
          "description": "Telefone no formato +5532999991234"
        }
      }
    }
  }
}
```

## Actions por Categoria

### Recrutamento (30 actions)

**candidatos.actions.json** (12 actions):
- CREATE: `cadastrar_candidato`, `importar_curriculos_lote`
- READ: `buscar_candidatos`, `listar_candidatos_regiao`, `obter_candidato`, `calcular_score_confianca`
- UPDATE: `convocar_candidato`, `atualizar_score`, `atualizar_status`, `arquivar_candidato`
- DELETE: (soft delete via `arquivar_candidato`)

**entrevistas.actions.json** (10 actions):
- CREATE: `agendar_entrevista`, `criar_analise_ia`
- READ: `listar_entrevistas`, `obter_entrevista`, `buscar_entrevistas_periodo`
- UPDATE: `registrar_realizacao`, `atualizar_resultado`, `adicionar_notas`
- WORKFLOW: `fluxo_completo_entrevista`

**interacoes_whatsapp.actions.json** (8 actions):
- CREATE: `enviar_mensagem`, `enviar_lote_mensagens`
- READ: `listar_interacoes_candidato`, `obter_ultima_interacao`, `buscar_nao_respondidas`
- UPDATE: `marcar_como_lida`, `registrar_resposta`

### Operação (25 actions)

**funcionarios.actions.json** (10 actions):
- CREATE: `contratar_funcionario`, `registrar_servico`
- READ: `listar_funcionarios`, `buscar_funcionarios_ativos`, `obter_funcionario`, `calcular_metricas`
- UPDATE: `atualizar_metricas`, `finalizar_servico`, `desligar_funcionario`

**assistidos.actions.json** (8 actions):
- CREATE: `cadastrar_assistido`
- READ: `listar_assistidos`, `buscar_assistidos_regiao`, `obter_assistido`, `listar_assistidos_ativos`
- UPDATE: `atualizar_condicoes`, `desativar_assistido`

**matching.actions.json** (7 actions):
- CREATE: `solicitar_matching`, `executar_analise_matching`
- READ: `obter_resultado_matching`, `listar_matchings`, `buscar_matchings_assistido`
- UPDATE: `acionar_candidato`, `registrar_resposta_candidato`

### Relatórios (12 actions)

**relatorios.actions.json**:
- CREATE: `criar_relatorio`, `humanizar_relatorio`
- READ: `listar_relatorios`, `buscar_relatorio`, `buscar_relatorios_periodo`, `listar_pendentes_revisao`
- UPDATE: `validar_relatorio`, `aprovar_relatorio`, `reprovar_relatorio`, `enviar_relatorio`, `marcar_como_lido`
- WORKFLOW: `fluxo_completo_relatorio`

### Expectativas (24 actions)

**expectativas.actions.json** (8 actions):
- CREATE: `criar_expectativa`
- READ: `listar_expectativas`, `obter_expectativa`, `listar_expectativas_ativas`
- UPDATE: `atualizar_expectativa`, `ativar_expectativa`, `desativar_expectativa`

**registros.actions.json** (9 actions):
- CREATE: `registrar_cumprimento`, `registrar_falha`, `adicionar_lembrete`
- READ: `listar_registros`, `buscar_registros_funcionario`, `buscar_registros_periodo`
- UPDATE: `atualizar_registro`, `adicionar_excecao`

**comportamento.actions.json** (7 actions):
- CREATE: `calcular_comportamento`
- READ: `listar_comportamentos`, `obter_comportamento`, `listar_em_risco`
- UPDATE: `atualizar_nivel`, `recalcular_comportamento`

### Analytics (22 actions)

**metricas.actions.json** (9 actions):
- CREATE: `gerar_metricas_diarias`, `consolidar_metricas_mensais`
- READ: `buscar_metricas`, `buscar_metricas_periodo`, `obter_metricas_hoje`, `calcular_agregacao`
- WORKFLOW: `atualizar_dashboard_tempo_real`

**insights.actions.json** (7 actions):
- CREATE: `gerar_insight_proativo`, `detectar_anomalia`
- READ: `listar_insights`, `buscar_insights_nao_visualizados`, `obter_insight`
- UPDATE: `marcar_como_visualizado`

**conversas_chat.actions.json** (6 actions):
- CREATE: `iniciar_conversa`, `adicionar_mensagem`
- READ: `listar_conversas`, `obter_conversa`, `buscar_conversas_usuario`

### Plataforma (31 actions)

**notificacoes.actions.json** (8 actions):
- CREATE: `criar_notificacao`, `enviar_notificacao_lote`
- READ: `listar_notificacoes`, `buscar_notificacoes_usuario`, `contar_nao_lidas`
- UPDATE: `marcar_como_lida`, `marcar_todas_como_lidas`

**fila_aprovacoes.actions.json** (10 actions):
- CREATE: `adicionar_fila`, `criar_aprovacao_relatorio`, `criar_aprovacao_candidato`
- READ: `listar_fila`, `obter_item_fila`, `listar_pendentes`, `listar_por_severidade`
- UPDATE: `aprovar_item`, `rejeitar_item`, `executar_fallback`

**audit_logs.actions.json** (5 actions - read-only):
- CREATE: `registrar_auditoria` (automático)
- READ: `consultar_logs`, `buscar_logs_usuario`, `buscar_logs_periodo`, `buscar_logs_acao`

**usuarios.actions.json** (8 actions):
- CREATE: `criar_usuario`
- READ: `listar_usuarios`, `buscar_usuario`, `obter_usuario`, `listar_por_role`
- UPDATE: `atualizar_usuario`, `atualizar_preferencias`, `registrar_ultimo_acesso`

## Exemplos de Uso

### Exemplo 1: Fluxo Completo de Recrutamento

```javascript
// 1. Candidato se cadastra via WhatsApp/Instagram
const candidato = await executor.execute('cadastrar_candidato', {
  nome: "Maria Santos",
  telefone: "+5532999991234",
  email: "maria.santos@email.com",
  canal_origem: "Instagram",
  experiencia: { anos_total: 8, areas: ["Alzheimer"] }
});
// → { candidato_id: "cand001", score_confianca: 94 }

// 2. IA analisa e convoca automaticamente (score > 80%)
if (candidato.data.score_confianca > 80) {
  await executor.execute('convocar_candidato', {
    candidato_id: candidato.data.candidato_id
  });
}

// 3. Agenda entrevista e envia confirmação
await executor.execute('fluxo_completo_entrevista', {
  candidato_id: candidato.data.candidato_id,
  data_agendada: "2025-10-20T10:00:00Z",
  tipo: "remota"
});
// → Executa 4 actions automaticamente

// 4. Após entrevista, registra análise IA
await executor.execute('registrar_realizacao', {
  entrevista_id: "ent001",
  resultado: "aprovado",
  analise_ia: { /* análise completa */ }
});

// 5. Contrata funcionário
await executor.execute('contratar_funcionario', {
  candidato_id: "cand001",
  data_admissao: "2025-10-25",
  tipo_contrato: "CLT"
});
```

### Exemplo 2: Sistema de Expectativas

```javascript
// Job noturno recalcula comportamento de todos os guardiões
const funcionarios = await executor.execute('listar_funcionarios_ativos');

for (const func of funcionarios.data) {
  await executor.execute('recalcular_comportamento', {
    funcionario_id: func._id
  });
}

// Envia lembretes preventivos para quem está em risco
const emRisco = await executor.execute('listar_em_risco', {
  nivel: "vermelho"
});

for (const comp of emRisco.data) {
  await executor.execute('enviar_mensagem', {
    tipo: "lembrete_preventivo",
    telefone: comp.funcionario_telefone,
    mensagem: "⚠️ Atenção! Você está em risco de perder o prêmio..."
  });
}
```

### Exemplo 3: Dashboard em Tempo Real

```javascript
// Atualiza métricas do dashboard a cada 15 minutos
setInterval(async () => {
  await executor.execute('atualizar_dashboard_tempo_real');
}, 15 * 60 * 1000);

// IA detecta anomalia e gera insight proativo
await executor.execute('detectar_anomalia', {
  metrica: "taxa_no_show",
  janela_dias: 7
});
// → Se detectar anomalia, cria insight e notifica admin
```

### Exemplo 4: Chat Analítico com IA

```javascript
// Usuário pergunta no chat
const conversa = await executor.execute('iniciar_conversa', {
  usuario: "raquel@ciacuidadores.com.br"
});

await executor.execute('adicionar_mensagem', {
  sessao_id: conversa.data.sessao_id,
  papel: "usuario",
  conteudo: "Quantos candidatos se inscreveram esta semana?"
});

// IA busca dados
const metricas = await executor.execute('buscar_metricas_periodo', {
  data_inicio: "2025-10-07",
  data_fim: "2025-10-13"
});

// IA responde
await executor.execute('adicionar_mensagem', {
  sessao_id: conversa.data.sessao_id,
  papel: "assistente",
  conteudo: `Foram ${metricas.data.total_curriculos} candidatos...`,
  ferramentas_usadas: ["buscar_metricas_periodo"]
});
```

## Implementação

### Executor de Actions

Para executar actions, você precisa implementar um executor que:

1. **Carrega** a definição da action do JSON
2. **Valida** os parâmetros contra o schema
3. **Verifica** permissões do usuário
4. **Executa** a operação no MongoDB
5. **Registra** auditoria (se `audit: true`)
6. **Retorna** resultado padronizado

Exemplo conceitual (Python):

```python
class ActionExecutor:
    def __init__(self, mongo_uri, database):
        self.client = MongoClient(mongo_uri)
        self.db = self.client[database]
        self.actions = self.load_all_actions()

    def execute(self, action_name, params, user=None):
        # 1. Carregar action
        action = self.actions.get(action_name)
        if not action:
            raise ValueError(f"Action {action_name} not found")

        # 2. Validar parâmetros
        self.validate_params(params, action['parameters']['schema'])

        # 3. Verificar permissões
        if user and not self.has_permission(user, action['permissions']):
            raise PermissionError("User not authorized")

        # 4. Executar operação
        result = self.execute_operation(action, params)

        # 5. Auditar (se necessário)
        if action.get('audit'):
            self.audit(action_name, params, result, user)

        return result
```

### Integração com IA (LLM Function Calling)

As actions podem ser usadas diretamente com LLMs que suportam function calling:

```python
import openai

# Carregar actions como functions do OpenAI
functions = []
for action in actions:
    functions.append({
        "name": action['name'],
        "description": action['description'],
        "parameters": action['parameters']['schema']
    })

# Chamar LLM com functions disponíveis
response = openai.ChatCompletion.create(
    model="gpt-4",
    messages=[
        {"role": "user", "content": "Quantos candidatos se inscreveram esta semana?"}
    ],
    functions=functions,
    function_call="auto"
)

# LLM decide chamar a function
if response.choices[0].message.get("function_call"):
    function_name = response.choices[0].message["function_call"]["name"]
    function_args = json.loads(response.choices[0].message["function_call"]["arguments"])

    # Executar action
    result = executor.execute(function_name, function_args)
```

## Manutenção

### Adicionar Nova Action

1. Editar arquivo `*.actions.json` apropriado
2. Adicionar definição completa da action
3. Atualizar `index.json` com referência
4. Testar validação de parâmetros
5. Documentar exemplo de uso

### Modificar Action Existente

1. **Nunca remova** campos de `parameters.required` (breaking change)
2. Pode adicionar campos opcionais
3. Pode melhorar descrições
4. Incremente versão se necessário
5. Documente mudanças

## Referências

- **Modelo de Dados**: `../model/schema.json`
- **Arquitetura**: `../model/ARCHITECTURE.md`
- **API PrimeCare**: `/effort/on/primecare-api/`

---

**Última atualização**: 2025-10-15
**Versão**: 1.0.0
**Total de Actions**: ~150 ações em 17 collections
**Mantido por**: CODR Studio para Cia Cuidadores
