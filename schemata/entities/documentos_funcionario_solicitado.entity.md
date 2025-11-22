---
entity: documentos_funcionario_solicitado
type:
  - entity
  - entidade
table_name: documentos_funcionario_solicitado
related_to:
  - funcionarios
  - candidato_assistidos
domain: recursos_humanos
tags:
  - recursos_humanos
  - documentos
  - admissao
  - candidato
  - funcionario
  - checklist
  - processo_admissional
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table documentos_funcionario_solicitado

## Descrição Semântica

- Definição de Tabela: A tabela documentos_funcionario_solicitado tem os campos id, candidato_id, documento, check, created_at, updated_at
- Definição de Tabela: A tabela documentos_funcionario_solicitado é responsável por armazenar a lista de documentos solicitados a candidatos durante o processo de admissão
- Definição de Tabela: A tabela documentos_funcionario_solicitado possui chave primária UUID representada pelo campo id
- Definição de Tabela: A tabela documentos_funcionario_solicitado armazena dados sobre documentos requisitados, status de verificação e vinculação com candidatos
- Definição de Tabela: A tabela documentos_funcionario_solicitado possui controles de auditoria via campos created_at e updated_at
- Definição de Tabela: A tabela documentos_funcionario_solicitado garante unicidade através do campo id
- Definição de Tabela: A tabela documentos_funcionario_solicitado permite rastrear quais documentos foram solicitados a cada candidato
- Definição de Tabela: A tabela documentos_funcionario_solicitado funciona como um checklist de documentos no processo admissional
- Definição de Tabela: A tabela documentos_funcionario_solicitado permite criar listas personalizadas de documentação para cada candidato
- Definição de Tabela: A tabela documentos_funcionario_solicitado permite criar uma lista personalizada de documentos para cada candidato
- Definição de Tabela: A tabela documentos_funcionario_solicitado exige que cada registro referencie um candidato válido através do candidato_id
- Definição de Tabela: A tabela documentos_funcionario_solicitado permite acompanhar o progresso da coleta de documentos no processo admissional
- Definição de Tabela: A tabela documentos_funcionario_solicitado utiliza o campo check para marcar quando um documento foi recebido e verificado pela equipe de RH
- Definição de Tabela: A tabela documentos_funcionario_solicitado pode conter múltiplos registros para o mesmo candidato, cada um representando um documento diferente
- Definição de Tabela: A tabela documentos_funcionario_solicitado é fundamental para garantir que todos os documentos necessários sejam coletados antes da admissão do funcionário

## Sinônimos

- Definição de Sinônimos: A tabela documentos_funcionario_solicitado é sinônimo de: documento de funcionário solicitado, documentos de funcionário solicitados, checklist de documentos, documentos requisitados, solicitação de documentos admissionais
- Definição de Sinônimos: O campo candidato_id da tabela documentos_funcionario_solicitado é sinônimo de: identificador do candidato, referência ao candidato, ID do funcionário candidato
- Definição de Sinônimos: O campo documento da tabela documentos_funcionario_solicitado é sinônimo de: nome do documento, tipo de documento, descrição do documento
- Definição de Sinônimos: O campo check da tabela documentos_funcionario_solicitado é sinônimo de: verificado, conferido, status de entrega, confirmação

## Campos

### Identificação

- Definição de Campo: O campo id da tabela documentos_funcionario_solicitado é a chave primária UUID do tipo char(36) que identifica unicamente cada solicitação de documento
- Definição de Campo: O campo candidato_id da tabela documentos_funcionario_solicitado é chave estrangeira char(36) UUID obrigatória que referencia o candidato em candidato_assistidos(id)

### Operacional

- Definição de Campo: O campo documento da tabela documentos_funcionario_solicitado é varchar(100) obrigatório que identifica o nome ou tipo do documento solicitado
- Definição de Campo: O campo check da tabela documentos_funcionario_solicitado é tinyint opcional que indica se o documento foi verificado ou entregue

### Sistema

- Definição de Campo: O campo created_at da tabela documentos_funcionario_solicitado é timestamp opcional que registra a data e hora de criação da solicitação
- Definição de Campo: O campo updated_at da tabela documentos_funcionario_solicitado é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- Definição de Relacionamento: A tabela documentos_funcionario_solicitado se relaciona com candidato_assistidos através do campo candidato_id identificando o candidato ao qual o documento foi solicitado
- Definição de Relacionamento: A tabela documentos_funcionario_solicitado permite rastrear múltiplos documentos para um mesmo candidato através de múltiplos registros

## Valores possíveis

- Definição de Valores Possível: O campo check da tabela documentos_funcionario_solicitado pode ter os valores: NULL (não verificado), 0 (não entregue/não conferido), 1 (entregue/conferido)
- Definição de Valores Possível: O campo documento da tabela documentos_funcionario_solicitado pode conter valores como: "RG", "CPF", "Comprovante de Residência", "Carteira de Trabalho", "Título de Eleitor", "Certificado de Escolaridade", etc.
