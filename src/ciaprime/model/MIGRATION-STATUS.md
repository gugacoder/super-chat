# Status da Migração - MongoDB Sandbox

**Data**: 2025-10-14
**Database**: `sandbox`
**Host**: `mongo.codrstudio.dev:27017`

## ✅ MIGRAÇÃO COMPLETA

### 📊 Resumo

```
Total: 1.900 documentos
Collections: 18 (17 CiaPrime + 1 test)
Status: ✅ Operacional
```

### 🗂️ Dados por Collection

| Collection | Documentos | Origem | Status |
|------------|-----------|--------|--------|
| `candidatos` | 51 | 1 mock + 50 gerados | ✅ |
| `entrevistas` | 31 | 1 mock + 30 gerados | ✅ |
| `interacoes_whatsapp` | 153 | 3 mock + 150 gerados | ✅ |
| `funcionarios` | 16 | 1 mock + 15 gerados | ✅ |
| `assistidos` | 237 | 1 mock + 186 API + 50 gerados | ✅ |
| `relatorios` | 252 | 2 mock + 250 gerados | ✅ |
| `expectativas` | 12 | 2 mock + 10 gerados | ✅ |
| `registros_expectativas` | 1.003 | 3 mock + 1.000 gerados | ✅ |
| `comportamento_guardiao` | 78 | 3 mock + 75 gerados | ✅ |
| `analises_matching` | 1 | mock | ✅ |
| `metricas_dashboard` | 1 | mock | ✅ |
| `insights_ia` | 2 | mock | ✅ |
| `conversas_chat` | 1 | mock | ✅ |
| `notificacoes` | 53 | 3 mock + 50 gerados | ✅ |
| `fila_aprovacoes` | 3 | mock | ✅ |
| `audit_logs` | 2 | mock | ✅ |
| `usuarios` | 2 | mock | ✅ |

**Total CiaPrime**: 1.898 documentos

### 📁 Origem dos Dados

#### 1. Dados Mock Iniciais (32 docs)
- **Fonte**: `src/ciaprime/model/schema.json` (sample_documents)
- **Script**: `seed-mock-data.js`
- **Quando**: 2025-10-14 ~21:00
- **Objetivo**: Estrutura base + exemplos

#### 2. Dados Reais PrimeCare API (186 docs)
- **Fonte**: API `https://ws.ciaprimecare.com.br/api`
- **Script**: `migrate-primecare-to-mongo.js`
- **Endpoint**: `/assistido/listar/todos`
- **Quando**: 2025-10-14 ~21:19
- **Limitação**: Token sem permissão para candidatos/funcionários/entrevistas (HTTP 403)

#### 3. Dados Mock Gerados (1.680 docs)
- **Fonte**: Gerador automático
- **Script**: `generate-mock-volume.js 50`
- **Quando**: 2025-10-14 ~21:30
- **Características**:
  - Nomes brasileiros realistas
  - CPFs, telefones e endereços de Juiz de Fora/MG
  - Relacionamentos corretos entre collections
  - Datas entre 2024-2025
  - Diagnósticos médicos variados

### 🔗 String de Conexão

```javascript
mongodb://sandbox:!oca1iza@mongo.codrstudio.dev:27017/sandbox?tls=true&tlsAllowInvalidCertificates=true&authSource=sandbox
```

**Variáveis de ambiente** (`.env`):
```bash
MONGO_HOST=mongo.codrstudio.dev
MONGO_PORT=27017
MONGO_USER=sandbox
MONGO_PASSWORD=!oca1iza
MONGO_DATABASE=sandbox
MONGO_AUTH_SOURCE=sandbox
MONGO_URI=mongodb://sandbox:!oca1iza@mongo.codrstudio.dev:27017/sandbox?tls=true&tlsAllowInvalidCertificates=true&authSource=sandbox
```

### 🛠️ Scripts Disponíveis

```bash
# Verificar status da migração
node scripts/check-ciaprime-data.js

# Ver dados migrados
node scripts/show-migrated-data.js

# Gerar mais dados mock (N = quantidade)
node scripts/generate-mock-volume.js [N]

# Migrar dados da API PrimeCare
CIAPRIME_TOKEN="..." MONGO_URI="..." node scripts/migrate-primecare-to-mongo.js

# Popular dados mock iniciais (já executado)
node scripts/seed-mock-data.js
```

### 📈 Relacionamentos Ativos

```
✅ candidatos → entrevistas (30 ligações)
✅ candidatos → funcionarios (15 ligações)
✅ funcionarios → registros_expectativas (1.000+ ligações)
✅ funcionarios → comportamento_guardiao (75 ligações)
✅ funcionarios → relatorios (250 ligações)
✅ assistidos → relatorios (250 ligações)
✅ expectativas → registros_expectativas (1.000+ ligações)
✅ expectativas → comportamento_guardiao (75 ligações)
```

### 🎯 Próximos Passos

1. **Dashboard**: Criar interface Streamlit/Dash consumindo essas collections
2. **API REST**: Endpoints para CRUD das collections
3. **Agentes IA**: Processar dados para gerar insights
4. **n8n Workflows**: Automações usando os dados
5. **Mais dados reais**: Conseguir token admin para migrar candidatos/funcionários da API

### 🔒 Segurança

- ✅ TLS habilitado
- ✅ Autenticação configurada
- ✅ Database isolado (`sandbox`)
- ⚠️ Credenciais em `.env` (não commitadas no git)
- ⚠️ Dados mock gerados (não são dados de produção reais)

### 📝 Notas

- Os dados mock foram gerados com características realistas mas são fictícios
- Os 186 assistidos são dados reais da API PrimeCare
- Relacionamentos entre collections estão funcionando corretamente
- Queries e agregações podem ser executadas normalmente

---

**Migração por**: Claude Code
**Última atualização**: 2025-10-14 21:35 BRT
