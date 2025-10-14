# Sistema CRUD Administrativo - CiaPrime

Sistema web completo para gerenciar todas as 17 collections do MongoDB durante apresentações e demonstrações.

## 🚀 Como Usar

### 1. Iniciar Backend API

```bash
cd src/dashboard
npm run api:dev
```

✅ API rodando em: **http://localhost:5000**

**Endpoints disponíveis:**
- `GET /api/health` - Health check
- `GET /api/schema` - Schema das collections
- `GET /api/collections/:collection` - Listar documentos (com paginação e busca)
- `GET /api/collections/:collection/:id` - Buscar por ID
- `POST /api/collections/:collection` - Criar novo documento
- `PUT /api/collections/:collection/:id` - Atualizar documento
- `DELETE /api/collections/:collection/:id` - Deletar documento

### 2. Iniciar Frontend

```bash
cd src/dashboard
npm run dev
```

✅ Frontend rodando em: **http://localhost:4001** (ou porta disponível)

### 3. Acessar Admin Panel

**URL:** http://localhost:4001/admin/candidatos

**Navegação:**
- Sidebar à esquerda com todas as 17 collections
- Clique em qualquer collection para gerenciar seus dados

## 📋 Collections Disponíveis (17)

1. **candidatos** - Currículos e candidatos
2. **entrevistas** - Entrevistas realizadas
3. **funcionarios** - Guardiões contratados
4. **assistidos** - Pacientes assistidos
5. **relatorios** - Relatórios diários
6. **interacoes_whatsapp** - Histórico WhatsApp
7. **expectativas** - Definições de expectativas
8. **registros_expectativas** - Cumprimento de expectativas
9. **comportamento_guardiao** - Score de comportamento
10. **analises_matching** - Análises de matching
11. **metricas_dashboard** - Métricas agregadas
12. **insights_ia** - Insights proativos
13. **conversas_chat** - Conversas com IA
14. **notificacoes** - Notificações do sistema
15. **fila_aprovacoes** - Fila de aprovações
16. **audit_logs** - Logs de auditoria
17. **usuarios** - Usuários da plataforma

## 🎯 Funcionalidades

### ✅ CRUD Completo
- **Criar**: Botão "Novo" → Formulário → Salvar
- **Ler**: Tabela com paginação (50 registros por página)
- **Atualizar**: Botão "Editar" → Formulário pré-preenchido → Salvar
- **Deletar**: Botão "Deletar" → Confirmação → Remover

### ✅ Recursos Adicionais
- **Busca**: Campo de busca em tempo real (por nome, email, telefone)
- **Paginação**: Navegação entre páginas com indicador de progresso
- **Validação**: Formulários validam campos obrigatórios
- **Feedback**: Toasts de sucesso/erro após cada operação
- **Confirmação**: Modal de confirmação antes de deletar
- **Responsivo**: Interface adaptável (desktop mínimo 1366x768)

## 🗄️ Banco de Dados

- **Host**: mongo.codrstudio.dev:27017
- **Database**: sandbox
- **Total**: 1.900 documentos
- **Autenticação**: Configurada via `.env` (MONGO_URI)

## 🧪 Testar via API (curl)

```bash
# Health check
curl http://localhost:5000/api/health

# Listar candidatos (primeiros 10)
curl "http://localhost:5000/api/collections/candidatos?limit=10"

# Buscar candidatos com "Maria"
curl "http://localhost:5000/api/collections/candidatos?search=Maria"

# Criar novo candidato
curl -X POST http://localhost:5000/api/collections/candidatos \
  -H "Content-Type: application/json" \
  -d '{"nome":"Teste","telefone":"(32)99999-9999","email":"teste@teste.com"}'

# Atualizar candidato
curl -X PUT http://localhost:5000/api/collections/candidatos/{id} \
  -H "Content-Type: application/json" \
  -d '{"nome":"Teste Atualizado"}'

# Deletar candidato
curl -X DELETE http://localhost:5000/api/collections/candidatos/{id}
```

## 📁 Estrutura do Código

```
src/dashboard/
├── api/                          # Backend API
│   ├── server.ts                 # Express server
│   ├── config/database.ts        # MongoDB connection
│   ├── routes/collections.ts     # Generic CRUD routes
│   └── middleware/               # CORS, error handling, validation
├── src/
│   ├── lib/
│   │   ├── api.ts               # API client
│   │   └── validators.ts        # Brazilian validators (CPF, phone)
│   ├── types/
│   │   └── collections.ts       # TypeScript interfaces
│   ├── components/admin/
│   │   ├── DataTable.tsx        # Generic table component
│   │   ├── DynamicForm.tsx      # Schema-driven form
│   │   ├── Modal.tsx            # Modal component
│   │   ├── Toast.tsx            # Notification system
│   │   ├── ConfirmDialog.tsx    # Confirmation dialog
│   │   └── Sidebar.tsx          # Navigation sidebar
│   └── pages/Admin/
│       ├── AdminLayout.tsx      # Layout with sidebar
│       └── CollectionPage.tsx   # Generic collection page
```

## 🎨 Stack Técnico

**Backend:**
- Express 5
- TypeScript
- MongoDB Driver 6
- tsx (ESM support)

**Frontend:**
- React 18
- TypeScript
- React Router 6
- TailwindCSS 3
- Lucide React (icons)
- Vite 5

## 🔒 Segurança

- ✅ CORS configurado para localhost
- ✅ Validação de ObjectId do MongoDB
- ✅ Error handling robusto
- ✅ Connection string segura (TLS)
- ⚠️ **Uso interno apenas** - sem autenticação (sistema para apresentações)

## 📊 Performance

- Paginação padrão: 50 registros
- Busca com índices no MongoDB
- Timeout de conexão: 15s
- Debounce na busca: automático

## 🐛 Troubleshooting

**Backend não inicia:**
```bash
# Verificar se MongoDB está acessível
curl http://localhost:5000/api/health
```

**Frontend não conecta ao backend:**
- Verificar se API está rodando em localhost:5000
- Verificar CORS em `api/middleware/cors.ts`

**Erro ao deletar:**
- ObjectId inválido (formato: 24 caracteres hex)
- Use o _id retornado pela API

## 📝 Próximos Passos

- [ ] Adicionar autenticação (opcional)
- [ ] Melhorar formulários dinâmicos (suporte a nested objects)
- [ ] Adicionar upload de arquivos
- [ ] Export/import CSV
- [ ] Filtros avançados

---

**Desenvolvido por**: Claude Code
**Data**: 2025-10-14
**PRP**: `PRPs/crud-admin-dashboard-ciaprime.md`
