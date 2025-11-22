---
entity: residentes
type:
  - entity
  - entidade
table_name: residentes
related_to:
  - candidato_contratantes
domain: comercial
tags:
  - comercial
  - residentes
  - candidato_contratante
  - moradores
  - proposta
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table residentes

## Descrição Semântica

- RES-DS-001: A tabela residentes é responsável por armazenar informações sobre moradores/residentes no local onde será prestado o serviço de cuidado
- RES-DS-002: A tabela residentes possui chave primária UUID representada pelo campo id
- RES-DS-003: A tabela residentes armazena dados básicos sobre nome, idade e vínculo com candidato contratante
- RES-DS-004: A tabela residentes possui controles de auditoria via campos created_at e updated_at
- RES-DS-005: A tabela residentes garante unicidade através do campo id (chave primária)
- RES-DS-006: A tabela residentes mantém informações sobre pessoas que moram no mesmo ambiente onde o cuidado será prestado
- RES-DS-007: A tabela residentes é utilizada durante o processo de proposta para entender a composição familiar/residencial
- RES-DS-008: A tabela residentes permite identificar quantas pessoas moram na residência do candidato a contratante
- RES-DS-009: A tabela residentes difere de assistidos pois registra moradores em geral não necessariamente quem receberá o cuidado

## Sinônimos

- RES-SN-001: A tabela residentes é sinônimo de: residente, moradores, co-residentes, habitantes da residência, membros do domicílio
- RES-SN-002: O campo nome é sinônimo de: nome do morador, identificação do residente, nome do co-habitante
- RES-SN-003: O campo idade é sinônimo de: faixa etária, anos de idade, tempo de vida
- RES-SN-004: O campo candidato_contratante_id é sinônimo de: referência ao candidato, identificador do contratante, vínculo com proposta

## Campos

### Identificação (CP-ID)

- RES-CP-ID-001: O campo id da tabela residentes é a chave primária UUID do tipo char(36)
- RES-CP-ID-002: O campo candidato_contratante_id da tabela residentes é uma chave estrangeira UUID obrigatória do tipo char(36) que referencia a tabela candidato_contratantes

### Dados Pessoais (CP-PS)

- RES-CP-PS-001: O campo nome da tabela residentes é um campo varchar(100) obrigatório que armazena o nome do residente
- RES-CP-PS-002: O campo idade da tabela residentes é um campo varchar(20) obrigatório que armazena a idade ou faixa etária do residente

### Sistema (CP-SY)

- RES-CP-SY-001: O campo created_at da tabela residentes é um timestamp que registra a data e hora de criação do registro
- RES-CP-SY-002: O campo updated_at da tabela residentes é um timestamp que registra a data e hora da última atualização

## Relacionamentos

- RES-RL-001: A tabela residentes se relaciona com candidato_contratantes através do campo candidato_contratante_id
- RES-RL-002: A tabela residentes permite registrar múltiplos moradores para um mesmo candidato contratante
- RES-RL-003: A tabela residentes complementa as informações de candidato_contratantes para entender o contexto residencial

## Valores possíveis

- RES-VP-001: O campo idade da tabela residentes pode conter valores como: "5 anos", "18", "65", "0-5 anos", "adulto", etc.

## Regras de Negócio

- RES-RN-001: A tabela residentes permite registrar informações sobre pessoas que moram no mesmo local onde será prestado o cuidado
- RES-RN-002: Registros da tabela residentes devem sempre referenciar um candidato_contratante válido
- RES-RN-003: A tabela residentes não possui controles de soft delete
- RES-RN-004: O campo idade é armazenado como varchar para permitir flexibilidade (idade exata, faixa etária, descrição)
- RES-RN-005: Múltiplos residentes podem ser registrados para o mesmo candidato_contratante
- RES-RN-006: As informações de residentes são coletadas durante o processo comercial/proposta para avaliar adequação do serviço
- RES-RN-007: Conhecer os residentes ajuda a entender o ambiente de trabalho e possíveis interações durante o atendimento
- RES-RN-008: A tabela residentes difere de assistidos, pois registra moradores em geral, não necessariamente quem receberá o cuidado
