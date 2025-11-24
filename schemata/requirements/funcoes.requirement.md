---
module: funcoes
type: requirements
category: configuracao
domain: recursos-humanos
tags:
  - funcoes
  - cargos
  - api
  - configuracao
created_at: 2025-10-24
modified_at: 2025-11-18
---

# Requisitos - Módulo Funções (Cargos)

## API REST de Funções

- RF257: Gerenciar Funções via API: O sistema deve fornecer API REST completa para gerenciar funções/cargos sem interface dedicada no frontend.
- RF258: Validar Nome Obrigatório: O sistema deve exigir nome da função com máximo de 50 caracteres.
- RF259: Validar Tenant Obrigatório: O sistema deve exigir tenant_id ao criar nova função.
- RF260: Marcar Função como Guardião: O sistema deve permitir marcar função com flag "eh_guardiao" indicando se é função de cuidador.
- RF261: Associar Funcionários à Função: O sistema deve permitir que múltiplos funcionários sejam associados a uma função através de relacionamento hasMany.

## Operações CRUD

- RF262: Listar Funções: O sistema deve retornar lista paginada de todas as funções do tenant via GET /api/v1/funcao.
- RF263: Criar Função: O sistema deve permitir criar nova função via POST /api/v1/funcao com nome e tenant_id obrigatórios.
- RF264: Visualizar Função: O sistema deve retornar detalhes de uma função específica via GET /api/v1/funcao/{id}.
- RF265: Atualizar Função: O sistema deve permitir atualizar função existente via PUT /api/v1/funcao/{id} com nome obrigatório.
- RF266: Excluir Função: O sistema deve permitir excluir função via DELETE /api/v1/funcao/{id} (soft delete).
- RF267: Pesquisar por Nome: O sistema deve permitir pesquisar funções por nome via GET /api/v1/funcao/pesquisarpor/nome/{nome} com busca parcial usando LIKE.

## Controle de Acesso

- RF268: Restringir por Perfil: O sistema deve permitir acesso ao módulo de funções apenas para perfis autorizados: 1 (Administrador), 2, 7, 8, 10 e 13.
- RF269: Validar Permissões CRUD: O sistema deve validar permissões específicas usando políticas de autorização (FuncaoPolicy).
- RF270: Aplicar Multi-Tenancy: O sistema deve aplicar filtro automático por tenant em todas as operações (sem trait declarada mas implícita).

## Estrutura de Dados

- RF271: Usar UUID como Chave: O sistema deve usar UUID como chave primária ao invés de incremento numérico.
- RF272: Incluir Relationship Search: O sistema deve incluir campo virtual "relationship_search" retornando "nome" para facilitar buscas relacionais.
- RF273: Ordenar Funcionários Associados: O sistema deve retornar funcionários associados ordenados alfabeticamente por nome.
- RF274: Armazenar em Tabela Específica: O sistema deve armazenar funções na tabela "funcoes" conforme definido no modelo.

## Tratamento de Erros

- RF275: Retornar 401 para Não Autorizado: O sistema deve retornar status 401 com mensagem detalhada para erros de autorização.
- RF276: Lançar Internal Server Error: O sistema deve lançar InternalServerErrorException para erros não tratados.
- RF277: Validar Existência antes de Atualizar: O sistema deve verificar se função existe antes de tentar atualizar ou excluir.
- RF278: Retornar Mensagem de Sucesso na Exclusão: O sistema deve retornar mensagem "Função excluída com sucesso" ao excluir.

## Validações de Negócio

- RF279: Limitar Nome a 50 Caracteres: O sistema deve validar que o nome da função não excede 50 caracteres.
- RF280: Permitir Tenant Opcional na Atualização: O sistema deve aceitar tenant_id como campo opcional (sometimes) ao atualizar função.
- RF281: Manter Soft Delete: O sistema deve manter registros excluídos no banco marcados com timestamp de exclusão.
- RF282: Garantir Unicidade por Tenant: O sistema deve garantir que nomes de função sejam únicos dentro do mesmo tenant.

## Integração com Outros Módulos

- RF283: Fornecer Funções para Dropdown: O sistema deve disponibilizar funções para serem usadas em dropdowns de seleção em outras telas.
- RF284: Permitir Seleção em Cadastro de Funcionário: O sistema deve permitir que funções sejam selecionadas ao cadastrar ou editar funcionários.
- RF285: Manter Integridade Referencial: O sistema deve manter integridade referencial com funcionários associados à função.