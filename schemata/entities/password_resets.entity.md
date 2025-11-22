---
entity: password_resets
type:
  - entity
  - entidade
table_name: password_resets
related_to:
  - users
domain: autenticacao
tags:
  - autenticacao
  - seguranca
  - recuperacao_senha
  - tokens
  - reset_password
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table password_resets

## Descrição Semântica

- PWR-DS-001: Definição de Tabela: A tabela password_resets tem os campos email, token, created_at
- PWR-DS-002: Definição de Tabela: A tabela password_resets é responsável por armazenar tokens temporários para recuperação de senha
- PWR-DS-003: Definição de Tabela: A tabela password_resets não possui chave primária, utilizando apenas índice no campo email
- PWR-DS-004: Definição de Tabela: A tabela password_resets armazena dados sobre solicitações de redefinição de senha incluindo email, token e timestamp
- PWR-DS-005: Definição de Tabela: A tabela password_resets possui controle temporal através do campo created_at para expiração de tokens
- PWR-DS-006: Definição de Tabela: A tabela password_resets mantém informações temporárias que devem ser removidas após uso ou expiração
- PWR-DS-007: Definição de Tabela: A tabela password_resets segue o padrão Laravel para recuperação de senha
- PWR-DS-008: Definição de Tabela: A tabela password_resets atualmente não possui registros no sistema
- PWR-DS-009: Definição de Tabela: A tabela password_resets armazena temporariamente solicitações de redefinição de senha até serem utilizadas ou expirarem
- PWR-DS-010: Definição de Tabela: Quando um usuário solicita redefinição de senha na tabela password_resets, um novo registro é criado com email e token gerado
- PWR-DS-011: Definição de Campo: O campo token da tabela password_resets deve ser enviado ao email do usuário através de link único para validação da solicitação
- PWR-DS-012: Definição de Campo: O campo token da tabela password_resets normalmente expira após período definido (ex: 60 minutos) baseado no campo created_at
- PWR-DS-013: Definição de Tabela: Após uso bem-sucedido do token para redefinir senha na tabela password_resets, o registro deve ser removido da tabela
- PWR-DS-014: Definição de Tabela: Tokens expirados da tabela password_resets devem ser removidos periodicamente através de job de limpeza
- PWR-DS-015: Definição de Tabela: Múltiplas solicitações para o mesmo email na tabela password_resets podem gerar múltiplos tokens, sendo válido apenas o mais recente
- PWR-DS-016: Definição de Campo: O campo email da tabela password_resets é indexado para permitir busca rápida durante validação do token
- PWR-DS-017: Definição de Tabela: A ausência de chave primária na tabela password_resets permite múltiplas solicitações para o mesmo email sem conflitos
- PWR-DS-018: Definição de Tabela: O processo completo de redefinição na tabela password_resets envolve: criação do registro → envio do email → validação do token → atualização da senha → remoção do registro
- PWR-DS-019: Definição de Tabela: A segurança da tabela password_resets é garantida através de tokens criptografados e limitação temporal de validade

## Sinônimos

- PWR-SN-001: Definição de Sinônimos: A tabela password_resets é sinônimo de: redefinição de senha, redefinições de senha, recuperação de acesso, reset de senha, tokens de recuperação
- PWR-SN-002: Definição de Sinônimos: O campo email da tabela password_resets é sinônimo de: endereço eletrônico, e-mail do usuário, identificação
- PWR-SN-003: Definição de Sinônimos: O campo token da tabela password_resets é sinônimo de: código de verificação, chave de reset, hash de recuperação

## Campos

### Identificação

- PWR-CP-CT-001: Definição de Campo: O campo email da tabela password_resets é do tipo varchar(191), obrigatório e indexado, e armazena o endereço de email do usuário que solicitou a redefinição de senha

### Controle de Segurança

- PWR-CP-OP-001: Definição de Campo: O campo token da tabela password_resets é do tipo varchar(191), obrigatório, e armazena o token criptografado gerado para validar a solicitação de redefinição de senha

### Sistema

- PWR-CP-SY-001: Definição de Campo: O campo created_at da tabela password_resets é do tipo timestamp e registra a data e hora em que a solicitação de redefinição foi criada

## Relacionamentos

- PWR-RL-001: Definição de Relacionamento: A tabela password_resets se relaciona conceitualmente com users através do campo email para identificar o usuário solicitante
- PWR-RL-002: Definição de Relacionamento: A tabela password_resets possui índice password_resets_email_index para otimizar buscas por email

## Valores possíveis

- PWR-VP-001: Definição de Valores Possível: O campo email da tabela password_resets contém endereços de email válidos de usuários que solicitaram redefinição de senha
- PWR-VP-002: Definição de Valores Possível: O campo token da tabela password_resets contém strings criptografadas geradas pelo sistema, normalmente hashes únicos
- PWR-VP-003: Definição de Valores Possível: O campo created_at da tabela password_resets é usado para calcular expiração do token, tipicamente válido por tempo limitado (ex: 1 hora)
