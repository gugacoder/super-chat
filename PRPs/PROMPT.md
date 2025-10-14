# Prompt: Sistema CRUD Completo - Dashboard CiaPrime

## Contexto

Criar um sistema web administrativo completo no diretório `src/dashboard/` para gerenciar todas as collections do MongoDB database `sandbox`. O sistema será usado durante apresentações/demonstrações para criar situações e cenários ao vivo, portanto precisa ter CRUD completo (Create, Read, Update, Delete) funcional para todas as collections.

## Database

- **Host**: mongo.codrstudio.dev:27017
- **Database**: sandbox
- **Auth**: Configurado em `.env`
- **Total**: 1.900 documentos em 17 collections

## Páginas CRUD Necessárias

Criar interface de administração com CRUD completo para cada uma das seguintes collections:

1. **candidatos** (51 docs)
2. **entrevistas** (31 docs)
3. **interacoes_whatsapp** (153 docs)
4. **funcionarios** (16 docs)
5. **assistidos** (237 docs)
6. **relatorios** (252 docs)
7. **expectativas** (12 docs)
8. **registros_expectativas** (1.003 docs)
9. **comportamento_guardiao** (78 docs)
10. **analises_matching** (1 doc)
11. **metricas_dashboard** (1 doc)
12. **insights_ia** (2 docs)
13. **conversas_chat** (1 doc)
14. **notificacoes** (53 docs)
15. **fila_aprovacoes** (3 docs)
16. **audit_logs** (2 docs)
17. **usuarios** (2 docs)

## Requisitos

- CRUD completo funcional para todas as 17 collections
- Conexão com MongoDB usando credenciais do `.env`
- Interface responsiva e profissional
- Navegação clara entre as collections
- Validação de formulários
- Feedback visual de operações (sucesso/erro)
- Suporte a relacionamentos entre collections (ex: candidato_id, funcionario_id, etc)

## Stack Técnico

- **Frontend**: Já existe estrutura em `src/dashboard/`
- **Backend**: Node.js/Express ou API routes do framework usado
- **Database**: MongoDB (já populado)
- **Connection String**: Disponível em `.env` (MONGO_URI)

## Objetivo

Sistema deve permitir criar, visualizar, editar e deletar qualquer registro de qualquer collection durante apresentações ao vivo, facilitando a demonstração de funcionalidades e criação de cenários específicos.

## Referências

- Schema completo: `src/ciaprime/model/schema.json`
- Estrutura dos dados: `src/ciaprime/model/ARCHITECTURE.md`
- Status da migração: `src/ciaprime/model/MIGRATION-STATUS.md`
