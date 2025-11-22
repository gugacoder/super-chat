---
entity: config_treinamento
type:
  - entity
  - entidade
domain: configuracao_recursos_humanos
table_name: config_treinamento
related_to:
  - unidades
tags:
  - configuracao
  - treinamento
  - capacitacao
  - recursos_humanos
  - localizacao
  - onboarding
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table config_treinamento

## Descrição Semântica

- CTR-DS-001: Definição de Tabela: A tabela config_treinamento tem os campos id, tenant_id, local, endereco, informacao, created_at, updated_at
- CTR-DS-002: Definição de Tabela: A tabela config_treinamento é responsável por armazenar as configurações de locais onde treinamentos são realizados
- CTR-DS-003: Definição de Tabela: A tabela config_treinamento possui chave primária UUID representada pelo campo id
- CTR-DS-004: Definição de Tabela: A tabela config_treinamento armazena dados sobre locais de treinamento, endereços completos e informações complementares
- CTR-DS-005: Definição de Tabela: A tabela config_treinamento possui controles de auditoria via campos created_at e updated_at
- CTR-DS-006: Definição de Tabela: A tabela config_treinamento garante unicidade através do campo id como chave primária
- CTR-DS-007: Definição de Tabela: A tabela config_treinamento suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- CTR-DS-008: Definição de Tabela: A tabela config_treinamento permite definir múltiplos locais de treinamento por unidade
- CTR-DS-009: Definição de Tabela: A tabela config_treinamento mantém informações operacionais sobre os locais onde treinamentos de funcionários são conduzidos
- CTR-DS-010: Definição de Tabela: A tabela config_treinamento é utilizada para orientar funcionários e candidatos sobre locais de capacitação e treinamento
- CTR-DS-011: Definição de Tabela: A tabela config_treinamento facilita automação de comunicação com participantes fornecendo informações de locais e orientações de acesso
- CTR-DS-012: Definição de Tabela: A tabela config_treinamento é essencial para processos de onboarding e capacitação contínua de cuidadores
- CTR-DS-013: Definição de Campo: O campo local da tabela config_treinamento é varchar(150) obrigatório que armazena o nome ou identificação do local onde os treinamentos são realizados
- CTR-DS-014: Definição de Campo: O campo endereco da tabela config_treinamento é varchar(150) obrigatório que armazena o endereço completo do local de treinamento incluindo rua, número e complemento
- CTR-DS-015: Definição de Campo: O campo informacao da tabela config_treinamento é varchar(150) opcional que armazena informações complementares sobre o local como andar, sala, bloco ou outras observações relevantes

## Sinônimos

- CTR-SN-001: Definição de Sinônimos: A tabela config_treinamento é sinônimo de: configuração de treinamento, configurações de treinamento, locais de capacitação, endereços de treinamento, salas de treinamento
- CTR-SN-002: Definição de Sinônimos: O campo local da tabela config_treinamento é sinônimo de: nome do local, identificação do local, denominação do espaço
- CTR-SN-003: Definição de Sinônimos: O campo endereco da tabela config_treinamento é sinônimo de: endereço completo, localização física, endereço do local
- CTR-SN-004: Definição de Sinônimos: O campo informacao da tabela config_treinamento é sinônimo de: informações complementares, observações, detalhes adicionais, notas

## Campos

### Identificação

- CTR-CP-ID-001: Definição de Campo: O campo id da tabela config_treinamento é a chave primária do tipo char(36) UUID que identifica unicamente cada configuração de local de treinamento
- CTR-CP-ID-002: Definição de Campo: O campo tenant_id da tabela config_treinamento é chave estrangeira bigint unsigned obrigatória que identifica a unidade à qual a configuração pertence

### Operacional

- CTR-CP-OP-001: Definição de Campo: O campo local da tabela config_treinamento é varchar(150) obrigatório que armazena o nome ou identificação do local onde os treinamentos são realizados
- CTR-CP-OP-002: Definição de Campo: O campo endereco da tabela config_treinamento é varchar(150) obrigatório que armazena o endereço completo do local de treinamento incluindo rua, número e complemento
- CTR-CP-OP-003: Definição de Campo: O campo informacao da tabela config_treinamento é varchar(150) opcional que armazena informações complementares sobre o local como andar, sala, bloco ou outras observações relevantes

### Sistema

- CTR-CP-SY-001: Definição de Campo: O campo tenant_id da tabela config_treinamento é a referência à unidade para isolamento multi-tenant **[MULTI-TENANCY]**
- CTR-CP-SY-002: Definição de Campo: O campo created_at da tabela config_treinamento é timestamp opcional que registra a data e hora de criação do registro
- CTR-CP-SY-003: Definição de Campo: O campo updated_at da tabela config_treinamento é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- CTR-RL-001: Definição de Relacionamento: A tabela config_treinamento se relaciona com unidades através do campo tenant_id estabelecendo uma relação N:1 onde múltiplas configurações podem pertencer a uma unidade
- CTR-RL-002: Definição de Relacionamento: A tabela config_treinamento possui índice config_treinamento_tenant_id_foreign para otimizar consultas por unidade
- CTR-RL-003: Definição de Relacionamento: A tabela config_treinamento possui constraint config_treinamento_tenant_id_foreign que garante a integridade referencial com a tabela unidades

## Valores possíveis

- CTR-VP-001: Definição de Valores Possível: O campo local da tabela config_treinamento pode conter valores como: "cia cuidadores", "Edifício North Office Tower 7º Andar", "Cia cuidadores Curitiba", "UNIDADE CAMPINAS"
- CTR-VP-002: Definição de Valores Possível: O campo endereco da tabela config_treinamento pode conter endereços completos como: "Avenida Pedroso de Morais,240 cj 52", "Rua José Debieux, 35, sala 73", "Av. Visconde Guarapuava - 2764 - sala 312"
- CTR-VP-003: Definição de Valores Possível: O campo informacao da tabela config_treinamento pode conter valores como: indicação de data ("02/08"), nome da unidade ("Cia Cuidadores Santana"), ou detalhes do local ("7º ANDAR - SALA 702"), ou ser NULL quando não há informações adicionais
