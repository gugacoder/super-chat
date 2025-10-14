# PRP — Sistema CRUD Administrativo CiaPrime

## Declaração do Problema

- **Objetivo em uma linha**: Criar sistema web administrativo com CRUD completo para gerenciar todas as 17 collections do MongoDB durante apresentações e demonstrações ao vivo

- **Escopo**:
  - Backend API REST com Express + TypeScript para operações CRUD genéricas
  - Frontend React + TypeScript com interface administrativa
  - CRUD completo (Create, Read, Update, Delete) para 17 collections MongoDB
  - Navegação entre collections, validação de formulários, feedback visual
  - Suporte a relacionamentos entre collections (candidato_id, funcionario_id, etc)

- **Restrições**:
  - Deve funcionar com database `sandbox` já populado (1.900 docs)
  - Usar stack existente: React + Vite + TypeScript + TailwindCSS + React Router
  - Conexão MongoDB via credenciais em `.env` (MONGO_URI)
  - Não exige autenticação (uso interno em apresentações)
  - Interface responsiva e profissional

- **Premissas**:
  - Schema MongoDB já definido em `src/ciaprime/model/schema.json`
  - Database já migrado e populado com dados realistas
  - Stack frontend já configurado em `src/dashboard/`
  - Collections seguem padrão MongoDB (campo `_id` obrigatório)

- **Critérios de sucesso**:
  - Sistema permite criar/ler/atualizar/deletar registros de todas as 17 collections
  - Interface intuitiva com navegação clara
  - Formulários validam dados antes de submeter
  - Operações fornecem feedback visual (sucesso/erro)
  - Relacionamentos entre collections funcionam (ex: ver candidato ao editar entrevista)

- **Entregáveis**:
  1. Backend API Express + TypeScript em `src/dashboard/api/`
  2. Rotas CRUD genéricas para todas collections
  3. Frontend com páginas CRUD para cada collection
  4. Componentes genéricos reutilizáveis (Table, Form, Modal)
  5. Integração frontend ↔ backend funcionando
  6. Documentação de uso do sistema

---

## Artefatos e Convenções do Projeto

| Caminho | Tipo | Relevância | Notas |
|---------|------|------------|-------|
| `src/dashboard/package.json` | Config | Alta | Stack: React 18, Vite 5, TypeScript, Tailwind, React Router 6 |
| `src/dashboard/src/` | Frontend | Alta | Estrutura existente com components/, pages/, app/ |
| `src/ciaprime/model/schema.json` | Schema | **Crítica** | Define estrutura das 17 collections, campos, indexes |
| `src/ciaprime/model/ARCHITECTURE.md` | Docs | Alta | Arquitetura do modelo, relacionamentos entre collections |
| `src/ciaprime/model/MIGRATION-STATUS.md` | Docs | Média | Status da migração, volumes de dados por collection |
| `.env` | Config | **Crítica** | Contém MONGO_URI, MONGO_DATABASE para conexão |
| `src/dashboard/tsconfig.json` | Config | Média | Configuração TypeScript já definida |
| `src/dashboard/tailwind.config.js` | Config | Média | TailwindCSS configurado com typography plugin |

---

## Exemplos Aplicáveis

*(Diretório `PRPs/exemplos/` está vazio, sem exemplos disponíveis)*

---

## Fontes Externas

| Título | URL | Publicador | Principal aprendizado | Aplicabilidade |
|--------|-----|------------|-----------------------|----------------|
| React + Vite + Node + MongoDB CRUD (2024) | pedrotech.co/blog/... | PedroTech | Stack moderno Vite+React+Express+MongoDB, best practices 2024 | **Alta** - tutorial completo do stack exato |
| MERN Stack CRUD with TailwindCSS | corbado.com/blog/... | Corbado | Setup Vite+Tailwind+Axios+React Router | **Alta** - cobre frontend com Tailwind |
| Express.js CRUD with TypeScript (2024) | mahmoud-kassem.medium.com | Mahmoud Kassem | CRUD operations com Express+TS, middleware, error handling | **Alta** - backend TypeScript patterns |
| React-admin Framework | dev.to/appsmith/... | DEV Community | Framework especializado em admin dashboards, data providers customizados | Média - alternativa robusta mas pode ser overkill |
| TailAdmin React Template | github.com/TailAdmin/... | TailAdmin | Template admin dashboard gratuito com componentes prontos | Média - componentes UI podem ser adaptados |
| React Hook Form + Tailwind | galaxies.dev/quickwin/... | Galaxies.dev | Validação de formulários com useForm hook | **Alta** - validação client-side |

---

## Plano Passo a Passo

### FASE 1: Setup Backend API

**1. Estrutura do Projeto Backend**
   - **Propósito**: Criar estrutura de diretórios e configuração base do Express
   - **Entradas**: `src/dashboard/` existente, schema.json
   - **Saída**: Estrutura `src/dashboard/api/` com Express configurado
   - **Verificação**: `npm run api:dev` inicia servidor sem erros

**2. Conexão MongoDB**
   - **Propósito**: Estabelecer conexão com database sandbox usando credenciais do `.env`
   - **Entradas**: MONGO_URI, MONGO_DATABASE do `.env`
   - **Saída**: Cliente MongoDB conectado e singleton para reutilizar conexão
   - **Verificação**: Endpoint `/api/health` retorna status da conexão

**3. Rotas CRUD Genéricas**
   - **Propósito**: Implementar rotas REST que funcionem para qualquer collection
   - **Entradas**: Nome da collection via parâmetro de rota
   - **Saída**: 5 endpoints: GET (list), GET/:id, POST, PUT/:id, DELETE/:id
   - **Verificação**: `curl http://localhost:5000/api/collections/candidatos` lista registros

**4. Middleware e Error Handling**
   - **Propósito**: CORS, body parser, validação, tratamento de erros
   - **Entradas**: Requisições HTTP
   - **Saída**: Respostas padronizadas, erros com código HTTP correto
   - **Verificação**: Erro 404 para collection inexistente, 400 para ID inválido

### FASE 2: Frontend - Componentes Genéricos

**5. Service Layer (API Client)**
   - **Propósito**: Abstração das chamadas HTTP para o backend
   - **Entradas**: Nome da collection, método CRUD, dados
   - **Saída**: Módulo `src/lib/api.ts` com funções typed (TypeScript)
   - **Verificação**: `api.getAll('candidatos')` retorna Promise<Candidato[]>

**6. Componente DataTable Genérico**
   - **Propósito**: Tabela reutilizável para listar registros de qualquer collection
   - **Entradas**: Array de objetos, definição de colunas, actions (edit/delete)
   - **Saída**: Componente `<DataTable>` com paginação, busca, ordenação
   - **Verificação**: Renderiza 50 candidatos com botões de ação

**7. Componente FormBuilder Genérico**
   - **Propósito**: Formulário dinâmico baseado em schema da collection
   - **Entradas**: Schema da collection (campos, tipos, validações)
   - **Saída**: Componente `<DynamicForm>` com validação client-side
   - **Verificação**: Formulário de candidato valida CPF, telefone, email

**8. Modal e Feedback UI**
   - **Propósito**: Modal para criar/editar, toasts para feedback de operações
   - **Entradas**: Estado (aberto/fechado), tipo de operação, mensagens
   - **Saída**: Componentes `<Modal>`, `<Toast>`, `<ConfirmDialog>`
   - **Verificação**: Modal abre/fecha corretamente, toast desaparece após 3s

### FASE 3: Navegação e Páginas

**9. Sidebar de Navegação**
   - **Propósito**: Menu lateral com todas as 17 collections
   - **Entradas**: Lista de collections do schema.json
   - **Saída**: Componente `<Sidebar>` com navegação React Router
   - **Verificação**: Click em "Candidatos" navega para `/admin/candidatos`

**10. Página Collection (Template Genérico)**
   - **Propósito**: Template de página que funciona para qualquer collection
   - **Entradas**: Nome da collection via parâmetro de rota
   - **Saída**: Página com lista, botão "Novo", busca, paginação
   - **Verificação**: `/admin/candidatos` e `/admin/assistidos` usam mesmo componente

**11. Roteamento Admin**
   - **Propósito**: Configurar rotas React Router para todas collections
   - **Entradas**: Schema com lista de collections
   - **Saída**: Rotas `/admin/:collection` e `/admin/:collection/:id/edit`
   - **Verificação**: URLs navegam corretamente, back button funciona

### FASE 4: Funcionalidades Específicas

**12. Schema Parser**
   - **Propósito**: Ler schema.json e gerar metadata para formulários
   - **Entradas**: `src/ciaprime/model/schema.json`
   - **Saída**: Objeto TypeScript com tipo de campo, validações, labels
   - **Verificação**: Parser identifica que `cpf` deve ser validado como CPF

**13. Campos Relacionados (Foreign Keys)**
   - **Propósito**: Select dropdown para escolher candidato_id, funcionario_id, etc
   - **Entradas**: Campo tipo `*_id`, collection de origem
   - **Saída**: Componente `<RelatedSelect>` com busca
   - **Verificação**: Ao criar entrevista, dropdown lista candidatos disponíveis

**14. Validações Customizadas**
   - **Propósito**: Validar CPF, telefone, email, datas segundo padrões brasileiros
   - **Entradas**: Valor do campo, tipo do campo
   - **Saída**: Funções de validação em `src/lib/validators.ts`
   - **Verificação**: CPF "111.111.111-11" é rejeitado (inválido)

### FASE 5: Polimento e Testes

**15. Loading States**
   - **Propósito**: Indicadores visuais durante operações assíncronas
   - **Entradas**: Estado de requisição (loading, success, error)
   - **Saída**: Skeletons, spinners, estados desabilitados
   - **Verificação**: Botão "Salvar" fica desabilitado durante POST

**16. Empty States**
   - **Propósito**: Mensagens quando collection está vazia ou busca sem resultado
   - **Entradas**: Array vazio de resultados
   - **Saída**: UI convidativa com ilustração e call-to-action
   - **Verificação**: Collection vazia mostra "Nenhum registro. Criar primeiro?"

**17. Testes de Integração**
   - **Propósito**: Validar fluxos completos CRUD para 3 collections principais
   - **Entradas**: Candidatos, Assistidos, Relatórios
   - **Saída**: Scripts de teste manuais documentados
   - **Verificação**: Criar → Listar → Editar → Deletar funciona end-to-end

---

## Requisitos

### Funcionais

**Backend:**
1. API REST com rotas CRUD genéricas para qualquer collection
2. Conexão MongoDB usando MONGO_URI do `.env`
3. Validação de ObjectId do MongoDB em parâmetros
4. Paginação de resultados (limite: 50 registros por página)
5. Busca por texto em campos principais (nome, email, telefone)
6. Tratamento de erros com mensagens descritivas
7. CORS habilitado para o frontend em http://localhost:5173

**Frontend:**
8. Sidebar de navegação com 17 collections
9. Tabela de listagem com colunas principais de cada collection
10. Botões de ação: Novo, Editar, Deletar, Visualizar
11. Formulário dinâmico gerado a partir do schema
12. Validação client-side de campos obrigatórios
13. Confirmação antes de deletar registros
14. Toast de sucesso/erro após cada operação
15. Modal para criar/editar sem trocar de página
16. Busca em tempo real na tabela
17. Suporte a campos relacionados (dropdown de outras collections)

### Não Funcionais

1. **Performance**: Listar 200+ registros em menos de 500ms
2. **Usabilidade**: Interface intuitiva, sem necessidade de manual
3. **Responsividade**: Funcionar em desktop (1920x1080 mínimo)
4. **Confiabilidade**: Operações CRUD devem ser atômicas (rollback em erro)
5. **Manutenibilidade**: Código TypeScript typed, componentizado, documentado
6. **Extensibilidade**: Fácil adicionar nova collection (configuração, não código)

---

## Notas de Implementação

### Backend

**Estrutura de Diretórios:**
```
src/dashboard/api/
├── server.ts          # Express app entry point
├── config/
│   └── database.ts    # MongoDB connection singleton
├── routes/
│   └── collections.ts # Generic CRUD routes
├── middleware/
│   ├── cors.ts
│   ├── errorHandler.ts
│   └── validation.ts
├── utils/
│   └── schema.ts      # Schema parser helper
└── types/
    └── index.ts       # TypeScript types
```

**MongoDB ObjectId Gotcha:**
- Frontend envia `_id` como string
- Converter para `ObjectId` antes de queries: `new ObjectId(id)`
- Validar formato antes: `/^[0-9a-fA-F]{24}$/`

**CORS Configuration:**
```typescript
app.use(cors({
  origin: 'http://localhost:5173', // Vite dev server
  credentials: true
}));
```

**Generic CRUD Pattern:**
```typescript
router.get('/collections/:collection', async (req, res) => {
  const { collection } = req.params;
  const { page = 1, limit = 50, search = '' } = req.query;

  const db = await getDatabase();
  const skip = (page - 1) * limit;

  let query = {};
  if (search) {
    query = { $text: { $search: search } };
  }

  const docs = await db.collection(collection)
    .find(query)
    .skip(skip)
    .limit(limit)
    .toArray();

  const total = await db.collection(collection).countDocuments(query);

  res.json({ data: docs, total, page, limit });
});
```

### Frontend

**Estrutura de Diretórios:**
```
src/dashboard/src/
├── pages/
│   └── Admin/
│       ├── CollectionPage.tsx    # Generic collection page
│       └── AdminLayout.tsx        # Layout with sidebar
├── components/
│   ├── DataTable.tsx
│   ├── DynamicForm.tsx
│   ├── Sidebar.tsx
│   ├── Modal.tsx
│   ├── Toast.tsx
│   ├── RelatedSelect.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Input.tsx
│       └── Select.tsx
├── lib/
│   ├── api.ts           # API client
│   ├── validators.ts    # Custom validators
│   └── schema.ts        # Schema parser
└── types/
    └── collections.ts   # TypeScript interfaces
```

**API Client Pattern:**
```typescript
// src/lib/api.ts
export const api = {
  async getAll<T>(collection: string, params?: QueryParams): Promise<PaginatedResponse<T>> {
    const query = new URLSearchParams(params).toString();
    const res = await fetch(`${API_BASE}/collections/${collection}?${query}`);
    return res.json();
  },

  async getById<T>(collection: string, id: string): Promise<T> {
    const res = await fetch(`${API_BASE}/collections/${collection}/${id}`);
    return res.json();
  },

  async create<T>(collection: string, data: Partial<T>): Promise<T> {
    const res = await fetch(`${API_BASE}/collections/${collection}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  async update<T>(collection: string, id: string, data: Partial<T>): Promise<T> {
    const res = await fetch(`${API_BASE}/collections/${collection}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  async delete(collection: string, id: string): Promise<void> {
    await fetch(`${API_BASE}/collections/${collection}/${id}`, {
      method: 'DELETE'
    });
  }
};
```

**Schema-Driven Form Generation:**
- Ler `schema.json` em build time ou fetch via endpoint
- Gerar campos dinamicamente baseado em tipo: `string` → `<Input>`, `boolean` → `<Checkbox>`
- Aplicar validações definidas no schema (required, format, etc)

**TailwindCSS Classes Pattern:**
- Botão primário: `bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg`
- Input: `border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500`
- Table: `min-w-full divide-y divide-gray-200 border`

### TypeScript Types

**Gerar tipos a partir do schema:**
```typescript
// Pode usar ferramentas como json-schema-to-typescript
// Ou definir manualmente as 17 interfaces principais:

interface Candidato {
  _id: string;
  nome: string;
  telefone: string;
  email: string;
  cpf: string;
  data_nascimento: string;
  aprovado: boolean;
  convocado: boolean;
  score_confianca: number;
  // ...
}

interface Assistido {
  _id: string;
  nome: string;
  idade: number;
  endereco: Endereco;
  condicoes_saude: string[];
  // ...
}

// Repetir para as 17 collections
```

---

## Testes e Aceitação

### Casos de Teste

**Backend API:**

1. **GET /api/collections/candidatos**
   - Entrada: GET request sem parâmetros
   - Saída esperada: `{ data: [...], total: 51, page: 1, limit: 50 }`
   - Status: 200

2. **GET /api/collections/candidatos?search=Maria**
   - Entrada: GET com query string
   - Saída esperada: Array filtrado com candidatos contendo "Maria"
   - Status: 200

3. **POST /api/collections/candidatos**
   - Entrada: `{ nome: "João Silva", telefone: "(32) 99999-9999", email: "joao@test.com" }`
   - Saída esperada: Objeto criado com `_id` gerado
   - Status: 201

4. **PUT /api/collections/candidatos/:id**
   - Entrada: ID válido + `{ nome: "João Silva Updated" }`
   - Saída esperada: Objeto atualizado
   - Status: 200

5. **DELETE /api/collections/candidatos/:id**
   - Entrada: ID válido
   - Saída esperada: `{ deleted: true }`
   - Status: 200

6. **GET /api/collections/invalid**
   - Entrada: Nome de collection inexistente
   - Saída esperada: `{ error: "Collection not found" }`
   - Status: 404

**Frontend:**

7. **Listar candidatos**
   - Ação: Abrir `/admin/candidatos`
   - Esperado: Tabela com 50 registros, colunas: Nome, Telefone, Email, Ações

8. **Criar candidato**
   - Ação: Click "Novo" → Preencher formulário → "Salvar"
   - Esperado: Toast "Candidato criado com sucesso", tabela atualiza com novo registro

9. **Editar candidato**
   - Ação: Click "Editar" em um registro → Alterar nome → "Salvar"
   - Esperado: Toast "Candidato atualizado", tabela mostra nome alterado

10. **Deletar candidato**
    - Ação: Click "Deletar" → Confirmar no modal
    - Esperado: Toast "Candidato deletado", registro some da tabela

11. **Busca em tempo real**
    - Ação: Digitar "Maria" no campo de busca
    - Esperado: Tabela filtra mostrando apenas registros com "Maria"

12. **Validação de formulário**
    - Ação: Tentar criar candidato sem preencher nome
    - Esperado: Erro "Nome é obrigatório", formulário não submete

### Critérios de Aceitação

✅ **Essenciais:**
1. CRUD completo funciona para pelo menos 3 collections (candidatos, assistidos, funcionarios)
2. Interface permite navegar entre todas as 17 collections via sidebar
3. Operações de criar/editar/deletar mostram feedback visual adequado
4. Formulários validam campos obrigatórios antes de submeter
5. Relacionamentos funcionam (ex: selecionar candidato ao criar entrevista)

✅ **Desejáveis:**
6. Paginação funciona corretamente com mais de 50 registros
7. Busca filtra resultados em tempo real
8. Loading states durante operações assíncronas
9. Empty states quando collection está vazia
10. Interface responsiva (mínimo 1366x768)

### Comandos Reproduzíveis

```bash
# Setup Backend
cd src/dashboard/api
npm install express mongoose cors dotenv typescript ts-node @types/express @types/node @types/cors
npm run dev  # Deve iniciar servidor na porta 5000

# Teste Backend (manual via curl)
curl http://localhost:5000/api/health
curl http://localhost:5000/api/collections/candidatos
curl http://localhost:5000/api/collections/candidatos?page=1&limit=10
curl -X POST http://localhost:5000/api/collections/candidatos \
  -H "Content-Type: application/json" \
  -d '{"nome":"Test","telefone":"(32)99999-9999","email":"test@test.com"}'

# Setup Frontend
cd src/dashboard
npm install  # Dependências já instaladas
npm run dev  # Vite dev server na porta 5173

# Acessar Interface
open http://localhost:5173/admin/candidatos
```

---

## Riscos e Plano de Rollback

### Riscos

1. **MongoDB ObjectId incompatível**
   - **Risco**: Frontend envia string, backend espera ObjectId
   - **Mitigação**: Sempre converter string → ObjectId com validação
   - **Rollback**: Endpoint de fallback que aceita string nativa

2. **Schema muito grande (17 collections)**
   - **Risco**: Formulários dinâmicos ficam lentos
   - **Mitigação**: Lazy load de schemas, render otimizado
   - **Rollback**: Criar formulários específicos para collections críticas

3. **Relacionamentos complexos**
   - **Risco**: Foreign keys com múltiplos níveis (candidato → entrevista → funcionario)
   - **Mitigação**: Limitar depth de relacionamentos a 1 nível
   - **Rollback**: Mostrar apenas IDs, sem resolver nomes

4. **Performance com 1000+ docs**
   - **Risco**: Queries sem index ficam lentas
   - **Mitigação**: Usar indexes definidos no schema, limit default 50
   - **Rollback**: Reduzir limit para 20, desabilitar busca full-text

### Plano de Rollback

**Se backend não funcionar:**
- Usar mock data local no frontend (JSON estático)
- Simular delay com setTimeout para simular API real

**Se formulários dinâmicos falharem:**
- Criar 3 formulários específicos (candidatos, assistidos, funcionarios)
- Outras collections ficam read-only (apenas listar)

**Se conexão MongoDB falhar:**
- Endpoint de health check detecta e retorna erro claro
- Frontend mostra mensagem "Database indisponível, usar modo demo?"

---

## Referências

### 1. Artefatos do projeto
- `src/ciaprime/model/schema.json` — Schema completo das 17 collections
- `src/ciaprime/model/ARCHITECTURE.md` — Arquitetura e relacionamentos
- `src/dashboard/package.json` — Stack técnico configurado
- `.env` — Credenciais MongoDB (MONGO_URI, MONGO_DATABASE)

### 2. Exemplos
*(Nenhum exemplo disponível em PRPs/exemplos/)*

### 3. Fontes externas
- **Tutorial Vite+React+MongoDB (2024)**: https://www.pedrotech.co/blog/building-react-vite-nodejs-mongodb-crud/
  - Stack completo atualizado, Express + Mongoose + React + Vite
- **MERN + TailwindCSS**: https://www.corbado.com/blog/react-express-crud-app-mongodb
  - Frontend com Tailwind, Axios, React Router
- **Express + TypeScript CRUD**: https://mahmoud-kassem.medium.com/the-2024-handbook-implementing-crud-operations-with-express-js-and-typescript-e13fbcf195ed
  - Backend patterns, middleware, error handling
- **React-admin Framework**: https://dev.to/appsmith/building-an-admin-dashboard-with-react-admin-86i
  - Alternativa robusta para admin panels
- **TailAdmin Template**: https://github.com/TailAdmin/free-react-tailwind-admin-dashboard
  - Componentes UI gratuitos para admin
- **React Hook Form + Tailwind**: https://galaxies.dev/quickwin/react-tailwind-form
  - Validação client-side com useForm

---

## Checklist de Execução

### Backend

- [ ] Criar estrutura `src/dashboard/api/` com pastas config, routes, middleware, utils, types
- [ ] Instalar dependências: `express`, `mongodb`, `cors`, `dotenv`, `typescript`, `ts-node`, `@types/*`
- [ ] Configurar `tsconfig.json` para backend (target: ES2020, module: commonjs)
- [ ] Implementar `config/database.ts` com singleton de conexão MongoDB
- [ ] Criar `server.ts` com Express app básico (CORS, body parser, error handler)
- [ ] Implementar `routes/collections.ts` com 5 rotas CRUD genéricas
- [ ] Adicionar `middleware/validation.ts` para validar ObjectId
- [ ] Adicionar `middleware/errorHandler.ts` para erros padronizados
- [ ] Criar endpoint `/api/health` para check de conexão MongoDB
- [ ] Criar endpoint `/api/schema` para retornar schema.json
- [ ] Testar rotas com curl: GET, POST, PUT, DELETE para collection `candidatos`
- [ ] Adicionar script `api:dev` no package.json: `"api:dev": "ts-node api/server.ts"`

### Frontend - Camada de Dados

- [ ] Criar `src/lib/api.ts` com client HTTP (fetch ou axios)
- [ ] Implementar funções: `getAll`, `getById`, `create`, `update`, `delete`
- [ ] Adicionar tipos TypeScript para respostas paginadas: `PaginatedResponse<T>`
- [ ] Criar `src/types/collections.ts` com interfaces das 17 collections
- [ ] Implementar `src/lib/schema.ts` para parser do schema.json
- [ ] Adicionar `src/lib/validators.ts` com validações brasileiras (CPF, telefone, CEP)

### Frontend - Componentes UI

- [ ] Criar `components/ui/Button.tsx` com variantes (primary, secondary, danger)
- [ ] Criar `components/ui/Input.tsx` com suporte a erro e label
- [ ] Criar `components/ui/Select.tsx` com placeholder e options
- [ ] Criar `components/ui/Checkbox.tsx`
- [ ] Criar `components/ui/Textarea.tsx`
- [ ] Criar `components/Modal.tsx` reutilizável (open, onClose, children)
- [ ] Criar `components/Toast.tsx` para notificações (success, error, info)
- [ ] Implementar provider de toast: `ToastContext` e `useToast` hook

### Frontend - Componentes CRUD

- [ ] Criar `components/DataTable.tsx` genérico (data, columns, actions)
- [ ] Adicionar paginação ao DataTable (previous, next, page info)
- [ ] Adicionar busca ao DataTable (input com debounce)
- [ ] Adicionar ações ao DataTable (edit, delete buttons)
- [ ] Criar `components/DynamicForm.tsx` que gera campos baseado em schema
- [ ] Implementar rendering condicional: string → Input, boolean → Checkbox, etc
- [ ] Adicionar validação client-side ao DynamicForm (required, format)
- [ ] Criar `components/RelatedSelect.tsx` para campos *_id (foreign keys)
- [ ] Adicionar `components/ConfirmDialog.tsx` para confirmação de delete

### Frontend - Páginas e Navegação

- [ ] Criar `pages/Admin/AdminLayout.tsx` com sidebar e outlet
- [ ] Implementar `components/Sidebar.tsx` com lista das 17 collections
- [ ] Adicionar ícones lucide-react para cada collection no sidebar
- [ ] Criar `pages/Admin/CollectionPage.tsx` genérico (usa param `:collection`)
- [ ] Implementar lógica de fetch no CollectionPage (useEffect + useState)
- [ ] Adicionar botão "Novo" que abre modal com DynamicForm
- [ ] Implementar botão "Editar" que abre modal pré-populado
- [ ] Implementar botão "Deletar" com ConfirmDialog
- [ ] Adicionar estados de loading (skeleton ou spinner)
- [ ] Adicionar empty state quando collection está vazia

### Frontend - Roteamento

- [ ] Atualizar `app/App.tsx` com rotas `/admin/*`
- [ ] Adicionar rota `/admin/:collection` → CollectionPage
- [ ] Adicionar rota `/admin` (redirect para `/admin/candidatos`)
- [ ] Verificar que navegação via sidebar atualiza URL e conteúdo

### Testes e Validação

- [ ] Testar CRUD completo para `candidatos`: criar, listar, editar, deletar
- [ ] Testar CRUD completo para `assistidos`
- [ ] Testar CRUD completo para `funcionarios`
- [ ] Validar que busca funciona (filtro por nome/texto)
- [ ] Validar que paginação funciona (next/previous)
- [ ] Validar que relacionamentos funcionam (ex: entrevista → candidato)
- [ ] Validar que formulário bloqueia submit se campo obrigatório vazio
- [ ] Validar que toast aparece após cada operação (success/error)
- [ ] Validar que confirmação de delete funciona
- [ ] Testar navegação entre todas as 17 collections via sidebar

### Documentação

- [ ] Criar `src/dashboard/api/README.md` com instruções de setup backend
- [ ] Documentar variáveis de ambiente necessárias (.env.example)
- [ ] Adicionar comentários JSDoc nas funções principais (api.ts, DynamicForm)
- [ ] Criar guia rápido de uso do admin panel (como criar/editar/deletar)

---

**Nível de confiança: 4/5 — justificativa: Stack bem definido, schema completo disponível, padrão CRUD testado em indústria; risco mitigável está em performance com 17 collections e relacionamentos complexos.**
