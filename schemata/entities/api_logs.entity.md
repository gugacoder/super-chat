---
entity: api_logs
type:
  - entity
  - entidade
table_name: api_logs
related_to: []
domain: monitoramento_sistema
tags:
  - logs
  - monitoramento
  - api
  - auditoria
  - performance
  - debugging
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table api_logs

## Descrição Semântica

- API-DS-001: Definição de Campo: A tabela api_logs possui os campos: id, ip, url, method, headers, body, error_message, error_code, duration, timestamp, created_at, updated_at
- API-DS-002: Definição de Tabela: A tabela api_logs é responsável por registrar requisições HTTP realizadas à API do sistema para fins de auditoria, debugging e monitoramento
- API-DS-003: Definição de Tabela: A tabela api_logs possui chave primária auto-incremental bigint unsigned representada pelo campo id
- API-DS-004: Definição de Tabela: A tabela api_logs armazena dados técnicos de cada requisição incluindo IP de origem, URL acessada, método HTTP, cabeçalhos, corpo da requisição, mensagens de erro, códigos de erro, timestamps e duração da execução
- API-DS-005: Definição de Tabela: A tabela api_logs possui controles de auditoria via campos created_at, updated_at e timestamp
- API-DS-006: Definição de Tabela: A tabela api_logs não possui campos de unicidade além da chave primária
- API-DS-007: Definição de Tabela: A tabela api_logs não suporta multi-tenancy pois registra atividade global da API
- API-DS-008: Definição de Tabela: A tabela api_logs mantém informações técnicas como códigos de erro HTTP e duração de processamento
- API-DS-009: Definição de Tabela: A tabela api_logs está atualmente vazia (0 registros) indicando que o recurso de logging pode estar desabilitado ou em configuração

## Sinônimos

- API-SN-001: Definição de Sinônimos: A tabela api_logs é sinônimo de: log de API, logs de API, registros de requisições, auditoria de HTTP, histórico de chamadas
- API-SN-002: Definição de Sinônimos: O campo ip da tabela api_logs é sinônimo de: endereço IP, origem da requisição, cliente IP
- API-SN-003: Definição de Sinônimos: O campo url da tabela api_logs é sinônimo de: endpoint, rota, caminho da API, recurso acessado
- API-SN-004: Definição de Sinônimos: O campo method da tabela api_logs é sinônimo de: verbo HTTP, método da requisição, ação HTTP
- API-SN-005: Definição de Sinônimos: O campo headers da tabela api_logs é sinônimo de: cabeçalhos HTTP, metadados da requisição
- API-SN-006: Definição de Sinônimos: O campo body da tabela api_logs é sinônimo de: payload, corpo da requisição, dados enviados
- API-SN-007: Definição de Sinônimos: O campo error_message da tabela api_logs é sinônimo de: mensagem de falha, descrição do erro, stack trace
- API-SN-008: Definição de Sinônimos: O campo error_code da tabela api_logs é sinônimo de: código HTTP de erro, status code, código de falha
- API-SN-009: Definição de Sinônimos: O campo timestamp da tabela api_logs é sinônimo de: momento da requisição, data e hora do log
- API-SN-010: Definição de Sinônimos: O campo duration da tabela api_logs é sinônimo de: tempo de execução, latência, tempo de resposta

## Campos

### Identificação
- API-CP-ID-001: O campo id da tabela api_logs é a chave primária do tipo bigint unsigned auto-incremental que identifica unicamente cada registro de log

### Requisição HTTP
- API-CP-OT-001: O campo ip da tabela api_logs é varchar(191) obrigatório que armazena o endereço IP de origem da requisição
- API-CP-OT-002: O campo url da tabela api_logs é varchar(191) obrigatório que registra a URL ou endpoint acessado
- API-CP-OT-003: O campo method da tabela api_logs é varchar(191) obrigatório que identifica o método HTTP utilizado (GET, POST, PUT, DELETE, etc)
- API-CP-OT-004: O campo headers da tabela api_logs é json obrigatório que armazena os cabeçalhos HTTP da requisição em formato JSON
- API-CP-OT-005: O campo body da tabela api_logs é json obrigatório que contém o corpo da requisição HTTP em formato JSON

### Erros e Performance
- API-CP-OT-006: O campo error_message da tabela api_logs é text opcional que registra mensagens de erro ou exceções ocorridas durante o processamento
- API-CP-OT-007: O campo error_code da tabela api_logs é int opcional que armazena códigos de erro HTTP (4xx, 5xx) ou códigos internos de erro
- API-CP-OT-008: O campo duration da tabela api_logs é double opcional que mede o tempo de execução da requisição em segundos ou milissegundos

### Sistema
- API-CP-SY-001: O campo timestamp da tabela api_logs é timestamp obrigatório com padrão CURRENT_TIMESTAMP que registra o momento exato da requisição
- API-CP-SY-002: O campo created_at da tabela api_logs é timestamp opcional que registra a data e hora de criação do registro
- API-CP-SY-003: O campo updated_at da tabela api_logs é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- API-RL-001: Definição de Relacionamento: A tabela api_logs não possui relacionamentos com outras tabelas sendo uma entidade independente de logging

## Valores possíveis

- API-VP-001: Definição de Valores Possíveis: O campo method da tabela api_logs pode ter os valores: "GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS", "HEAD"
- API-VP-002: Definição de Valores Possíveis: O campo error_code da tabela api_logs pode ter valores HTTP como: 400 (Bad Request), 401 (Unauthorized), 403 (Forbidden), 404 (Not Found), 500 (Internal Server Error), 502 (Bad Gateway), 503 (Service Unavailable)
- API-VP-003: Definição de Valores Possíveis: O campo ip da tabela api_logs aceita endereços IPv4 (ex: "192.168.1.1") ou IPv6 (ex: "2001:0db8:85a3:0000:0000:8a2e:0370:7334")
- API-VP-004: Definição de Valores Possíveis: O campo headers da tabela api_logs contém objeto JSON com pares chave-valor de cabeçalhos HTTP como: {"Content-Type": "application/json", "Authorization": "Bearer token"}
- API-VP-005: Definição de Valores Possíveis: O campo body da tabela api_logs contém objeto JSON com os dados da requisição variando conforme o endpoint acessado

## Regras de Negócio

- API-RN-001: A tabela api_logs registra automaticamente todas as requisições HTTP recebidas pela API do sistema
- API-RN-002: A tabela api_logs armazena dados sensíveis (headers e body) que podem conter tokens de autenticação e informações confidenciais
- API-RN-003: A tabela api_logs não possui mecanismo de multi-tenancy permitindo auditoria global do sistema
- API-RN-004: A tabela api_logs registra timestamp automático no momento da requisição através de DEFAULT CURRENT_TIMESTAMP
- API-RN-005: A tabela api_logs captura informações de performance através do campo duration para análise de latência
- API-RN-006: A tabela api_logs permite identificação de problemas através dos campos error_message e error_code
- API-RN-007: A tabela api_logs usa formato JSON para headers e body permitindo flexibilidade na estrutura dos dados
- API-RN-008: A tabela api_logs está atualmente vazia (0 registros) podendo indicar que o logging está desabilitado em produção por questões de performance ou LGPD
- API-RN-009: A tabela api_logs deve ter política de retenção e purga periódica de dados antigos para evitar crescimento excessivo
- API-RN-010: A tabela api_logs suporta análise de segurança permitindo detecção de padrões de ataque ou uso indevido da API
