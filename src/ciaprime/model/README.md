# Modelo de Dados MongoDB - CiaPrime Demo

Este diretório contém o schema MongoDB completo para suportar as **8 soluções de automação** da Cia Cuidadores em modo demonstração.

## 📋 Visão Geral

O modelo foi projetado para ser:
- **Modular**: Cada solução tem suas collections dedicadas
- **Integrado**: Referências cruzadas entre collections via IDs
- **Escalável**: Fácil adicionar novos campos sem quebrar estrutura
- **Realista**: Dados mock baseados nas especificações reais

## 🗂️ Collections por Solução

### 1. Recrutamento Automatizado + Memória de Entrevista

| Collection | Descrição | Documentos |
|------------|-----------|-----------|
| `candidatos` | Currículos completos com score de confiança | ~4.487 (mock: 1) |
| `entrevistas` | Entrevistas com transcrição e análise IA | ~1.047 (mock: 1) |
| `interacoes_whatsapp` | Histórico de mensagens automáticas | ~15k (mock: 3) |

**Campos principais:**
- Score de confiança (0-100%)
- Análise de soft skills pela IA
- Histórico completo de comunicação
- Status de convocação e reagendamento

---

### 2. Dashboard Analítico + Chat Analítico com IA

| Collection | Descrição | Documentos |
|------------|-----------|-----------|
| `metricas_dashboard` | Métricas agregadas diárias/mensais | Histórico (mock: 1 dia) |
| `insights_ia` | Insights proativos gerados pela IA | Variável (mock: 2) |
| `conversas_chat` | Histórico de perguntas ao chat IA | Histórico (mock: 1) |

**Métricas rastreadas:**
- Funil de recrutamento (currículos → entrevistas → contratações)
- Taxa de no-show e conversão por canal
- Adesão ao ponto e distribuição por níveis (verde/amarelo/vermelho)
- Performance de relatórios humanizados

---

### 3. Humanização de Relatórios

| Collection | Descrição | Documentos |
|------------|-----------|-----------|
| `relatorios` | Relatórios originais + humanizados + validação | ~9.000/mês (mock: 2) |

**Fluxo capturado:**
- Relatório original do cuidador
- Versão humanizada (mensagem + PDF técnico)
- Validação IA (tentativas e feedback)
- Alertas detectados automaticamente
- Status de envio e leitura pela família

---

### 4. Assistente de Expectativas Inteligente

| Collection | Descrição | Documentos |
|------------|-----------|-----------|
| `expectativas` | Definições de ações esperadas | ~10 (mock: 2) |
| `registros_expectativas` | Histórico de cumprimento | ~100k/mês (mock: 3) |
| `comportamento_guardiao` | Score por guardião/expectativa | ~1.500 (mock: 3) |

**Conceito:**
- Cada expectativa tem gatilho e tolerância
- Sistema calcula % de falha por guardião
- Classificação em níveis (verde/amarelo/vermelho)
- Estratégias diferenciadas de comunicação

---

### 5. Matching Inteligente Candidato-Assistido

| Collection | Descrição | Documentos |
|------------|-----------|-----------|
| `assistidos` | Perfis de assistidos/pacientes | ~186 (mock: 1) |
| `analises_matching` | Solicitações de matching com resultados | Histórico (mock: 1) |

**Critérios de matching:**
- Experiência relevante (30%)
- Proximidade geográfica (20%)
- Disponibilidade horário (15%)
- Habilidades técnicas (15%)
- Histórico de sucesso (10%)
- Soft skills (10%)

---

### 6. Plataforma de Gestão para o CiaPrime

| Collection | Descrição | Documentos |
|------------|-----------|-----------|
| `notificacoes` | Alertas multi-canal (WhatsApp/in-app) | Histórico (mock: 3) |
| `fila_aprovacoes` | Itens aguardando validação humana | Variável (mock: 3) |
| `audit_logs` | Log completo de auditoria | Todas as ações (mock: 2) |
| `usuarios` | Usuários da plataforma | ~5 (mock: 2) |

---

### 7. Operação Geral

| Collection | Descrição | Documentos |
|------------|-----------|-----------|
| `funcionarios` | Guardiões/cuidadores contratados | ~720 (167 ativos) (mock: 1) |

---

## 🔗 Relacionamentos Principais

```
candidatos
    ├─> entrevistas (candidato_id)
    ├─> interacoes_whatsapp (candidato_id)
    └─> funcionarios (candidato_id)

funcionarios
    ├─> registros_expectativas (funcionario_id)
    ├─> comportamento_guardiao (funcionario_id)
    ├─> relatorios (funcionario_id)
    └─> analises_matching (candidato_id via funcionarios.candidato_id)

assistidos
    ├─> relatorios (assistido_id)
    └─> analises_matching (assistido_id)

expectativas
    ├─> registros_expectativas (expectativa_id)
    └─> comportamento_guardiao (expectativa_id)
```

## 📊 Volumes Estimados (Produção)

| Collection | Crescimento | Volume Anual |
|------------|-------------|--------------|
| `candidatos` | ~35/dia | ~12.775 |
| `entrevistas` | ~8/dia | ~2.920 |
| `interacoes_whatsapp` | ~500/dia | ~182.500 |
| `relatorios` | ~300/dia | ~109.500 |
| `registros_expectativas` | ~668/dia | ~243.820 |
| `analises_matching` | ~5-10/dia | ~1.825-3.650 |
| `notificacoes` | ~50/dia | ~18.250 |
| `audit_logs` | ~200/dia | ~73.000 |

## 🚀 Como Usar

### Importar para MongoDB Local

```bash
# 1. Instalar MongoDB (se ainda não tiver)
brew install mongodb-community  # macOS
# ou
sudo apt install mongodb  # Linux

# 2. Iniciar MongoDB
mongod --dbpath ~/data/db

# 3. Importar schema (criar collections vazias)
node scripts/import-schema.js

# 4. Popular com dados mock
node scripts/seed-mock-data.js
```

### Conectar no Código

```javascript
// Node.js exemplo
const { MongoClient } = require('mongodb');

const client = new MongoClient('mongodb://localhost:27017');
await client.connect();

const db = client.db('ciaprime_demo');
const candidatos = db.collection('candidatos');

// Buscar candidatos aprovados
const aprovados = await candidatos.find({
  status: 'aprovado',
  convocado: true
}).toArray();
```

### Queries Úteis

**Buscar candidatos por região:**
```javascript
db.candidatos.find({
  "endereco.bairro": "Centro",
  "disponibilidade.inicio_imediato": true
})
```

**Relatórios que precisam revisão:**
```javascript
db.relatorios.find({
  "status": "aguardando_revisao",
  "validacao.tentativa": { $gte: 2 }
})
```

**Guardiões em risco de perder prêmio:**
```javascript
db.comportamento_guardiao.find({
  "nivel": "vermelho",
  "pct_falha": { $gte: 50 }
})
```

**Taxa de no-show da semana:**
```javascript
db.metricas_dashboard.aggregate([
  {
    $match: {
      data: { $gte: new Date("2025-10-07"), $lte: new Date("2025-10-13") },
      periodo: "dia"
    }
  },
  {
    $group: {
      _id: null,
      taxa_media_no_show: { $avg: "$recrutamento.taxa_no_show" }
    }
  }
])
```

## 📝 Convenções de Nomenclatura

### IDs
- Formato simplificado para demo: `tipo + número` (ex: `cand001`, `ent001`)
- Produção usaria ObjectId do MongoDB ou UUIDs

### Campos de Data/Hora
- Formato ISO 8601: `"2025-10-13T10:30:00Z"`
- Sempre em UTC (timezone Z)
- Campos comuns: `created_at`, `updated_at`

### Status/Enums
- Snake_case em português: `"aguardando_revisao"`, `"aprovado"`
- Valores consistentes entre collections

### Campos de Porcentagem
- Armazenados como decimal (0.0 - 1.0)
- Exemplo: 94% = `0.94`
- Exceção: `score_confianca` usa 0-100 por convenção da solução

## 🎨 Dados Mock Incluídos

Os documentos de exemplo (`sample_documents`) representam:

1. **Maria Santos** - Candidata modelo (score 94%)
   - Aprovada, convocada, entrevistada e contratada
   - Exemplo completo do fluxo de sucesso
   - Guardião ativo com bom desempenho

2. **Dona Maria Silva** - Assistida com Alzheimer
   - Match bem-sucedido com Maria Santos
   - Relatórios diários enviados
   - Caso real de operação

3. **Cenários de Alerta**
   - Relatório com recusa de medicação
   - Guardião em risco de perder prêmio
   - Candidato com score abaixo do limiar

## 🔧 Scripts Auxiliares

### `import-schema.js`
Cria todas as collections com indexes apropriados.

### `seed-mock-data.js`
Popula o banco com os documentos de exemplo do schema.

### `generate-mock-volume.js`
Gera volume realista de dados para testes de performance.

## 📚 Próximos Passos

1. **Implementar APIs REST** para cada collection
2. **Criar Streamlit Dashboard** consumindo as métricas
3. **Desenvolver Agentes IA** para processar os dados
4. **Integração n8n** para workflows automáticos
5. **Testes de carga** com volume real (~200k docs)

## 🤝 Contribuindo

Para adicionar uma nova solução:

1. Definir collections necessárias em `schema.json`
2. Adicionar relacionamentos com collections existentes
3. Criar índices apropriados
4. Incluir pelo menos 1 documento mock representativo
5. Atualizar este README com a nova solução

## 📄 Licença

Modelo proprietário da Cia Cuidadores - Uso interno e demonstração.

---

**Última atualização**: 2025-10-14
**Versão do Schema**: 1.0.0
**Mantido por**: CODR Studio para Cia Cuidadores
