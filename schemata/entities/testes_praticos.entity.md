---
entity: testes_praticos
type:
  - entity
  - entidade
table_name: testes_praticos
related_to:
  - curriculo_candidato
  - users
  - unidades
domain: recursos_humanos
tags:
  - testes_praticos
  - avaliacao
  - recrutamento
  - selecao
  - candidatos
  - habilidades
  - multi_tenancy
  - soft_delete
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table testes_praticos

## Descrição Semântica

- TSP-DS-001: A tabela testes_praticos é responsável por armazenar os resultados de avaliações práticas de candidatos a cuidadores
- TSP-DS-002: A tabela testes_praticos possui chave primária UUID representada pelo campo id
- TSP-DS-003: A tabela testes_praticos armazena dados sobre respostas, pontuações, observações e datas de avaliação
- TSP-DS-004: A tabela testes_praticos possui controles de auditoria via campos created_at e updated_at
- TSP-DS-005: A tabela testes_praticos suporta multi-tenancy através do campo tenant_id
- TSP-DS-006: A tabela testes_praticos suporta soft delete através do campo deleted_at
- TSP-DS-007: A tabela testes_praticos utiliza campo JSON para armazenar respostas estruturadas de forma flexível
- TSP-DS-009: A tabela testes_praticos gerencia versionamento de avaliações através do campo versao

## Sinônimos

- TSP-SN-001: A tabela testes_praticos é sinônimo de: teste prático, testes práticos, avaliações práticas, testes de habilidades, provas práticas, exames de competência
- TSP-SN-002: O campo curriculo_candidato_id é sinônimo de: candidato avaliado, currículo em teste, processo seletivo
- TSP-SN-003: O campo user_id é sinônimo de: avaliador, examinador, responsável pela avaliação
- TSP-SN-004: O campo versao é sinônimo de: versão do teste, edição da prova, revisão da avaliação
- TSP-SN-005: O campo respostas é sinônimo de: gabarito, resultado detalhado, notas por questão
- TSP-SN-006: O campo pontuacao_total é sinônimo de: nota final, score total, resultado geral
- TSP-SN-007: O campo avaliado_em é sinônimo de: data do teste, momento da avaliação, timestamp da prova

## Campos

### Identificação

- TSP-CP-ID-001: O campo id da tabela testes_praticos é do tipo char(36) e representa a chave primária UUID que identifica unicamente cada teste prático realizado
- TSP-CP-ID-002: O campo tenant_id da tabela testes_praticos é do tipo bigint unsigned e representa a chave estrangeira que identifica a unidade à qual o teste pertence
- TSP-CP-ID-003: O campo curriculo_candidato_id da tabela testes_praticos é do tipo char(36), obrigatório, e representa a chave estrangeira que identifica o candidato sendo avaliado
- TSP-CP-ID-004: O campo user_id da tabela testes_praticos é do tipo char(36), obrigatório, e representa a chave estrangeira que identifica o usuário avaliador que aplicou o teste

### Controle de Versão

- TSP-CP-OP-001: O campo versao da tabela testes_praticos é do tipo int, obrigatório, com valor padrão 1, e indica a versão do teste prático aplicado

### Dados da Avaliação

- TSP-CP-OT-001: O campo respostas da tabela testes_praticos é do tipo json, obrigatório, e armazena as respostas estruturadas por categoria e questão
- TSP-CP-OP-002: O campo pontuacao_total da tabela testes_praticos é do tipo decimal(5,2), obrigatório, e armazena a pontuação total obtida com precisão de 2 casas decimais
- TSP-CP-OT-002: O campo observacoes da tabela testes_praticos é do tipo text, opcional, e armazena comentários e observações do avaliador sobre o desempenho do candidato
- TSP-CP-OT-003: O campo avaliado_em da tabela testes_praticos é do tipo timestamp, obrigatório, e registra a data e hora em que a avaliação foi realizada

### Sistema

- TSP-CP-SY-001: O campo created_at da tabela testes_praticos é do tipo timestamp e registra a data e hora de criação do registro
- TSP-CP-SY-002: O campo updated_at da tabela testes_praticos é do tipo timestamp e registra a data e hora da última atualização do registro
- TSP-CP-SY-003: O campo deleted_at da tabela testes_praticos é do tipo timestamp e registra a data e hora de exclusão lógica do registro, implementando soft delete

## Relacionamentos

- TSP-RL-001: A tabela testes_praticos se relaciona com curriculo_candidato através do campo curriculo_candidato_id, estabelecendo uma relação N:1 onde múltiplos testes podem pertencer a um candidato
- TSP-RL-002: A tabela testes_praticos se relaciona com users através do campo user_id, estabelecendo uma relação N:1 onde múltiplos testes podem ser aplicados por um avaliador
- TSP-RL-003: A tabela testes_praticos se relaciona com unidades através do campo tenant_id, estabelecendo uma relação N:1 onde múltiplos testes podem pertencer a uma unidade
- TSP-RL-004: A tabela testes_praticos possui constraint testes_praticos_curriculo_candidato_id_foreign que garante a integridade referencial com curriculo_candidato
- TSP-RL-005: A tabela testes_praticos possui constraint testes_praticos_user_id_foreign que garante a integridade referencial com users
- TSP-RL-006: A tabela testes_praticos possui constraint testes_praticos_tenant_id_foreign que garante a integridade referencial com unidades

## Valores possíveis

- TSP-VP-001: O campo versao pode ter valores inteiros positivos indicando diferentes versões do teste (1, 2, 3, etc.)
- TSP-VP-002: O campo respostas contém estrutura JSON organizada por categorias como "troca_fralda", "pressao_arterial", "posicionamento_paciente", cada uma com questões numeradas (q1, q2, q3, etc.)
- TSP-VP-003: Cada questão no JSON de respostas pode ter valores numéricos representando a pontuação obtida (ex: 1 a 3 ou 1 a 5)
- TSP-VP-004: O campo pontuacao_total pode variar de 0.00 até 999.99, representando a soma das pontuações de todas as questões
- TSP-VP-005: O campo observacoes pode ser NULL quando não há comentários adicionais ou conter texto descritivo do avaliador
- TSP-VP-006: O campo deleted_at é NULL para registros ativos e contém timestamp quando o registro foi excluído logicamente

## Regras de Negócio

- TSP-RN-001: A tabela testes_praticos exige que cada registro esteja associado a um candidato válido através do campo curriculo_candidato_id
- TSP-RN-002: A tabela testes_praticos exige que cada registro esteja associado a um avaliador válido através do campo user_id
- TSP-RN-003: A tabela testes_praticos exige que cada registro esteja associado a uma unidade válida através do campo tenant_id
- TSP-RN-004: O campo versao permite rastrear diferentes versões de testes práticos ao longo do tempo, começando em 1
- TSP-RN-005: O campo respostas utiliza estrutura JSON organizada por categorias de habilidades, cada uma contendo questões numeradas
- TSP-RN-006: As categorias avaliadas incluem habilidades práticas como troca de fralda, medição de pressão arterial e posicionamento de paciente
- TSP-RN-007: Cada questão dentro de uma categoria recebe uma pontuação numérica, normalmente em escala de 1 a 3 ou similar
- TSP-RN-008: A pontuacao_total é calculada somando todas as pontuações individuais das questões
- TSP-RN-009: O campo observacoes permite que o avaliador registre comentários qualitativos sobre o desempenho do candidato
- TSP-RN-010: O campo avaliado_em registra quando o teste foi aplicado, permitindo rastreamento temporal das avaliações
- TSP-RN-011: A tabela testes_praticos utiliza soft delete, mantendo histórico de avaliações mesmo quando removidas logicamente
- TSP-RN-012: Um candidato pode ter múltiplos testes práticos registrados, permitindo acompanhamento de evolução ou reavaliações
- TSP-RN-013: A estrutura JSON permite flexibilidade para adicionar novas categorias e questões sem alterar o esquema da tabela
- TSP-RN-014: A pontuação pode ter até 2 casas decimais, permitindo cálculos precisos de médias e ponderações
