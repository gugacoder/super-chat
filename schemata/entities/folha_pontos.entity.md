---
entity: folha_pontos
type:
  - entity
  - entidade
table_name: folha_pontos
related_to:
  - funcionarios
  - pontos
domain: recursos_humanos
tags:
  - folha_ponto
  - controle_ponto
  - recursos_humanos
  - assinatura_digital
  - documentos
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table folha_pontos

## Descrição Semântica

- FPT-DS-001: Definição de Tabela: A tabela folha_pontos tem os campos id, funcionario_id, file_name, file_path, file_token, month, isSigned, sent, created_at, updated_at
- FPT-DS-002: Definição de Tabela: A tabela folha_pontos é responsável por armazenar os documentos de folha de ponto mensal dos funcionários
- FPT-DS-003: Definição de Tabela: A tabela folha_pontos possui chave primária UUID representada pelo campo id
- FPT-DS-004: Definição de Tabela: A tabela folha_pontos armazena dados sobre arquivos PDF de ponto, status de assinatura, período de referência e tokens de validação
- FPT-DS-005: Definição de Tabela: A tabela folha_pontos possui controles de auditoria via campos created_at e updated_at
- FPT-DS-006: Definição de Tabela: A tabela folha_pontos garante unicidade através do campo id (chave primária)
- FPT-DS-007: Definição de Tabela: A tabela folha_pontos mantém informações operacionais sobre assinatura digital, envio e período de competência dos documentos
- FPT-DS-008: Definição de Tabela: A tabela folha_pontos armazena tanto o caminho completo (URL) quanto o nome do arquivo para acesso e identificação
- FPT-DS-009: Definição de Tabela: A tabela folha_pontos gerencia o ciclo de vida dos documentos de ponto desde a geração até a assinatura e envio
- FPT-DS-010: Definição de Tabela: A tabela folha_pontos exige que cada documento esteja associado a um funcionário válido através do campo funcionario_id
- FPT-DS-011: Definição de Tabela: A tabela folha_pontos permite que um funcionário tenha múltiplos documentos de ponto, um para cada mês
- FPT-DS-012: Definição de Tabela: A tabela folha_pontos mantém histórico completo de todos os documentos de ponto gerados, permitindo auditoria e consultas históricas
- FPT-DS-013: Definição de Campo: O campo funcionario_id da tabela folha_pontos identifica o funcionário proprietário do documento
- FPT-DS-014: Definição de Campo: O campo file_name da tabela folha_pontos armazena o nome gerado para o arquivo PDF da folha de ponto
- FPT-DS-015: Definição de Campo: O campo file_path da tabela folha_pontos armazena a URL completa para acesso ao arquivo PDF no storage
- FPT-DS-016: Definição de Campo: O campo file_token da tabela folha_pontos armazena o token UUID gerado durante o processo de assinatura digital
- FPT-DS-017: Definição de Campo: O campo month da tabela folha_pontos armazena o mês e ano de referência da folha de ponto
- FPT-DS-018: Definição de Campo: O campo isSigned da tabela folha_pontos indica se o documento foi assinado digitalmente pelo funcionário
- FPT-DS-019: Definição de Campo: O campo sent da tabela folha_pontos indica se o documento foi enviado ao funcionário

## Sinônimos

- FPT-SN-001: Definição de Sinônimos: A tabela folha_pontos é sinônimo de: folha de ponto, folhas de ponto, documentos de ponto, espelhos de ponto mensais, registros de frequência, folhas de presença
- FPT-SN-002: Definição de Sinônimos: O campo file_name da tabela folha_pontos é sinônimo de: nome do arquivo, identificador do documento, nome do PDF
- FPT-SN-003: Definição de Sinônimos: O campo file_path da tabela folha_pontos é sinônimo de: URL do arquivo, caminho do documento, localização do PDF, link do arquivo
- FPT-SN-004: Definição de Sinônimos: O campo isSigned da tabela folha_pontos é sinônimo de: assinado, status de assinatura, documento assinado
- FPT-SN-005: Definição de Sinônimos: O campo month da tabela folha_pontos é sinônimo de: mês de referência, competência, período, mês da folha
- FPT-SN-006: Definição de Sinônimos: O campo file_token da tabela folha_pontos é sinônimo de: token de validação, chave de assinatura, identificador único de assinatura
- FPT-SN-007: Definição de Sinônimos: O campo sent da tabela folha_pontos é sinônimo de: enviado, status de envio, documento enviado

## Campos

### Identificação

- FPT-CP-ID-001: Definição de Campo: O campo id da tabela folha_pontos é do tipo char(36) e representa a chave primária UUID que identifica unicamente cada documento de folha de ponto
- FPT-CP-ID-002: Definição de Campo: O campo funcionario_id da tabela folha_pontos é do tipo char(36), obrigatório, e representa a chave estrangeira que identifica o funcionário proprietário do documento

### Dados do Arquivo

- FPT-CP-DC-001: Definição de Campo: O campo file_name da tabela folha_pontos é do tipo varchar(191), obrigatório, e armazena o nome gerado para o arquivo PDF da folha de ponto
- FPT-CP-DC-002: Definição de Campo: O campo file_path da tabela folha_pontos é do tipo varchar(191), obrigatório, e armazena a URL completa para acesso ao arquivo PDF no storage
- FPT-CP-DC-003: Definição de Campo: O campo file_token da tabela folha_pontos é do tipo varchar(191), opcional, e armazena o token UUID gerado durante o processo de assinatura digital

### Controle de Período

- FPT-CP-OT-001: Definição de Campo: O campo month da tabela folha_pontos é do tipo date, obrigatório, e armazena o mês e ano de referência da folha de ponto (normalmente primeiro dia do mês)

### Status e Controle

- FPT-CP-OP-001: Definição de Campo: O campo isSigned da tabela folha_pontos é do tipo enum('yes','no'), obrigatório, com valor padrão 'no', e indica se o documento foi assinado digitalmente pelo funcionário
- FPT-CP-OP-002: Definição de Campo: O campo sent da tabela folha_pontos é do tipo tinyint(1), obrigatório, com valor padrão 0, e indica se o documento foi enviado ao funcionário (0=não enviado, 1=enviado)

### Sistema

- FPT-CP-SY-001: Definição de Campo: O campo created_at da tabela folha_pontos é do tipo timestamp e registra a data e hora de criação do registro (geração do documento)
- FPT-CP-SY-002: Definição de Campo: O campo updated_at da tabela folha_pontos é do tipo timestamp e registra a data e hora da última atualização do registro (normalmente quando assinado)

## Relacionamentos

- FPT-RL-001: Definição de Relacionamento: A tabela folha_pontos se relaciona com a tabela funcionarios através do campo funcionario_id, estabelecendo uma relação N:1 onde múltiplos documentos de ponto podem pertencer a um funcionário
- FPT-RL-002: Definição de Relacionamento: A tabela folha_pontos se relaciona conceitualmente com a tabela pontos que contém os registros individuais de entrada/saída que compõem o documento

## Valores possíveis

- FPT-VP-001: Definição de Valores Possível: O campo isSigned da tabela folha_pontos pode ter os valores: 'yes' (documento assinado digitalmente pelo funcionário) ou 'no' (documento ainda não assinado)
- FPT-VP-002: Definição de Valores Possível: O campo isSigned da tabela folha_pontos tem valor padrão 'no' ao criar um novo documento
- FPT-VP-003: Definição de Valores Possível: O campo sent da tabela folha_pontos pode ter os valores: 0 (documento não foi enviado ao funcionário) ou 1 (documento foi enviado)
- FPT-VP-004: Definição de Valores Possível: O campo sent da tabela folha_pontos tem valor padrão 0 ao criar um novo documento
- FPT-VP-005: Definição de Valores Possível: O campo file_name da tabela folha_pontos segue padrão UUID com extensão .pdf (ex: "1f088f5d-a775-6308-8021-024245193a3b.pdf")
- FPT-VP-006: Definição de Valores Possível: O campo file_path da tabela folha_pontos contém URLs completas no formato "https://ws.ciaprimecare.com.br/storage/arquivo/{cpf}/pontos-assinados/ponto-assinado-{ano}-{mes}.pdf"
- FPT-VP-007: Definição de Valores Possível: O campo month da tabela folha_pontos armazena datas sempre no primeiro dia do mês de referência (ex: "2025-08-01")
- FPT-VP-008: Definição de Valores Possível: O campo file_token da tabela folha_pontos pode ser NULL quando não há assinatura ou contém UUID quando o documento passou por processo de assinatura
