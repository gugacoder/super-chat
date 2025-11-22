---
entity: processo_admissional
type:
  - entity
  - entidade
table_name: processo_admissional
related_to:
  - funcionarios
domain: recursos_humanos
tags:
  - onboarding
  - contratacao
  - funcionarios
  - checklist
  - recursos_humanos
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table processo_admissional

## Descrição Semântica

- PAD-DS-001: A tabela processo_admissional é responsável por gerenciar o checklist completo do processo de admissão de novos funcionários
- PAD-DS-002: A tabela processo_admissional possui chave primária UUID representada pelo campo id
- PAD-DS-003: A tabela processo_admissional armazena dados sobre 15 etapas do processo admissional desde comunicação inicial até finalização contábil
- PAD-DS-004: A tabela processo_admissional possui controles de auditoria via campos created_at e updated_at
- PAD-DS-005: A tabela processo_admissional garante unicidade através do campo id
- PAD-DS-006: A tabela processo_admissional não possui suporte a multi-tenancy explícito
- PAD-DS-007: A tabela processo_admissional rastreia candidato aprovado e funcionário criado através de campos separados
- PAD-DS-008: A tabela processo_admissional permite registrar motivo e observações de finalização do processo

## Sinônimos

- PAD-SN-001: A tabela processo_admissional é sinônimo de: processo admissional, processos admissionais, onboarding, integração de funcionário, checklist de admissão, processo de contratação
- PAD-SN-002: O campo candidato_id da tabela processo_admissional é sinônimo de: candidato aprovado, futuro funcionário, contratado
- PAD-SN-003: O campo funcionario_id da tabela processo_admissional é sinônimo de: colaborador criado, empregado registrado
- PAD-SN-004: O campo finalizado da tabela processo_admissional é sinônimo de: processo concluído, admissão completa, integração finalizada

## Campos

### Identificação

- PAD-CP-ID-001: O campo id da tabela processo_admissional é a chave primária char(36) UUID que identifica unicamente cada processo admissional
- PAD-CP-ID-002: O campo candidato_id da tabela processo_admissional é char(36) UUID obrigatório que referencia o candidato aprovado
- PAD-CP-ID-003: O campo funcionario_id da tabela processo_admissional é char(36) UUID opcional que referencia o funcionário criado após admissão

### Operacional

- PAD-CP-OP-001: O campo comunicar da tabela processo_admissional é tinyint opcional que indica se o candidato foi comunicado sobre aprovação
- PAD-CP-OP-002: O campo cadastro da tabela processo_admissional é tinyint opcional que indica se o cadastro do funcionário foi realizado
- PAD-CP-OP-003: O campo solicitar_documentos_admissao da tabela processo_admissional é tinyint opcional que indica se os documentos foram solicitados
- PAD-CP-OP-004: O campo agendar_exame_admissional da tabela processo_admissional é tinyint opcional que indica se o exame admissional foi agendado
- PAD-CP-OP-005: O campo agendar_treinamento_onborading da tabela processo_admissional é tinyint opcional que indica se o treinamento foi agendado
- PAD-CP-OP-006: O campo finalizado da tabela processo_admissional é tinyint opcional que indica se o processo foi finalizado
- PAD-CP-OP-007: O campo motivo_finalizado da tabela processo_admissional é tinyint opcional que categoriza o motivo da finalização
- PAD-CP-OP-008: O campo dupla_checagem da tabela processo_admissional é text opcional que armazena informações da dupla checagem
- PAD-CP-OP-009: O campo observacao_finalizado da tabela processo_admissional é text opcional que armazena observações sobre a finalização

### Sistema

- PAD-CP-SY-001: O campo created_at da tabela processo_admissional é timestamp opcional que registra quando o processo foi iniciado
- PAD-CP-SY-002: O campo updated_at da tabela processo_admissional é timestamp opcional que registra a última atualização

## Relacionamentos

- PAD-RL-001: A tabela processo_admissional se relaciona implicitamente com candidatos através do campo candidato_id
- PAD-RL-002: A tabela processo_admissional se relaciona implicitamente com funcionarios através do campo funcionario_id

## Valores possíveis

- PAD-VP-001: Todos os campos de checklist podem ter valores: 1 (concluído), 0 (pendente), NULL (não iniciado)
- PAD-VP-002: O campo motivo_finalizado da tabela processo_admissional pode ter valores como: 1 (admissão completa), 2 (desistência), 3 (reprovação), 4 (cancelamento)

## Regras de Negócio

- PAD-RN-001: A tabela processo_admissional gerencia 15 etapas distintas do processo de admissão de funcionários
- PAD-RN-002: A tabela processo_admissional vincula candidato aprovado ao funcionário criado através de campos separados
- PAD-RN-003: A tabela processo_admissional permite rastreamento granular de cada etapa através de campos booleanos individuais
- PAD-RN-004: A tabela processo_admissional registra motivo e observações quando o processo é finalizado
- PAD-RN-005: A tabela processo_admissional possui dupla checagem para garantir qualidade do processo
- PAD-RN-006: A tabela processo_admissional é fundamental para compliance trabalhista e gestão de recursos humanos
- PAD-RN-007: A tabela processo_admissional garante que todas as etapas legais e operacionais sejam cumpridas
