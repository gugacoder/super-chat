---
entity: candidato_assistido_contatos_emergenciais
type:
  - entity
  - entidade
table_name: candidato_assistido_contatos_emergenciais
related_to:
  - candidato_assistidos
domain: cadastro
tags:
  - candidato
  - assistido
  - contato
  - emergencia
  - relacionamento
  - familia
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table candidato_assistido_contatos_emergenciais

## Descrição Semântica

- CCE-DS-001: Definição de Tabela: A tabela candidato_assistido_contatos_emergenciais tem os campos id, candidato_assistido_id, nome, grau_parentesco, origem_telefone, numero_celular, numero_fixo, created_at, updated_at
- CCE-DS-002: Definição de Tabela: A tabela candidato_assistido_contatos_emergenciais é responsável por armazenar informações de contatos de emergência de candidatos a assistidos
- CCE-DS-003: Definição de Campo: O campo id da tabela candidato_assistido_contatos_emergenciais é a chave primária UUID que identifica unicamente cada contato de emergência
- CCE-DS-004: Definição de Tabela: A tabela candidato_assistido_contatos_emergenciais armazena dados sobre contatos de emergência incluindo nome, grau de parentesco e números de telefone
- CCE-DS-005: Definição de Tabela: A tabela candidato_assistido_contatos_emergenciais possui controles de auditoria via campos created_at e updated_at
- CCE-DS-006: Definição de Tabela: A tabela candidato_assistido_contatos_emergenciais garante unicidade através do campo id (chave primária)
- CCE-DS-007: Definição de Tabela: A tabela candidato_assistido_contatos_emergenciais não possui campo tenant_id direto herdando multi-tenancy através do relacionamento com a tabela candidato_assistidos
- CCE-DS-008: Definição de Tabela: A tabela candidato_assistido_contatos_emergenciais permite múltiplos contatos de emergência para um mesmo candidato através de registros distintos
- CCE-DS-009: Definição de Tabela: A tabela candidato_assistido_contatos_emergenciais possui exclusão em cascata quando o candidato a assistido da tabela candidato_assistidos é removido
- CCE-DS-010: Definição de Tabela: A tabela candidato_assistido_contatos_emergenciais contém informações críticas para situações de emergência durante o processo de candidatura
- CCE-DS-011: Definição de Tabela: A tabela candidato_assistido_contatos_emergenciais exige que pelo menos um número de telefone (celular ou fixo) seja informado
- CCE-DS-012: Definição de Tabela: A tabela candidato_assistido_contatos_emergenciais permite que um candidato a assistido tenha múltiplos contatos de emergência cadastrados
- CCE-DS-013: Definição de Tabela: A tabela candidato_assistido_contatos_emergenciais mantém o código de país padrão como Brasil (55) mas permite alteração para outros países
- CCE-DS-014: Definição de Tabela: A tabela candidato_assistido_contatos_emergenciais armazena informações críticas para situações de emergência envolvendo candidatos a assistidos
- CCE-DS-015: Definição de Tabela: A tabela candidato_assistido_contatos_emergenciais herda isolamento multi-tenant através do relacionamento com a tabela candidato_assistidos

## Sinônimos

- CCE-SN-001: Definição de Sinônimos: A tabela candidato_assistido_contatos_emergenciais é sinônimo de: contato emergencial de candidato assistido, contatos emergenciais de candidatos assistidos, contatos emergenciais de candidatos, referências de emergência de candidatos, pessoas de contato urgente, contatos SOS de candidatos
- CCE-SN-002: Definição de Sinônimos: O campo nome da tabela candidato_assistido_contatos_emergenciais é sinônimo de: nome completo do contato, identificação do responsável emergencial, nome da pessoa de contato
- CCE-SN-003: Definição de Sinônimos: O campo grau_parentesco da tabela candidato_assistido_contatos_emergenciais é sinônimo de: relação familiar, vínculo parental, tipo de parentesco, grau de relacionamento
- CCE-SN-004: Definição de Sinônimos: O campo origem_telefone da tabela candidato_assistido_contatos_emergenciais é sinônimo de: código do país, DDI, discagem direta internacional, prefixo internacional
- CCE-SN-005: Definição de Sinônimos: O campo numero_celular da tabela candidato_assistido_contatos_emergenciais é sinônimo de: telefone móvel, celular, telefone celular, número de WhatsApp
- CCE-SN-006: Definição de Sinônimos: O campo numero_fixo da tabela candidato_assistido_contatos_emergenciais é sinônimo de: telefone residencial, linha fixa, telefone fixo, número residencial
- CCE-SN-007: Definição de Sinônimos: O campo candidato_assistido_id da tabela candidato_assistido_contatos_emergenciais é sinônimo de: ID do candidato, referência do candidato a assistido, identificador do assistido em candidatura

## Campos

### Identificação
- CCE-CP-ID-001: Definição de Campo: O campo id da tabela candidato_assistido_contatos_emergenciais é do tipo char(36) UUID, chave primária, obrigatório, que identifica unicamente cada contato de emergência
- CCE-CP-ID-002: Definição de Campo: O campo candidato_assistido_id da tabela candidato_assistido_contatos_emergenciais é do tipo char(36) UUID, obrigatório, que referencia o candidato a assistido ao qual o contato pertence

### Operacional
- CCE-CP-OP-001: Definição de Campo: O campo nome da tabela candidato_assistido_contatos_emergenciais é do tipo varchar(60), obrigatório, que armazena o nome completo da pessoa de contato emergencial
- CCE-CP-OP-002: Definição de Campo: O campo grau_parentesco da tabela candidato_assistido_contatos_emergenciais é do tipo tinyint, opcional, que indica o nível de parentesco do contato com o candidato a assistido
- CCE-CP-OP-003: Definição de Campo: O campo origem_telefone da tabela candidato_assistido_contatos_emergenciais é do tipo varchar(10), obrigatório, com valor padrão '55', que armazena o código de discagem direta internacional (DDI)
- CCE-CP-OP-004: Definição de Campo: O campo numero_celular da tabela candidato_assistido_contatos_emergenciais é do tipo varchar(20), opcional, que armazena o número de telefone celular do contato emergencial
- CCE-CP-OP-005: Definição de Campo: O campo numero_fixo da tabela candidato_assistido_contatos_emergenciais é do tipo varchar(20), opcional, que armazena o número de telefone fixo do contato emergencial

### Sistema
- CCE-CP-SY-001: Definição de Campo: O campo created_at da tabela candidato_assistido_contatos_emergenciais é do tipo timestamp, opcional, que registra a data e hora de criação do registro
- CCE-CP-SY-002: Definição de Campo: O campo updated_at da tabela candidato_assistido_contatos_emergenciais é do tipo timestamp, opcional, que registra a data e hora da última atualização do registro

## Relacionamentos

- CCE-RL-001: Definição de Relacionamento: A tabela candidato_assistido_contatos_emergenciais se relaciona com a tabela candidato_assistidos através do campo candidato_assistido_id identificando o candidato a assistido
- CCE-RL-002: Definição de Relacionamento: A tabela candidato_assistido_contatos_emergenciais possui constraint de chave estrangeira fk_candidato_assistido_contatos_emergenciais com foreign key para a tabela candidato_assistidos(id)
- CCE-RL-003: Definição de Relacionamento: A tabela candidato_assistido_contatos_emergenciais implementa exclusão em cascata (ON DELETE CASCADE) quando o candidato_assistido da tabela candidato_assistidos é removido
- CCE-RL-004: Definição de Relacionamento: A tabela candidato_assistido_contatos_emergenciais implementa atualização em cascata (ON UPDATE CASCADE) quando o campo id da tabela candidato_assistidos é alterado

## Valores possíveis

- CCE-VP-001: Definição de Valores Possível: O campo origem_telefone da tabela candidato_assistido_contatos_emergenciais usa como padrão o valor '55' representando o código do Brasil
- CCE-VP-002: Definição de Valores Possível: O campo grau_parentesco da tabela candidato_assistido_contatos_emergenciais pode ter valores numéricos indicando diferentes níveis de parentesco
- CCE-VP-003: Definição de Valores Possível: O campo nome da tabela candidato_assistido_contatos_emergenciais aceita até 60 caracteres para o nome completo do contato
- CCE-VP-004: Definição de Valores Possível: O campo numero_celular da tabela candidato_assistido_contatos_emergenciais aceita até 20 caracteres para o número de telefone
- CCE-VP-005: Definição de Valores Possível: O campo numero_fixo da tabela candidato_assistido_contatos_emergenciais aceita até 20 caracteres para o número de telefone
