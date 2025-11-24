---
module: funcoes
type: user_stories
domain: gestao_pessoas
tags:
  - funcoes
  - cargos
  - api_rest
  - categorias
created_at: 2025-11-18
modified_at: 2025-11-18
---

# User Stories - Módulo Funções (Cargos)

## US026: Gerenciar Funções via API REST

**Como** administrador ou gestor de RH
**Quero** gerenciar funções/cargos através de API REST
**Para** manter cadastro atualizado de cargos disponíveis para associar aos funcionários

### Critérios de Sucesso

- API REST completa sem interface dedicada no frontend
- Funções são usadas como dropdown em outras telas (ex: cadastro de funcionário)
- Campo "eh_guardiao" identifica funções de cuidador
- Múltiplos funcionários podem ter a mesma função
- Apenas funções do tenant do usuário são acessíveis
- Soft delete mantém histórico
- UUID como chave primária

### Campos da Entidade

**Obrigatórios:**
- nome (string, máximo 50 caracteres)
- tenant_id (na criação)

**Opcionais:**
- eh_guardiao (boolean, indica função de cuidador)

**Automáticos:**
- id (UUID)
- created_at
- updated_at
- deleted_at (soft delete)

### Endpoints da API

**GET /api/v1/funcao**
- Lista paginada de todas as funções
- Retorna: data com array de funções, paginação

**POST /api/v1/funcao**
- Cria nova função
- Body: { nome: string, tenant_id: number }
- Retorna: função criada com ID

**GET /api/v1/funcao/{id}**
- Retorna detalhes de uma função específica
- Retorna: objeto função completo

**PUT /api/v1/funcao/{id}**
- Atualiza função existente
- Body: { nome: string, tenant_id?: number }
- Retorna: função atualizada

**DELETE /api/v1/funcao/{id}**
- Exclui função (soft delete)
- Retorna: { message: "Função excluída com sucesso" }

**GET /api/v1/funcao/pesquisarpor/nome/{nome}**
- Pesquisa funções por nome (busca parcial)
- Retorna: lista paginada filtrada

### Perfis com Acesso

- 1: Administrador
- 2: (não identificado)
- 7: Recursos Humanos
- 8: Dono da Franquia
- 10: Supervisor
- 13: (não identificado)

### Relacionamentos

**hasMany Funcionários:**
- Uma função pode ter múltiplos funcionários
- Funcionários são retornados ordenados por nome
- Usado para identificar todos os funcionários de um cargo

### Uso em Outras Telas

Este módulo não possui interface própria, mas é usado em:
- Cadastro de Funcionário: dropdown de seleção de cargo
- Relatórios: filtrar funcionários por função
- Escalas: identificar funções de guardião (eh_guardiao = true)

---

## US027: Identificar Funções de Guardião

**Como** gestor de escalas
**Quero** identificar quais funções são de guardião/cuidador
**Para** filtrar apenas profissionais de cuidado ao criar escalas

### Critérios de Sucesso

- Campo "eh_guardiao" marca funções de cuidador
- Permite filtrar funcionários cuidadores em outras telas
- Usado na criação de escalas e plantões
- Diferencia funções administrativas de operacionais

### Exemplos de Funções

**Funções de Guardião (eh_guardiao = true):**
- Cuidador de Idosos
- Técnico de Enfermagem
- Auxiliar de Enfermagem
- Guardião
- Acompanhante Hospitalar

**Funções Administrativas (eh_guardiao = false):**
- Coordenador
- Supervisor
- Auxiliar Administrativo
- Recepcionista
- Recursos Humanos

---

## US028: Pesquisar Funções por Nome

**Como** usuário do sistema
**Quero** pesquisar funções por nome parcial
**Para** encontrar rapidamente a função desejada em listas grandes

### Critérios de Sucesso

- Busca aceita texto parcial
- Usa operador LIKE com % antes e depois
- Case-insensitive
- Retorna resultado paginado
- Mantém filtro por tenant

### Exemplos de Busca

**Termo: "enf"**
- Retorna: "Enfermeiro", "Técnico de Enfermagem", "Auxiliar de Enfermagem"

**Termo: "admin"**
- Retorna: "Auxiliar Administrativo", "Administrador"

**Termo: "guard"**
- Retorna: "Guardião", "Guardião Noturno"

### Rota
`GET /api/v1/funcao/pesquisarpor/nome/{termo}`

---

## US029: Manter Integridade com Funcionários

**Como** administrador do sistema
**Quero** manter integridade referencial entre funções e funcionários
**Para** evitar inconsistências no banco de dados

### Critérios de Sucesso

- Função não pode ser excluída fisicamente se há funcionários associados
- Soft delete mantém referências íntegras
- Relacionamento hasMany permite listar todos funcionários de uma função
- Funcionários órfãos (sem função) são permitidos
- Alteração no nome da função reflete em todos os locais

### Comportamento

**Ao excluir função:**
- Soft delete marca deleted_at
- Funcionários mantêm referência
- Função não aparece mais em dropdowns novos
- Funcionários existentes mantêm cargo histórico

**Ao restaurar função:**
- Remove deleted_at
- Função volta a aparecer em dropdowns
- Funcionários recuperam associação