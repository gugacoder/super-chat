# PLAN_WORKFLOWS.md - Documentação dos Workflows n8n

**Objetivo**: Publicar os fluxos no n8n usando a ferramenta n8n / uploadFileToWorkflow

- Não leia os fluxo porque são muito grandes.
- Prefira usar o uploadFileToWorkflow para publicar os fluxos diretamente de arquivos.

---

### FASE 1. Workflows Principais (Agentes)

- [ ] `super-chat.json` - Agente principal de chat
- [ ] `smart-chats.json` - Chat inteligente
- [ ] `analista-chat.json` - Agente analista
- [ ] `assistente.json` - Assistente geral

### FASE 1.2 Workflows Principais (Continuacao)

- [ ] `query-database-agent.json` - Agente de consulta ao banco
- [ ] `search-kb-agent.json` - Agente de busca na base de conhecimento
- [ ] `send-email-agent.json` - Agente de envio de email
- [ ] `write-markdown-agent.json` - Agente de escrita markdown
- [ ] `sql-builder.json` - Construtor de SQL

### FASE 2. Workflows de Autenticação

> ⚠️ **ATENÇÃO**: API MCP com problemas de schema. Subir manualmente via interface n8n.

- [ ] `auth-login.json` - Login de usuário (22K)
- [ ] `authorize.json` - Autorização principal (31K)
- [ ] `authorize-request.json` - Autorização de requisição (28K)
- [ ] `fn-authenticate-user.json` - Função: autenticar usuário (21K)
- [ ] `fn-authorize-api-key.json` - Função: autorizar API key (5.2K)

### FASE 2.1. Workflows de Autenticação (Continuacao)

- [ ] `fn-authorize-single-table.json` - Função: autorizar tabela única (5.1K)
- [ ] `fn-authorize-tables.json` - Função: autorizar múltiplas tabelas (14K)
- [ ] `fn-jwt-emission.json` - Função: emissão de JWT (14K)
- [ ] `fn-jwt-validation.json` - Função: validação de JWT (7.9K)
- [ ] `fn-find-user.json` - Função: buscar usuário (16K)
- [ ] `cleanup-old-sessions.json` - Limpeza de sessões antigas (5.8K)

###  FASE 3. Workflows de Ferramentas (Tools)

- [!] `tool-ask-ciaprime.json` - Tool: perguntar ao CiaPrime
- [!] `tool-create-stream-message.json` - Tool: criar mensagem em stream
- [!] `tool-define-table.json` - Tool: definir tabela
- [!] `tool-query-ciaprime.json` - Tool: consultar CiaPrime
- [!] `tool-search-ciaprime-kb.json` - Tool: buscar na KB CiaPrime
- [!] `tool-send-email.json` - Tool: enviar email

### FASE 4. Workflows de Funções Auxiliares

- [ ] `fn-find-table-structure.json` - Função: estrutura de tabela
- [ ] `fn-notification.json` - Função: notificações
# - [ ] `fn-prime-chats.json` - Função: chats do Prime
- [ ] `fn-query-tool.json` - Função: ferramenta de query
- [ ] `fn-task.json` - Função: gerenciamento de tarefas

### FASE 5. Workflows de Dados

- [ ] `memory-history.json` - Histórico de memória/conversas
- [ ] `schema-etl.json` - ETL de schema
- [ ] `rag-tool.json` - Ferramenta RAG
- [ ] `request-datatable.json` - Requisição de datatable
