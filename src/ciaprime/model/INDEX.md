# 📦 CiaPrime Model - Índice Completo

Modelo de dados MongoDB completo para demonstração das **8 soluções de automação** da Cia Cuidadores.

---

## 📂 Estrutura do Diretório

```
src/ciaprime/model/
│
├── schema.json                    # Schema completo MongoDB com dados mock
├── README.md                      # Guia principal de uso
├── ARCHITECTURE.md                # Diagramas e padrões de design
├── INDEX.md                       # Este arquivo (índice geral)
│
├── scripts/                       # Scripts auxiliares
│   ├── package.json              # Dependências dos scripts
│   ├── import-schema.js          # Cria collections e índices
│   └── seed-mock-data.js         # Popula com dados de exemplo
│
└── examples/                      # Exemplos de código
    ├── node-example.js           # Exemplos em Node.js
    └── python-example.py         # Exemplos em Python
```

---

## 🚀 Quick Start

### 1. Setup do Banco de Dados

```bash
# Navegar para o diretório de scripts
cd src/ciaprime/model/scripts

# Instalar dependências
npm install

# Criar collections e índices
npm run import

# Popular com dados mock
npm run seed
```

### 2. Explorar os Dados

**MongoDB Compass (GUI):**
```
URI: mongodb://localhost:27017
Database: ciaprime_demo
```

**MongoDB Shell:**
```bash
mongosh ciaprime_demo
db.candidatos.find().pretty()
```

### 3. Usar nos Exemplos

**Node.js:**
```bash
cd examples
node node-example.js
```

**Python:**
```bash
cd examples
pip install pymongo
python python-example.py
```

---

## 📊 Collections por Solução

### Solução 1 & 2: Recrutamento + Memória de Entrevista

| Collection | Docs Mock | Descrição |
|------------|-----------|-----------|
| `candidatos` | 1 | Currículos com score IA |
| `entrevistas` | 1 | Entrevistas com análise IA |
| `interacoes_whatsapp` | 3 | Histórico de mensagens |

**Arquivos relevantes:**
- `schema.json` → sections: `candidatos`, `entrevistas`, `interacoes_whatsapp`
- `ARCHITECTURE.md` → diagrama "Fluxo de Recrutamento"

---

### Solução 3 & 4: Dashboard + Chat Analítico

| Collection | Docs Mock | Descrição |
|------------|-----------|-----------|
| `metricas_dashboard` | 1 | Métricas agregadas diárias |
| `insights_ia` | 2 | Insights proativos |
| `conversas_chat` | 1 | Histórico de perguntas |

**Arquivos relevantes:**
- `examples/node-example.js` → seção 5, 6
- `examples/python-example.py` → seção 5, 6

---

### Solução 5: Humanização de Relatórios

| Collection | Docs Mock | Descrição |
|------------|-----------|-----------|
| `relatorios` | 2 | Relatórios original + humanizado |

**Arquivos relevantes:**
- `schema.json` → section: `relatorios`
- `examples/node-example.js` → seção 3

---

### Solução 6: Assistente de Expectativas

| Collection | Docs Mock | Descrição |
|------------|-----------|-----------|
| `expectativas` | 2 | Definições de ações esperadas |
| `registros_expectativas` | 3 | Histórico de cumprimento |
| `comportamento_guardiao` | 3 | Score por guardião/expectativa |

**Arquivos relevantes:**
- `ARCHITECTURE.md` → diagrama "Sistema de Expectativas"
- `examples/node-example.js` → seção 4

---

### Solução 7: Matching Inteligente

| Collection | Docs Mock | Descrição |
|------------|-----------|-----------|
| `assistidos` | 1 | Perfis de assistidos |
| `analises_matching` | 1 | Solicitações com resultados |

**Arquivos relevantes:**
- `ARCHITECTURE.md` → diagrama "Matching Inteligente"
- `examples/node-example.js` → seção 2

---

### Solução 8: Plataforma de Gestão

| Collection | Docs Mock | Descrição |
|------------|-----------|-----------|
| `notificacoes` | 3 | Alertas multi-canal |
| `fila_aprovacoes` | 3 | Itens aguardando validação |
| `audit_logs` | 2 | Log de auditoria |
| `usuarios` | 2 | Usuários da plataforma |

**Arquivos relevantes:**
- `ARCHITECTURE.md` → diagrama "Plataforma de Gestão"
- `examples/node-example.js` → seção 7

---

### Operacional Geral

| Collection | Docs Mock | Descrição |
|------------|-----------|-----------|
| `funcionarios` | 1 | Guardiões/cuidadores |

---

## 📖 Guias de Leitura Recomendados

### Para Desenvolvedores Backend

**Ordem de leitura:**
1. `README.md` → Visão geral e volumes
2. `schema.json` → Estrutura detalhada dos documentos
3. `ARCHITECTURE.md` → Padrões de design e queries
4. `examples/node-example.js` → Código prático

**Foco:**
- Índices necessários
- Estratégias de query
- Padrões de referência vs embedded

---

### Para Desenvolvedores Frontend

**Ordem de leitura:**
1. `README.md` → Contexto geral
2. `examples/node-example.js` → Como consumir os dados
3. `schema.json` → Campos disponíveis para UI

**Foco:**
- Formato dos dados retornados
- Campos de status para UI states
- Relacionamentos entre entidades

---

### Para Data Scientists / Analistas

**Ordem de leitura:**
1. `README.md` → Volumes e métricas
2. `schema.json` → section `metricas_dashboard`
3. `examples/python-example.py` → Queries analíticas
4. `ARCHITECTURE.md` → section "Aggregation para Dashboards"

**Foco:**
- Métricas disponíveis
- Agregações temporais
- Joins necessários

---

### Para DevOps / Infra

**Ordem de leitura:**
1. `ARCHITECTURE.md` → Toda a seção "Escalabilidade"
2. `scripts/import-schema.js` → Como provisionar
3. `README.md` → section "Volumes Estimados"

**Foco:**
- Sharding strategy
- Backup e recovery
- Monitoramento

---

## 🔍 Como Encontrar o Que Você Precisa

### Por Solução

```bash
# Buscar todas as referências a uma solução específica
grep -r "Recrutamento Automatizado" .
grep -r "matching" schema.json
```

### Por Collection

```bash
# Ver definição completa de uma collection
jq '.collections.candidatos' schema.json

# Ver apenas os índices
jq '.collections.candidatos.indexes' schema.json
```

### Por Campo

```bash
# Buscar onde um campo é usado
grep -r "score_confianca" .
grep -r "pct_falha" .
```

---

## 🛠️ Utilitários e Scripts

### Importar Schema

**O que faz:**
- Cria todas as 17 collections
- Define índices necessários
- Prepara o banco para uso

**Como usar:**
```bash
cd scripts
node import-schema.js [mongodb_uri] [database_name]

# Exemplos:
node import-schema.js
node import-schema.js mongodb://localhost:27017 ciaprime_demo
```

---

### Popular com Dados Mock

**O que faz:**
- Insere documentos de exemplo do schema
- Pula documentos que já existem
- Opção de limpar antes (--clean)

**Como usar:**
```bash
cd scripts
node seed-mock-data.js [mongodb_uri] [database_name] [--clean]

# Exemplos:
node seed-mock-data.js
node seed-mock-data.js --clean  # Remove tudo antes
```

---

### Exemplos Node.js

**O que demonstra:**
- Queries comuns para cada solução
- Aggregations para métricas
- Inserção e atualização
- Joins via lookup

**Como usar:**
```bash
cd examples
npm install mongodb
node node-example.js
```

---

### Exemplos Python

**O que demonstra:**
- Mesmo que Node.js, mas em Python
- Bom para data science workflows
- Integração com pandas (comentado)

**Como usar:**
```bash
cd examples
pip install pymongo
python python-example.py
```

---

## 📊 Estatísticas do Modelo

### Resumo

| Métrica | Valor |
|---------|-------|
| Total de Collections | 17 |
| Soluções Cobertas | 8 |
| Documentos Mock | ~30 |
| Índices Definidos | ~25 |
| Tamanho Schema JSON | ~47 KB |

### Collections por Categoria

| Categoria | Collections | Mock Docs |
|-----------|-------------|-----------|
| Recrutamento | 3 | 5 |
| Analytics | 3 | 4 |
| Relatórios | 1 | 2 |
| Expectativas | 3 | 8 |
| Matching | 2 | 2 |
| Plataforma | 4 | 10 |
| Operacional | 1 | 1 |

---

## 🚨 Troubleshooting

### Erro: "MongoServerError: E11000 duplicate key error"

**Causa:** Tentando inserir documento com _id que já existe.

**Solução:**
```bash
# Opção 1: Limpar banco antes
node seed-mock-data.js --clean

# Opção 2: Usar outro database
node import-schema.js mongodb://localhost:27017 ciaprime_test
```

---

### Erro: "Cannot connect to MongoDB"

**Causa:** MongoDB não está rodando.

**Solução:**
```bash
# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongodb

# Docker
docker run -d -p 27017:27017 mongo:7
```

---

### Query muito lenta

**Causa:** Falta de índice apropriado.

**Solução:**
```javascript
// Verificar índices existentes
db.collection.getIndexes()

// Adicionar índice se necessário
db.collection.createIndex({ campo: 1 })

// Ver explain do query
db.collection.find({...}).explain("executionStats")
```

---

## 🔗 Links Úteis

### Documentação Externa

- [MongoDB Manual](https://docs.mongodb.com/manual/)
- [Mongoose ODM](https://mongoosejs.com/) (opcional para Node.js)
- [PyMongo Docs](https://pymongo.readthedocs.io/)

### Ferramentas

- [MongoDB Compass](https://www.mongodb.com/products/compass) - GUI oficial
- [Studio 3T](https://studio3t.com/) - IDE profissional
- [NoSQLBooster](https://nosqlbooster.com/) - IDE com autocomplete

### Tutoriais Relevantes

- [Aggregation Pipeline](https://docs.mongodb.com/manual/core/aggregation-pipeline/)
- [Schema Design](https://docs.mongodb.com/manual/core/data-modeling-introduction/)
- [Sharding](https://docs.mongodb.com/manual/sharding/)

---

## 🤝 Contribuindo

### Adicionar Nova Solução

1. Adicionar collections necessárias em `schema.json`
2. Definir índices apropriados
3. Adicionar sample_documents (pelo menos 1)
4. Atualizar `ARCHITECTURE.md` com diagrama
5. Adicionar exemplos em `examples/`
6. Atualizar este `INDEX.md`

### Adicionar Novos Campos

1. Adicionar campo em `schema.json` → `sample_documents`
2. Se campo for frequentemente buscado, adicionar índice
3. Documentar uso em comentários
4. Adicionar exemplo de query

---

## 📝 Changelog

### v1.0.0 (2025-10-14)

**Criado:**
- Schema completo com 17 collections
- Dados mock para todas as soluções
- Scripts de import e seed
- Exemplos Node.js e Python
- Documentação completa

**Collections:**
- candidatos, entrevistas, interacoes_whatsapp
- funcionarios, assistidos, relatorios
- expectativas, registros_expectativas, comportamento_guardiao
- analises_matching, metricas_dashboard, insights_ia, conversas_chat
- notificacoes, fila_aprovacoes, audit_logs, usuarios

---

## 📧 Suporte

**Dúvidas sobre o modelo:**
- Consultar `README.md` primeiro
- Ver exemplos práticos em `examples/`
- Verificar `ARCHITECTURE.md` para conceitos avançados

**Bugs ou melhorias:**
- Reportar no repositório do projeto

---

**Última atualização**: 2025-10-14
**Versão do Modelo**: 1.0.0
**Mantido por**: CODR Studio para Cia Cuidadores
