---
entity: candidato_assistido_comunicacaos
type:
  - entity
  - entidade
table_name: candidato_assistido_comunicacaos
related_to:
  - candidato_assistidos
domain: cadastro
tags:
  - candidatos
  - comunicacao
  - whatsapp
  - contato
  - admissao
  - intake
  - familiares
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table candidato_assistido_comunicacaos

## Descrição Semântica

- CAC-DS-001: Definição de Tabela: A tabela candidato_assistido_comunicacaos tem os campos id, candidato_assistido_id, nome, whatsapp, origem_telefone, created_at, updated_at
- CAC-DS-002: Definição de Tabela: A tabela candidato_assistido_comunicacaos é responsável por armazenar contatos de WhatsApp de familiares ou responsáveis de candidatos a assistidos durante processo de admissão
- CAC-DS-003: Definição de Tabela: A tabela candidato_assistido_comunicacaos possui chave primária UUID representada pelo campo id
- CAC-DS-004: Definição de Tabela: A tabela candidato_assistido_comunicacaos armazena dados sobre nome do contato, número de WhatsApp, código de país (DDI) e vinculação ao candidato a assistido
- CAC-DS-005: Definição de Tabela: A tabela candidato_assistido_comunicacaos possui controles de auditoria via campos created_at e updated_at
- CAC-DS-006: Definição de Tabela: A tabela candidato_assistido_comunicacaos garante unicidade através do campo id (chave primária)
- CAC-DS-007: Definição de Tabela: A tabela candidato_assistido_comunicacaos não possui campo tenant_id direto herdando multi-tenancy através do relacionamento com candidato_assistidos
- CAC-DS-008: Definição de Tabela: A tabela candidato_assistido_comunicacaos permite múltiplos contatos por candidato através de registros distintos
- CAC-DS-009: Definição de Tabela: A tabela candidato_assistido_comunicacaos é parte do processo de intake coletando informações de contato durante avaliação inicial
- CAC-DS-010: Definição de Tabela: A tabela candidato_assistido_comunicacaos permite cadastro de múltiplos contatos de WhatsApp para um mesmo candidato a assistido
- CAC-DS-011: Definição de Tabela: A tabela candidato_assistido_comunicacaos exclui e atualiza automaticamente contatos quando candidato é removido ou atualizado através de CASCADE
- CAC-DS-012: Definição de Tabela: A tabela candidato_assistido_comunicacaos é utilizada durante processo de intake para comunicação inicial com familiares
- CAC-DS-013: Definição de Tabela: A tabela candidato_assistido_comunicacaos armazena contatos temporários que podem ser migrados para assistido_comunicacao após admissão
- CAC-DS-014: Definição de Tabela: A tabela candidato_assistido_comunicacaos difere de assistido_comunicacao por ser específica para candidatos ainda não admitidos
- CAC-DS-015: Definição de Tabela: A tabela candidato_assistido_comunicacaos herda isolamento multi-tenant através do relacionamento com candidato_assistidos
- CAC-DS-016: Definição de Tabela: A tabela candidato_assistido_comunicacaos é parte do funil de admissão coletando dados de contato para follow-up comercial
- CAC-DS-017: Definição de Tabela: A tabela candidato_assistido_comunicacaos permite comunicação proativa com familiares durante processo de decisão de admissão

## Sinônimos

- CAC-SN-001: Definição de Sinônimos: A tabela candidato_assistido_comunicacaos é sinônimo de: comunicação de candidato assistido, comunicações de candidatos assistidos, contatos de candidatos, canais de comunicação prospectivos, responsáveis para contato inicial
- CAC-SN-002: Definição de Sinônimos: O campo nome da tabela candidato_assistido_comunicacaos é sinônimo de: nome do contato, responsável, familiar, pessoa para notificar
- CAC-SN-003: Definição de Sinônimos: O campo whatsapp da tabela candidato_assistido_comunicacaos é sinônimo de: número do WhatsApp, telefone, celular, contato
- CAC-SN-004: Definição de Sinônimos: O campo origem_telefone da tabela candidato_assistido_comunicacaos é sinônimo de: DDI, código do país, prefixo internacional
- CAC-SN-005: Definição de Sinônimos: O campo candidato_assistido_id da tabela candidato_assistido_comunicacaos é sinônimo de: candidato, prospecto, potencial assistido

## Campos

### Identificação
- CAC-CP-ID-001: Definição de Campo: O campo id da tabela candidato_assistido_comunicacaos é a chave primária do tipo char(36) UUID que identifica unicamente cada contato de candidato
- CAC-CP-ID-002: Definição de Campo: O campo candidato_assistido_id da tabela candidato_assistido_comunicacaos é chave estrangeira char(36) UUID obrigatória que referencia o candidato em candidato_assistidos(id)

### Operacional
- CAC-CP-OP-001: Definição de Campo: O campo nome da tabela candidato_assistido_comunicacaos é varchar(60) obrigatório que armazena o nome do contato responsável
- CAC-CP-OP-002: Definição de Campo: O campo whatsapp da tabela candidato_assistido_comunicacaos é varchar(191) obrigatório que registra o número de WhatsApp para comunicação
- CAC-CP-OP-003: Definição de Campo: O campo origem_telefone da tabela candidato_assistido_comunicacaos é varchar(191) obrigatório que indica o código internacional do país (DDI)

### Sistema
- CAC-CP-SY-001: Definição de Campo: O campo created_at da tabela candidato_assistido_comunicacaos é timestamp opcional que registra a data e hora de criação do registro
- CAC-CP-SY-002: Definição de Campo: O campo updated_at da tabela candidato_assistido_comunicacaos é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- CAC-RL-001: Definição de Relacionamento: A tabela candidato_assistido_comunicacaos se relaciona com candidato_assistidos através do campo candidato_assistido_id identificando o candidato a assistido
- CAC-RL-002: Definição de Relacionamento: A tabela candidato_assistido_comunicacaos possui índice candidato_assistido_comunicacaos_candidato_assistido_id_foreign para otimizar consultas por candidato
- CAC-RL-003: Definição de Relacionamento: A tabela candidato_assistido_comunicacaos possui constraint candidato_assistido_comunicacaos_candidato_assistido_id_foreign com foreign key para candidato_assistidos(id) e ON DELETE CASCADE e ON UPDATE CASCADE

## Valores possíveis

- CAC-VP-001: Definição de Valores Possível: O campo origem_telefone da tabela candidato_assistido_comunicacaos pode ter valores como: "55" (Brasil), "1" (EUA/Canadá), "351" (Portugal), "54" (Argentina), "56" (Chile)
- CAC-VP-002: Definição de Valores Possível: O campo whatsapp da tabela candidato_assistido_comunicacaos aceita até 191 caracteres com números no formato brasileiro (11 dígitos) ou internacional variando conforme origem_telefone
- CAC-VP-003: Definição de Valores Possível: O campo nome da tabela candidato_assistido_comunicacaos aceita até 60 caracteres com nomes completos como: "Maria Silva Santos", "João Pereira Oliveira"
