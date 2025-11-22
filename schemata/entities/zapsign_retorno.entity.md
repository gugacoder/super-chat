---
entity: zapsign_retorno
type:
  - entity
  - entidade
domain: integracao
table_name: zapsign_retorno
related_to:
  - contratos
  - funcionarios
tags:
  - zapsign
  - assinatura
  - digital
  - integracao
  - webhook
created_at: 2025-11-17
modified_at: 2025-11-17
---

# Table zapsign_retorno

## Descrição Semântica

- ZAP-DS-001: Definição de Tabela: A tabela zapsign_retorno tem os campos token_doc, token_signer, id_signer, qual_rotina, created_at, updated_at
- ZAP-DS-002: Definição de Tabela: A tabela zapsign_retorno é responsável por armazenar retornos de callbacks da integração com ZapSign para assinaturas digitais
- ZAP-DS-003: Definição de Campo: O campo token_doc da tabela zapsign_retorno é a chave primária representando o token do documento
- ZAP-DS-004: Definição de Tabela: A tabela zapsign_retorno armazena dados sobre tokens de documentos, assinantes, rotinas e identificadores
- ZAP-DS-005: Definição de Tabela: A tabela zapsign_retorno possui controles de auditoria via campos created_at e updated_at
- ZAP-DS-006: Definição de Tabela: A tabela zapsign_retorno garante unicidade através do campo token_doc (chave primária)
- ZAP-DS-007: Definição de Tabela: A tabela zapsign_retorno funciona como mapeamento entre documentos ZapSign e entidades do sistema
- ZAP-DS-008: Definição de Tabela: A tabela zapsign_retorno permite rastreamento de processos de assinatura digital
- ZAP-DS-009: Definição de Tabela: A tabela zapsign_retorno vincula rotinas do sistema com documentos enviados para assinatura
- ZAP-DS-010: Definição de Tabela: A tabela zapsign_retorno facilita processamento de callbacks da API ZapSign

## Sinônimos

- ZAP-SN-001: Definição de Sinônimos: A tabela zapsign_retorno é sinônimo de: retorno zapsign, retornos ZapSign, callbacks de assinatura, integrações de assinatura digital
- ZAP-SN-002: Definição de Sinônimos: O campo token_doc da tabela zapsign_retorno é sinônimo de: token do documento, identificador do documento ZapSign, doc token
- ZAP-SN-003: Definição de Sinônimos: O campo token_signer da tabela zapsign_retorno é sinônimo de: token do assinante, identificador do signatário, signer token
- ZAP-SN-004: Definição de Sinônimos: O campo qual_rotina da tabela zapsign_retorno é sinônimo de: tipo de rotina, processo, fluxo de trabalho, workflow
- ZAP-SN-005: Definição de Sinônimos: O campo id_signer da tabela zapsign_retorno é sinônimo de: ID do assinante, identificador interno do signatário, referência do assinante

## Campos

### Identificação
- ZAP-CP-ID-001: Definição de Campo: O campo token_doc da tabela zapsign_retorno é a chave primária do tipo varchar(60) que armazena o token único do documento fornecido pelo ZapSign
- ZAP-CP-ID-002: Definição de Campo: O campo token_signer da tabela zapsign_retorno é varchar(60) obrigatório que armazena o token único do assinante fornecido pelo ZapSign
- ZAP-CP-ID-003: Definição de Campo: O campo id_signer da tabela zapsign_retorno é char(36) UUID obrigatório que referencia o identificador interno do assinante no sistema

### Integração
- ZAP-CP-IN-001: Definição de Campo: O campo qual_rotina da tabela zapsign_retorno é varchar(100) obrigatório que identifica qual rotina ou processo do sistema originou o documento

### Sistema
- ZAP-CP-SY-001: Definição de Campo: O campo created_at da tabela zapsign_retorno é timestamp opcional que registra a data e hora de criação do registro
- ZAP-CP-SY-002: Definição de Campo: O campo updated_at da tabela zapsign_retorno é timestamp opcional que registra a data e hora da última atualização

## Relacionamentos

- ZAP-RL-001: Definição de Relacionamento: A tabela zapsign_retorno se relaciona logicamente com a tabela funcionarios através do campo id_signer quando são assinantes de documentos
- ZAP-RL-002: Definição de Relacionamento: A tabela zapsign_retorno se relaciona logicamente com a tabela contratos quando qual_rotina refere-se a processos contratuais
- ZAP-RL-003: Definição de Relacionamento: A tabela zapsign_retorno não possui chaves estrangeiras explícitas permitindo flexibilidade na integração
- ZAP-RL-004: Definição de Relacionamento: A tabela zapsign_retorno funciona como tabela de mapeamento entre sistema externo (ZapSign) e sistema interno

## Valores possíveis

- ZAP-VP-001: Definição de Valores Possível: O campo token_doc da tabela zapsign_retorno contém tokens alfanuméricos únicos fornecidos pela API ZapSign
- ZAP-VP-002: Definição de Valores Possível: O campo token_signer da tabela zapsign_retorno contém tokens alfanuméricos únicos para cada assinante
- ZAP-VP-003: Definição de Valores Possível: O campo qual_rotina da tabela zapsign_retorno pode conter valores como: contrato_admissao, termo_rescisao, acordo_confidencialidade
- ZAP-VP-004: Definição de Valores Possível: O campo id_signer da tabela zapsign_retorno contém UUIDs referenciando entidades internas do sistema
- ZAP-VP-005: Definição de Valores Possível: O campo token_doc da tabela zapsign_retorno aceita até 60 caracteres conforme padrão da API ZapSign
