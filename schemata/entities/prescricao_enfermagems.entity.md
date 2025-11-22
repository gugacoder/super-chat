---
entity: prescricao_enfermagems
type:
  - entity
  - entidade
table_name: prescricao_enfermagems
related_to:
  - assistidos
  - unidades
domain: documentacao_cuidados
tags:
  - prescricao
  - enfermagem
  - cuidados
  - procedimentos
  - assistidos
  - saude
  - multi_tenancy
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table prescricao_enfermagems

## Descrição Semântica

- PRE-DS-001: A tabela prescricao_enfermagems é responsável por armazenar prescrições de cuidados e procedimentos de enfermagem dos assistidos
- PRE-DS-002: A tabela prescricao_enfermagems possui chave primária UUID representada pelo campo id
- PRE-DS-003: A tabela prescricao_enfermagems armazena dados sobre tipo de procedimento, horários de realização, frequência e observações
- PRE-DS-004: A tabela prescricao_enfermagems possui controles de auditoria via campos created_at e updated_at
- PRE-DS-005: A tabela prescricao_enfermagems garante unicidade através do campo id
- PRE-DS-006: A tabela prescricao_enfermagems suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- PRE-DS-007: A tabela prescricao_enfermagems mantém informações essenciais para execução de cuidados de enfermagem prescritos
- PRE-DS-008: A tabela prescricao_enfermagems é automaticamente excluída quando o assistido associado é removido (CASCADE)

## Sinônimos

- PRE-SN-001: A tabela prescricao_enfermagems é sinônimo de: prescrição de enfermagem, prescrições de enfermagem, cuidados prescritos, procedimentos de enfermagem, plano de cuidados, orientações de enfermagem
- PRE-SN-002: O campo tipo da tabela prescricao_enfermagems é sinônimo de: tipo de procedimento, cuidado prescrito, atividade de enfermagem, intervenção
- PRE-SN-003: O campo horario da tabela prescricao_enfermagems é sinônimo de: horários de execução, momentos de realização, cronograma de cuidados
- PRE-SN-004: O campo frequencia da tabela prescricao_enfermagems é sinônimo de: periodicidade, recorrência, intervalo de execução, regularidade

## Campos

### Identificação

- PRE-CP-ID-001: O campo id da tabela prescricao_enfermagems é a chave primária char(36) UUID que identifica unicamente cada prescrição de enfermagem
- PRE-CP-ID-002: O campo assistido_id da tabela prescricao_enfermagems é chave estrangeira char(36) UUID obrigatória que referencia o assistido em assistidos(id)
- PRE-CP-ID-003: O campo tenant_id da tabela prescricao_enfermagems é chave estrangeira bigint unsigned obrigatória que referencia a unidade em unidades(id) **[MULTI-TENANCY]**

### Operacional

- PRE-CP-OP-001: O campo tipo da tabela prescricao_enfermagems é varchar(100) obrigatório que armazena o tipo ou descrição do procedimento de enfermagem
- PRE-CP-OP-002: O campo horario da tabela prescricao_enfermagems é varchar(30) opcional que armazena os horários de execução do procedimento
- PRE-CP-OP-003: O campo frequencia da tabela prescricao_enfermagems é varchar(50) opcional que define a periodicidade de execução do procedimento
- PRE-CP-OP-004: O campo observacao da tabela prescricao_enfermagems é text opcional que armazena orientações adicionais, técnicas específicas ou cuidados especiais

### Sistema

- PRE-CP-SY-001: O campo created_at da tabela prescricao_enfermagems é timestamp opcional que registra quando a prescrição foi criada
- PRE-CP-SY-002: O campo updated_at da tabela prescricao_enfermagems é timestamp opcional que registra a última atualização da prescrição

## Relacionamentos

- PRE-RL-001: A tabela prescricao_enfermagems se relaciona com assistidos através do campo assistido_id com ON DELETE CASCADE identificando o paciente que recebe os cuidados
- PRE-RL-002: A tabela prescricao_enfermagems se relaciona com unidades através do campo tenant_id para isolamento multi-tenant
- PRE-RL-003: A tabela prescricao_enfermagems permite múltiplas prescrições para um mesmo assistido através de relacionamento um-para-muitos

## Valores possíveis

- PRE-VP-001: O campo tipo da tabela prescricao_enfermagems pode ter valores como: 'Curativo', 'Banho no leito', 'Mudança de decúbito', 'Verificação de sinais vitais', 'Glicemia capilar', 'Aspiração de vias aéreas', 'Higiene oral', 'Troca de sonda', 'Fisioterapia respiratória'
- PRE-VP-002: O campo horario da tabela prescricao_enfermagems pode conter valores como: '08:00', '08:00, 14:00, 20:00', 'A cada 2 horas', '06:00, 12:00, 18:00'
- PRE-VP-003: O campo frequencia da tabela prescricao_enfermagems pode conter valores como: 'Diário', '3x ao dia', 'A cada 2 horas', 'SOS (se necessário)', '2/2h', '4/4h', 'Semanal', 'Mensal'

## Regras de Negócio

- PRE-RN-001: A tabela prescricao_enfermagems permite que um assistido tenha múltiplas prescrições de enfermagem ativas simultaneamente
- PRE-RN-002: A tabela prescricao_enfermagems utiliza horario e frequencia compatíveis para garantir execução adequada dos procedimentos
- PRE-RN-003: A tabela prescricao_enfermagems é excluída automaticamente quando o assistido vinculado é removido (CASCADE)
- PRE-RN-004: A tabela prescricao_enfermagems exige observacao preenchida quando o procedimento requer técnica específica ou cuidados especiais
- PRE-RN-005: A tabela prescricao_enfermagems complementa prescricao_medicos e prescricao_dietas formando o plano de cuidados completo do assistido
- PRE-RN-006: A tabela prescricao_enfermagems alimenta check-lists de execução de procedimentos e evolução de enfermagem
- PRE-RN-007: A tabela prescricao_enfermagems é fundamental para garantir execução de cuidados de enfermagem, segurança do assistido e compliance com protocolos assistenciais
- PRE-RN-008: A tabela prescricao_enfermagems armazena informações protegidas de saúde (PHI) sujeitas à LGPD
