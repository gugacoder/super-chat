---
entity: unidades_users
type:
  - entity
  - entidade
table_name: unidades_users
related_to:
  - unidades
  - users
domain: autenticacao
tags:
  - usuarios
  - unidades
  - acesso
  - permissoes
  - vinculo
  - multi_unidade
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table unidades_users

## Descrição Semântica

- UUS-DS-001: Definição de Tabela: A tabela unidades_users tem os campos id, tenant_id, user_id, created_at, updated_at
- UUS-DS-002: Definição de Tabela: A tabela unidades_users é responsável por estabelecer relacionamento muitos-para-muitos entre usuários e unidades
- UUS-DS-003: Definição de Campo: O campo id da tabela unidades_users é a chave primária auto-incrementada do tipo bigint unsigned que identifica unicamente cada vínculo
- UUS-DS-004: Definição de Tabela: A tabela unidades_users armazena dados sobre permissões de acesso de usuários a múltiplas unidades
- UUS-DS-005: Definição de Tabela: A tabela unidades_users possui controles de auditoria via os campos created_at e updated_at
- UUS-DS-006: Definição de Tabela: A tabela unidades_users garante integridade referencial através de chaves estrangeiras para a tabela unidades e a tabela users
- UUS-DS-007: Definição de Tabela: A tabela unidades_users é uma tabela pivô (junction table) sem campos adicionais além das chaves
- UUS-DS-009: Definição de Tabela: A tabela unidades_users permite que usuários acessem múltiplas unidades do sistema
- UUS-DS-010: Definição de Tabela: A tabela unidades_users é fundamental para controle de acesso multi-tenant

## Sinônimos

- UUS-SN-001: Definição de Sinônimos: A tabela unidades_users é sinônimo de: unidade usuário, unidades usuários, permissões de acesso, vínculos usuário-unidade, autorizações multi-unidade, acessos habilitados
- UUS-SN-002: Definição de Sinônimos: O campo tenant_id da tabela unidades_users é sinônimo de: unidade, filial, organização, estabelecimento
- UUS-SN-003: Definição de Sinônimos: O campo user_id da tabela unidades_users é sinônimo de: usuário, conta de acesso, login

## Campos

### Identificação (CP-ID)

- UUS-CP-ID-001: Definição de Campo: O campo id da tabela unidades_users é a chave primária do tipo bigint unsigned auto-increment que identifica unicamente cada vínculo
- UUS-CP-ID-002: Definição de Campo: O campo tenant_id da tabela unidades_users é chave estrangeira do tipo bigint unsigned obrigatória que referencia a unidade
- UUS-CP-ID-003: Definição de Campo: O campo user_id da tabela unidades_users é chave estrangeira do tipo UUID (char 36) obrigatória que referencia o usuário

### Sistema (CP-SY)

- UUS-CP-SY-001: Definição de Campo: O campo created_at da tabela unidades_users é do tipo timestamp nullable que registra quando o vínculo foi criado
- UUS-CP-SY-002: Definição de Campo: O campo updated_at da tabela unidades_users é do tipo timestamp nullable que registra a última atualização do vínculo

## Relacionamentos

- UUS-RL-001: Definição de Relacionamento: A tabela unidades_users se relaciona com a tabela unidades através do campo tenant_id em relacionamento muitos-para-um obrigatório
- UUS-RL-002: Definição de Relacionamento: A tabela unidades_users se relaciona com a tabela users através do campo user_id em relacionamento muitos-para-um obrigatório
- UUS-RL-003: Definição de Relacionamento: A tabela unidades_users estabelece relacionamento muitos-para-muitos entre a tabela users e a tabela unidades
- UUS-RL-004: Definição de Relacionamento: A tabela unidades_users permite que um usuário acesse múltiplas unidades
- UUS-RL-005: Definição de Relacionamento: A tabela unidades_users permite que uma unidade tenha múltiplos usuários autorizados

## Valores possíveis

- UUS-VP-001: Definição de Valores Possível: O campo tenant_id da tabela unidades_users contém valores bigint que devem existir na tabela unidades
- UUS-VP-002: Definição de Valores Possível: O campo user_id da tabela unidades_users contém valores UUID que devem existir na tabela users

## Regras de Negócio

- UUS-RN-001: Definição de Tabela: A tabela unidades_users deve prevenir duplicação de vínculos (mesmo usuário na mesma unidade) através de validação em nível de aplicação ou índice único composto
- UUS-RN-002: Definição de Tabela: A tabela unidades_users permite que usuários administradores acessem múltiplas unidades para gestão centralizada
- UUS-RN-003: Definição de Tabela: A tabela unidades_users controla quais unidades cada usuário pode visualizar e gerenciar
- UUS-RN-004: Definição de Tabela: A tabela unidades_users com 1178 registros para aproximadamente 20 unidades indica média de cerca de 59 usuários por unidade (considerando acessos múltiplos)
- UUS-RN-005: Definição de Tabela: A tabela unidades_users não possui campo de papel/role, sugerindo que permissões são controladas em outro nível (tabela users ou tabela permissoes)
- UUS-RN-006: Definição de Tabela: A tabela unidades_users é essencial para implementação de multi-tenancy com acesso cruzado entre unidades
- UUS-RN-007: Definição de Tabela: A tabela unidades_users permite cenários como: usuário corporativo acessando múltiplas filiais, suporte técnico com acesso global, auditores com visão ampla
- UUS-RN-008: Definição de Tabela: A tabela unidades_users alimenta mecanismos de login, seleção de unidade ativa e filtros de dados baseados em permissões
- UUS-RN-009: Definição de Tabela: A tabela unidades_users deve ter os vínculos revogados quando usuário é desativado ou unidade é excluída (cascade ou validação)
