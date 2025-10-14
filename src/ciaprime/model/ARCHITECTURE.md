# Arquitetura do Modelo de Dados - CiaPrime

## Diagrama de Relacionamentos

```
┌────────────────────────────────────────────────────────────────────────────┐
│                         FLUXO DE RECRUTAMENTO                               │
└────────────────────────────────────────────────────────────────────────────┘

    ┌─────────────┐
    │ candidatos  │ ◄────┐
    │             │      │
    │ - score     │      │ candidato_id
    │ - status    │      │
    │ - convocado │      │
    └──────┬──────┘      │
           │             │
           │ candidato_id│
           ▼             │
    ┌─────────────┐      │
    │ entrevistas │      │
    │             │      │
    │ - gravacao  │      │
    │ - analise_ia│      │
    └──────┬──────┘      │
           │             │
           │ candidato_id│
           ▼             │
    ┌─────────────┐      │
    │funcionarios │──────┘
    │             │
    │ - status    │
    │ - matricula │
    └──────┬──────┘
           │
           │ funcionario_id
           ▼
    ┌─────────────┐
    │ relatorios  │
    │             │
    │ - original  │
    │ - humanizado│
    └─────────────┘


┌────────────────────────────────────────────────────────────────────────────┐
│                    SISTEMA DE EXPECTATIVAS (PONTO)                          │
└────────────────────────────────────────────────────────────────────────────┘

    ┌──────────────┐
    │ expectativas │
    │              │
    │ - tipo       │
    │ - tolerancia │
    └───────┬──────┘
            │
            │ expectativa_id
            ▼
    ┌────────────────────────┐
    │ registros_expectativas │
    │                        │
    │ - cumprido             │
    │ - lembretes_enviados   │
    └───────┬────────────────┘
            │
            │ funcionario_id + expectativa_id
            ▼
    ┌───────────────────────┐
    │ comportamento_guardiao│
    │                       │
    │ - pct_falha           │
    │ - nivel (V/A/Ve)      │
    └───────────────────────┘


┌────────────────────────────────────────────────────────────────────────────┐
│                       MATCHING INTELIGENTE                                  │
└────────────────────────────────────────────────────────────────────────────┘

    ┌────────────┐
    │ assistidos │
    │            │
    │ - condicoes│
    │ - endereco │
    └──────┬─────┘
           │
           │ assistido_id
           ▼
    ┌──────────────────┐              ┌─────────────┐
    │ analises_matching│◄─────────────│ candidatos  │
    │                  │ candidato_id │             │
    │ - scores         │              │ - habilidades│
    │ - justificativas │              │ - experiencia│
    └──────────────────┘              └─────────────┘


┌────────────────────────────────────────────────────────────────────────────┐
│                     PLATAFORMA DE GESTÃO                                    │
└────────────────────────────────────────────────────────────────────────────┘

    ┌──────────────┐
    │ usuarios     │
    │              │
    │ - role       │
    │ - prefs      │
    └──────┬───────┘
           │
           │ destinatario
           ▼
    ┌──────────────┐
    │ notificacoes │
    │              │
    │ - severidade │
    │ - lida       │
    └──────────────┘

    ┌──────────────────┐
    │ fila_aprovacoes  │
    │                  │
    │ - tipo           │
    │ - prazo_timeout  │
    └──────────────────┘

    ┌──────────────┐
    │ audit_logs   │
    │              │
    │ - usuario    │
    │ - acao       │
    └──────────────┘


┌────────────────────────────────────────────────────────────────────────────┐
│                     ANALYTICS E INSIGHTS                                    │
└────────────────────────────────────────────────────────────────────────────┘

    ┌──────────────────┐
    │ metricas_dashboard│
    │                  │
    │ - recrutamento   │
    │ - relatorios     │
    │ - ponto          │
    └──────────────────┘

    ┌──────────────┐
    │ insights_ia  │
    │              │
    │ - analise    │
    │ - recomend.  │
    └──────────────┘

    ┌──────────────┐
    │ conversas_chat│
    │              │
    │ - mensagens  │
    │ - ferramentas│
    └──────────────┘
```

## Padrões de Design

### 1. Referências por ID

Usamos referências explícitas (não DBRefs) para máxima flexibilidade:

```javascript
// Documento em funcionarios
{
  "_id": "func001",
  "candidato_id": "cand001",  // Referência
  "entrevista_id": "ent001"    // Referência
}

// Para buscar dados completos:
const funcionario = await db.funcionarios.findOne({_id: "func001"});
const candidato = await db.candidatos.findOne({_id: funcionario.candidato_id});
```

**Vantagem**: Flexibilidade total, sem lock-in ao MongoDB.

---

### 2. Embedded vs Referenced

**Embedded (dentro do documento):**
- Usado para dados que sempre são acessados juntos
- Exemplo: `endereco` dentro de `candidatos`
- Exemplo: `analise_ia` dentro de `entrevistas`

```javascript
{
  "nome": "Maria Santos",
  "endereco": {  // Embedded
    "rua": "Rua das Flores",
    "bairro": "Centro"
  }
}
```

**Referenced (separado):**
- Usado quando dados podem existir independentemente
- Exemplo: `funcionario_id` em `relatorios`
- Exemplo: `candidato_id` em `entrevistas`

---

### 3. Computed Fields

Alguns campos são calculados e armazenados para performance:

```javascript
// comportamento_guardiao - calculado diariamente
{
  "funcionario_id": "func001",
  "expectativa_id": "exp001",
  "pct_falha": 43,  // Calculado: (falhas / oportunidades) × 100
  "nivel": "amarelo" // Derivado de pct_falha
}
```

**Atualização**: Job noturno recalcula baseado em `registros_expectativas`.

---

### 4. Audit Trail

Todos os documentos principais têm:

```javascript
{
  "created_at": "2025-10-13T10:30:00Z",
  "updated_at": "2025-10-13T14:22:00Z"
}
```

Ações críticas vão para `audit_logs`:

```javascript
{
  "usuario": "raquel@ciacuidadores.com.br",
  "tipo_acao": "aprovacao_relatorio",
  "recurso_id": "rel002",
  "timestamp": "2025-10-13T18:20:00Z"
}
```

---

### 5. Soft Deletes

Não deletamos documentos críticos, apenas marcamos:

```javascript
// candidatos
{
  "status": "arquivado",  // Em vez de deletar
  "arquivado_em": "2025-10-13T10:00:00Z",
  "motivo_arquivamento": "Não compareceu 3x"
}
```

---

### 6. Versionamento de Dados

Relatórios mantêm histórico de tentativas:

```javascript
{
  "relatorio_original": "texto original do guardião",
  "versoes_ia": [
    {
      "tentativa": 1,
      "conteudo": "primeira versão humanizada",
      "aprovado": false,
      "feedback": "Omitiu medicação"
    },
    {
      "tentativa": 2,
      "conteudo": "segunda versão humanizada",
      "aprovado": true
    }
  ]
}
```

---

## Estratégias de Query

### 1. Queries Frequentes com Index

```javascript
// Buscar candidatos para convocar (INDEX: status + convocado)
db.candidatos.find({
  status: "aprovado",
  convocado: false
})

// Guardiões em risco (INDEX: nivel + pct_falha)
db.comportamento_guardiao.find({
  nivel: "vermelho",
  pct_falha: { $gte: 50 }
})
```

### 2. Aggregation para Dashboards

```javascript
// Métricas da semana
db.metricas_dashboard.aggregate([
  { $match: { data: { $gte: dataInicio }, periodo: "dia" } },
  {
    $group: {
      _id: null,
      curriculos_total: { $sum: "$recrutamento.curriculos_cadastrados" },
      taxa_no_show_media: { $avg: "$recrutamento.taxa_no_show" }
    }
  }
])
```

### 3. Lookup para Joins

```javascript
// Relatórios com dados do funcionário
db.relatorios.aggregate([
  {
    $lookup: {
      from: "funcionarios",
      localField: "funcionario_id",
      foreignField: "_id",
      as: "funcionario"
    }
  }
])
```

---

## Escalabilidade

### Sharding Strategy

Para quando ultrapassar 100GB ou 1M documentos/collection:

**Shard Keys:**
- `candidatos`: `created_at` (temporal, balanceado)
- `relatorios`: `data_plantao` (temporal, queries sempre filtradas por data)
- `registros_expectativas`: `funcionario_id` (distribuído por guardião)

### Retenção de Dados

**Hot Data (acesso frequente):**
- Últimos 90 dias: MongoDB principal
- Queries rápidas, índices completos

**Warm Data (acesso ocasional):**
- 90 dias - 2 anos: MongoDB secundário ou compactado
- Queries mais lentas, índices parciais

**Cold Data (arquivo):**
- Mais de 2 anos: S3/GCS + Parquet
- Acesso via analytics engine (BigQuery, Athena)

---

## Segurança

### Níveis de Acesso

```javascript
// Roles MongoDB
{
  "admin": ["read", "write", "delete"],
  "supervisora": ["read", "write"],
  "guardiao": ["read_own", "write_own"]
}
```

### Dados Sensíveis

**Criptografados em repouso:**
- Telefones
- Emails
- Endereços completos
- Transcrições de entrevistas

**Nunca armazenados:**
- Senhas (apenas hashes)
- Tokens de API

---

## Backup e Recovery

### Estratégia 3-2-1

**3 cópias:**
- Produção (primary)
- Replica 1 (same region)
- Replica 2 (different region)

**2 mídias:**
- MongoDB Atlas (cloud)
- S3 (snapshots)

**1 off-site:**
- GCS (Google Cloud Storage, região diferente)

### Recovery Time Objective (RTO)

- **RTO**: 1 hora
- **RPO**: 15 minutos (replica lag máximo)

---

## Monitoramento

### Métricas Críticas

```yaml
queries_lentas:
  threshold: "> 100ms"
  action: "Alertar time dev"

disk_usage:
  threshold: "> 80%"
  action: "Escalar storage"

connections:
  threshold: "> 80% do pool"
  action: "Investigar leak"

replica_lag:
  threshold: "> 30 segundos"
  action: "Alertar infra"
```

---

**Última atualização**: 2025-10-14
**Versão**: 1.0.0
