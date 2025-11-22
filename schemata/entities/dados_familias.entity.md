---
entity: dados_familias
type:
  - entity
  - entidade
table_name: dados_familias
related_to:
  - funcionarios
domain: recursos_humanos
tags:
  - funcionarios
  - familia
  - dependentes
  - dados_pessoais
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table dados_familias

## Descrição Semântica

- Definição de Tabela: A tabela dados_familias tem os campos id, funcionario_id, nome, sobrenome, data_nascimento, created_at, updated_at
- Definição de Tabela: A tabela dados_familias é responsável por armazenar informações sobre membros da família de funcionários
- Definição de Tabela: A tabela dados_familias possui chave primária UUID representada pelo campo id
- Definição de Tabela: A tabela dados_familias armazena dados sobre nome, sobrenome e data de nascimento de familiares de funcionários
- Definição de Tabela: A tabela dados_familias possui controles de auditoria via campos created_at e updated_at
- Definição de Tabela: A tabela dados_familias garante unicidade através do campo id (chave primária)
- Definição de Tabela: A tabela dados_familias não possui suporte a multi-tenancy explícito mas herda o tenant através do funcionário relacionado
- Definição de Tabela: A tabela dados_familias está relacionada obrigatoriamente a um funcionário através de chave estrangeira
- Definição de Tabela: A tabela dados_familias permite armazenar informações básicas de familiares de funcionários para registros de RH
- Definição de Tabela: A tabela dados_familias não especifica o tipo de relacionamento familiar (pai, mãe, filho, cônjuge, etc)
- Definição de Tabela: A tabela dados_familias pode ser substituída ou complementada pela tabela dependentes que possui estrutura mais completa
- Definição de Tabela: A tabela dados_familias exige nome e sobrenome separados diferentemente de outras tabelas que usam campo único para nome completo

## Sinônimos

- Definição de Sinônimos: A tabela dados_familias é sinônimo de: dado de família, dados de família, membros da família, familiares de funcionários, dados de dependentes
- Definição de Sinônimos: O campo nome da tabela dados_familias é sinônimo de: primeiro nome, nome próprio
- Definição de Sinônimos: O campo sobrenome da tabela dados_familias é sinônimo de: nome de família, último nome, apelido
- Definição de Sinônimos: O campo funcionario_id da tabela dados_familias é sinônimo de: empregado, colaborador, profissional

## Campos

### Identificação
- Definição de Campo: O campo id da tabela dados_familias é a chave primária do tipo char(36) UUID que identifica unicamente cada registro de familiar
- Definição de Campo: O campo funcionario_id da tabela dados_familias é chave estrangeira char(36) UUID obrigatória que referencia o funcionário em funcionarios(id)

### Dados Pessoais
- Definição de Campo: O campo nome da tabela dados_familias é varchar(100) obrigatório que armazena o primeiro nome do familiar
- Definição de Campo: O campo sobrenome da tabela dados_familias é varchar(100) obrigatório que armazena o sobrenome do familiar
- Definição de Campo: O campo data_nascimento da tabela dados_familias é date obrigatório que registra a data de nascimento do familiar

### Sistema
- Definição de Campo: O campo created_at da tabela dados_familias é timestamp opcional que registra a data e hora de criação do registro
- Definição de Campo: O campo updated_at da tabela dados_familias é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- Definição de Relacionamento: A tabela dados_familias se relaciona com funcionarios através do campo funcionario_id identificando o funcionário ao qual o familiar pertence
- Definição de Relacionamento: A tabela dados_familias possui índice dados_familias_funcionario_id_foreign para otimizar consultas por funcionário
- Definição de Relacionamento: A tabela dados_familias possui constraint dados_familias_funcionario_id_foreign com foreign key para funcionarios(id)

## Valores possíveis

- Definição de Valores Possível: O campo nome da tabela dados_familias aceita até 100 caracteres para o primeiro nome do familiar
- Definição de Valores Possível: O campo sobrenome da tabela dados_familias aceita até 100 caracteres para o sobrenome do familiar
- Definição de Valores Possível: O campo data_nascimento da tabela dados_familias aceita datas no formato: YYYY-MM-DD
