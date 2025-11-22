---
entity: prescricao_dietas
type:
  - entity
  - entidade
table_name: prescricao_dietas
related_to:
  - assistidos
  - unidades
domain: assistencia
tags:
  - prescricao
  - dieta
  - nutricao
  - alimentacao
  - assistidos
  - saude
  - prescricao_nutricional
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table prescricao_dietas

## Descrição Semântica

- PRD-DS-001: Definição de Tabela: A tabela prescricao_dietas tem os campos id, assistido_id, tenant_id, nome, horario, via, quantidade, frequencia, observacao, created_at, updated_at
- PRD-DS-002: Definição de Tabela: A tabela prescricao_dietas é responsável por armazenar prescrições nutricionais e dietéticas dos assistidos
- PRD-DS-003: Definição de Tabela: A tabela prescricao_dietas possui chave primária UUID representada pelo campo id
- PRD-DS-004: Definição de Tabela: A tabela prescricao_dietas armazena dados sobre nome da dieta, horários de administração, via de administração, quantidade, frequência e observações
- PRD-DS-005: Definição de Tabela: A tabela prescricao_dietas possui controles de auditoria via campos created_at e updated_at
- PRD-DS-006: Definição de Tabela: A tabela prescricao_dietas garante integridade referencial através de chaves estrangeiras para assistidos e unidades
- PRD-DS-007: Definição de Tabela: A tabela prescricao_dietas suporta multi-tenancy através do campo tenant_id
- PRD-DS-008: Definição de Tabela: A tabela prescricao_dietas mantém informações essenciais para controle nutricional e alimentar dos assistidos
- PRD-DS-009: Definição de Tabela: A tabela prescricao_dietas é automaticamente excluída quando o assistido associado é removido (CASCADE)
- PRD-DS-011: Definição de Tabela: A tabela prescricao_dietas é fundamental para garantir conformidade com prescrições médicas e nutricionais
- PRD-DS-012: Definição de Tabela: A tabela prescricao_dietas permite que um assistido tenha múltiplas prescrições de dieta ativas simultaneamente
- PRD-DS-013: Definição de Campo: O campo via preenchido na tabela prescricao_dietas deve ter quantidade e horario também preenchidos para administração adequada
- PRD-DS-014: Definição de Campo: O campo frequencia preenchido na tabela prescricao_dietas deve ser compatível com os horários especificados no campo horario
- PRD-DS-015: Definição de Tabela: A tabela prescricao_dietas é excluída automaticamente quando o assistido vinculado é removido (CASCADE)
- PRD-DS-016: Definição de Campo: O campo via diferente de 'Oral' na tabela prescricao_dietas geralmente indica necessidade de cuidados especializados de enfermagem
- PRD-DS-017: Definição de Campo: O campo observacao da tabela prescricao_dietas deve ser preenchido quando houver restrições alimentares, alergias ou cuidados especiais
- PRD-DS-018: Definição de Tabela: A tabela prescricao_dietas complementa a tabela prescricao_medicos formando o conjunto completo de prescrições do assistido
- PRD-DS-019: Definição de Tabela: A tabela prescricao_dietas é essencial para garantir nutrição adequada, compliance com orientações médicas/nutricionais e segurança alimentar
- PRD-DS-020: Definição de Tabela: A tabela prescricao_dietas com 36 registros indica prescrições ativas para assistidos com necessidades nutricionais específicas
- PRD-DS-021: Definição de Tabela: A tabela prescricao_dietas alimenta check-lists de administração de dietas e controle de ingestão alimentar

## Sinônimos

- PRD-SN-001: Definição de Sinônimos: A tabela prescricao_dietas é sinônimo de: prescrição de dieta, prescrições de dieta, prescrição nutricional, dieta prescrita, plano alimentar, orientação dietética, prescrição alimentar
- PRD-SN-002: Definição de Sinônimos: O campo nome da tabela prescricao_dietas é sinônimo de: tipo de dieta, descrição da dieta, nome da prescrição, denominação nutricional
- PRD-SN-003: Definição de Sinônimos: O campo horario da tabela prescricao_dietas é sinônimo de: horários de administração, momentos de oferta, cronograma alimentar
- PRD-SN-004: Definição de Sinônimos: O campo via da tabela prescricao_dietas é sinônimo de: via de administração, forma de administração, método de alimentação
- PRD-SN-005: Definição de Sinônimos: O campo quantidade da tabela prescricao_dietas é sinônimo de: volume, porção, dose, medida
- PRD-SN-006: Definição de Sinônimos: O campo frequencia da tabela prescricao_dietas é sinônimo de: periodicidade, recorrência, intervalo de administração

## Campos

### Identificação (CP-ID)

- PRD-CP-ID-001: Definição de Campo: O campo id da tabela prescricao_dietas é a chave primária do tipo UUID (char 36) que identifica unicamente cada prescrição de dieta
- PRD-CP-ID-002: Definição de Campo: O campo assistido_id da tabela prescricao_dietas é chave estrangeira do tipo UUID (char 36) obrigatória que referencia o assistido que recebe a prescrição
- PRD-CP-ID-003: Definição de Campo: O campo tenant_id da tabela prescricao_dietas é chave estrangeira do tipo bigint unsigned que identifica a unidade proprietária da prescrição

### Operacional (CP-OP)

- PRD-CP-OP-001: Definição de Campo: O campo nome da tabela prescricao_dietas é do tipo varchar(60) obrigatório que armazena o nome ou tipo da dieta prescrita
- PRD-CP-OP-002: Definição de Campo: O campo horario da tabela prescricao_dietas é do tipo varchar(255) nullable que armazena os horários de administração da dieta
- PRD-CP-OP-003: Definição de Campo: O campo via da tabela prescricao_dietas é do tipo tinyint nullable que identifica a via de administração da dieta
- PRD-CP-OP-004: Definição de Campo: O campo quantidade da tabela prescricao_dietas é do tipo varchar(191) nullable que armazena a quantidade ou volume a ser administrado
- PRD-CP-OP-005: Definição de Campo: O campo frequencia da tabela prescricao_dietas é do tipo tinyint nullable que define a periodicidade de administração
- PRD-CP-OP-006: Definição de Campo: O campo observacao da tabela prescricao_dietas é do tipo text nullable que armazena orientações adicionais, restrições ou cuidados especiais

### Sistema (CP-SY)

- PRD-CP-SY-001: Definição de Campo: O campo created_at da tabela prescricao_dietas é do tipo timestamp nullable que registra quando a prescrição foi criada
- PRD-CP-SY-002: Definição de Campo: O campo updated_at da tabela prescricao_dietas é do tipo timestamp nullable que registra a última atualização da prescrição
- PRD-CP-SY-003: Definição de Campo: O campo tenant_id da tabela prescricao_dietas implementa isolamento multi-tenant garantindo que cada unidade tenha suas próprias prescrições

## Relacionamentos

- PRD-RL-001: Definição de Relacionamento: A tabela prescricao_dietas se relaciona com assistidos através do campo assistido_id em relacionamento muitos-para-um obrigatório
- PRD-RL-002: Definição de Relacionamento: A tabela prescricao_dietas se relaciona com unidades através do campo tenant_id em relacionamento muitos-para-um obrigatório
- PRD-RL-003: Definição de Relacionamento: A exclusão de um assistido causa exclusão em cascata de todas as prescrições de dieta vinculadas (ON DELETE CASCADE)
- PRD-RL-004: Definição de Relacionamento: Cada assistido pode ter múltiplas prescrições de dieta simultâneas (relacionamento um-para-muitos)

## Valores possíveis

- PRD-VP-001: Definição de Valores Possível: O campo nome da tabela prescricao_dietas pode ter valores como: 'Dieta Geral', 'Dieta Hipossódica', 'Dieta Para Diabéticos', 'Dieta Pastosa', 'Dieta Líquida', 'Dieta Hipercalórica', 'Dieta Hipolipídica', 'Dieta Enteral'
- PRD-VP-002: Definição de Valores Possível: O campo via da tabela prescricao_dietas pode ter valores como: 1 (Oral), 2 (Sonda Nasogástrica), 3 (Sonda Nasoentérica), 4 (Gastrostomia), 5 (Jejunostomia)
- PRD-VP-003: Definição de Valores Possível: O campo frequencia da tabela prescricao_dietas pode ter valores como: 1 (1x ao dia), 2 (2x ao dia), 3 (3x ao dia), 4 (4x ao dia), 5 (5x ao dia), 6 (6x ao dia), 7 (Contínuo)
- PRD-VP-004: Definição de Valores Possível: O campo horario da tabela prescricao_dietas pode conter valores como: '08:00, 12:00, 18:00', '07:00, 10:00, 13:00, 16:00, 19:00', 'A cada 3 horas'
- PRD-VP-005: Definição de Valores Possível: O campo quantidade da tabela prescricao_dietas pode conter valores como: '300ml', '500ml', '1 porção', '200g', '150ml/h'
