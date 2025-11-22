---
entity: pontos
type:
  - entity
  - entidade
table_name: pontos
related_to:
  - funcionarios
  - assistidos
  - folha_pontos
domain: recursos_humanos
tags:
  - ponto_eletronico
  - controle_jornada
  - registro_ponto
  - entrada_saida
  - geolocalizacao
  - jornada_trabalho
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table pontos

## Descrição Semântica

- PON-DS-001: Definição de Tabela: A tabela pontos tem os campos id, funcionario_id, assistido_id, data_hora, tipo, tipo_intervalo, latitude, longitude, startDate, endDate, created_at, updated_at
- PON-DS-002: Definição de Tabela: A tabela pontos é responsável por registrar marcações de ponto eletrônico de funcionários com captura de geolocalização
- PON-DS-003: Definição de Tabela: A tabela pontos possui chave primária UUID representada pelo campo id
- PON-DS-004: Definição de Tabela: A tabela pontos armazena dados sobre data/hora da marcação, tipo (entrada/saída), coordenadas geográficas, período de vigência e vínculo com funcionário/assistido
- PON-DS-005: Definição de Tabela: A tabela pontos possui controles de auditoria via campos created_at e updated_at
- PON-DS-006: Definição de Tabela: A tabela pontos garante integridade referencial através de chaves estrangeiras para funcionarios e assistidos
- PON-DS-007: Definição de Tabela: A tabela pontos não possui campo tenant_id próprio, herdando o contexto multi-tenant através do relacionamento com funcionarios
- PON-DS-008: Definição de Tabela: A tabela pontos mantém informações de geolocalização (latitude/longitude) para validação de presença física no local de trabalho
- PON-DS-009: Definição de Campo: Os campos startDate e endDate da tabela pontos definem o período de vigência ou escala relacionada à marcação
- PON-DS-011: Definição de Tabela: A tabela pontos é fundamental para controle de jornada, cálculo de horas trabalhadas, folha de pagamento e compliance trabalhista
- PON-DS-012: Definição de Tabela: A tabela pontos exige sequência lógica de marcações: entrada deve vir antes de saída para o mesmo funcionário no mesmo dia
- PON-DS-013: Definição de Campo: O campo tipo='entrada' seguido de tipo='saida' na tabela pontos define um período de trabalho efetivo
- PON-DS-014: Definição de Campo: O campo tipo_intervalo preenchido na tabela pontos indica pausa/intervalo que deve ser descontado das horas trabalhadas
- PON-DS-015: Definição de Campo: Os campos latitude/longitude preenchidos na tabela pontos permitem validação de geolocalização contra endereço esperado (assistido ou unidade)
- PON-DS-016: Definição de Campo: Os campos latitude/longitude NULL na tabela pontos indicam marcação sem validação de localização (pode ocorrer quando funcionario.checarLocalizacao=0)
- PON-DS-017: Definição de Campo: O campo data_hora da tabela pontos deve estar dentro do período definido por startDate e endDate
- PON-DS-018: Definição de Campo: O campo assistido_id preenchido na tabela pontos vincula a marcação a atendimento domiciliar específico
- PON-DS-019: Definição de Tabela: A tabela pontos é base para cálculo de: horas trabalhadas, horas extras, atrasos, faltas, banco de horas
- PON-DS-020: Definição de Tabela: A tabela pontos com 208.141 registros demonstra uso intensivo do sistema de ponto eletrônico
- PON-DS-021: Definição de Tabela: A tabela pontos deve prevenir marcações duplicadas (mesmo funcionário, mesmo tipo, horários muito próximos)
- PON-DS-022: Definição de Tabela: A tabela pontos alimenta relatórios de frequência, espelho de ponto e processamento de folha de pagamento
- PON-DS-023: Definição de Tabela: A tabela pontos é essencial para compliance trabalhista (CLT), auditoria de jornada e gestão de escalas

## Sinônimos

- PON-SN-001: Definição de Sinônimos: A tabela pontos é sinônimo de: ponto, marcações de ponto, registro de ponto, batida de ponto, controle de jornada, ponto eletrônico
- PON-SN-002: Definição de Sinônimos: O campo data_hora da tabela pontos é sinônimo de: timestamp, momento da marcação, hora do registro, data/hora da batida
- PON-SN-003: Definição de Sinônimos: O campo tipo da tabela pontos é sinônimo de: tipo de marcação, direção, entrada/saída, sentido do ponto
- PON-SN-004: Definição de Sinônimos: O campo latitude da tabela pontos é sinônimo de: coordenada de latitude, lat, localização norte-sul
- PON-SN-005: Definição de Sinônimos: O campo longitude da tabela pontos é sinônimo de: coordenada de longitude, lng, lon, localização leste-oeste
- PON-SN-006: Definição de Sinônimos: O campo tipo_intervalo da tabela pontos é sinônimo de: tipo de pausa, categoria de intervalo, classificação do break
- PON-SN-007: Definição de Sinônimos: O campo startDate da tabela pontos é sinônimo de: início do período, data inicial da escala, começo da jornada
- PON-SN-008: Definição de Sinônimos: O campo endDate da tabela pontos é sinônimo de: fim do período, data final da escala, término da jornada

## Campos

### Identificação (CP-ID)

- PON-CP-ID-001: Definição de Campo: O campo id da tabela pontos é a chave primária do tipo UUID (char 36) que identifica unicamente cada marcação de ponto
- PON-CP-ID-002: Definição de Campo: O campo funcionario_id da tabela pontos é chave estrangeira do tipo UUID (char 36) obrigatória que referencia o funcionário que registrou o ponto
- PON-CP-ID-003: Definição de Campo: O campo assistido_id da tabela pontos é chave estrangeira do tipo UUID (char 36) nullable que referencia o assistido relacionado ao atendimento

### Operacional (CP-OP)

- PON-CP-OP-001: Definição de Campo: O campo data_hora da tabela pontos é do tipo datetime obrigatório que registra o momento exato da marcação de ponto
- PON-CP-OP-002: Definição de Campo: O campo startDate da tabela pontos é do tipo datetime obrigatório que registra o início do período de escala ou jornada
- PON-CP-OP-003: Definição de Campo: O campo endDate da tabela pontos é do tipo datetime obrigatório que registra o fim do período de escala ou jornada
- PON-CP-OP-004: Definição de Campo: O campo tipo da tabela pontos é do tipo enum('entrada','saida') obrigatório que identifica se é marcação de entrada ou saída
- PON-CP-OP-005: Definição de Campo: O campo tipo_intervalo da tabela pontos é do tipo varchar(191) nullable que classifica o tipo de intervalo (almoço, lanche, descanso, etc)
- PON-CP-OP-006: Definição de Campo: O campo latitude da tabela pontos é do tipo double nullable que armazena a coordenada de latitude onde o ponto foi registrado
- PON-CP-OP-007: Definição de Campo: O campo longitude da tabela pontos é do tipo double nullable que armazena a coordenada de longitude onde o ponto foi registrado

### Sistema (CP-SY)

- PON-CP-SY-001: Definição de Campo: O campo created_at da tabela pontos é do tipo timestamp nullable que registra quando a marcação foi criada no sistema
- PON-CP-SY-002: Definição de Campo: O campo updated_at da tabela pontos é do tipo timestamp nullable que registra a última atualização da marcação

## Relacionamentos

- PON-RL-001: Definição de Relacionamento: A tabela pontos se relaciona com funcionarios através do campo funcionario_id em relacionamento muitos-para-um obrigatório
- PON-RL-002: Definição de Relacionamento: A tabela pontos se relaciona com assistidos através do campo assistido_id em relacionamento muitos-para-um opcional
- PON-RL-003: Definição de Relacionamento: A tabela pontos é utilizada pela tabela folha_pontos para consolidação e cálculo de horas trabalhadas
- PON-RL-004: Definição de Relacionamento: A tabela pontos com assistido_id preenchido indica marcações de cuidadores durante atendimento a assistidos específicos

## Valores possíveis

- PON-VP-001: Definição de Valores Possível: O campo tipo da tabela pontos pode ter os valores: 'entrada' (marcação de início de jornada ou retorno de intervalo), 'saida' (marcação de fim de jornada ou início de intervalo)
- PON-VP-002: Definição de Valores Possível: O campo tipo_intervalo da tabela pontos pode ter valores como: 'almoco', 'lanche', 'descanso', 'interjornada', NULL (não é intervalo)
- PON-VP-003: Definição de Valores Possível: O campo latitude da tabela pontos pode ter valores entre -90 e +90 graus
- PON-VP-004: Definição de Valores Possível: O campo longitude da tabela pontos pode ter valores entre -180 e +180 graus
- PON-VP-005: Definição de Valores Possível: O campo data_hora da tabela pontos contém timestamp completo com data e hora (ex: '2025-01-17 08:00:00')
- PON-VP-006: Definição de Valores Possível: O campo assistido_id da tabela pontos pode ser NULL para marcações em unidades sem vínculo a assistido específico
