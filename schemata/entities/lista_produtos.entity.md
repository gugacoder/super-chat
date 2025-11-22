---
entity: lista_produtos
type:
  - entity
  - entidade
domain: operacional
table_name: lista_produtos
related_to:
  - assistidos
  - funcionarios
tags:
  - assistencia
  - produtos
  - suprimentos
  - estoque
  - assistido
  - compras
created_at: 2025-01-17
modified_at: 2025-11-21
---

# Table lista_produtos

## Descrição Semântica

- LPR-DS-001: Definição de Tabela: A tabela lista_produtos é responsável por armazenar listas de produtos necessários para cada assistido
- LPR-DS-003: Definição de Tabela: A tabela lista_produtos possui chave primária UUID representada pelo campo id
- LPR-DS-004: Definição de Tabela: A tabela lista_produtos armazena dados sobre produtos, quantidades, observações e status de comunicação
- LPR-DS-005: Definição de Tabela: A tabela lista_produtos possui controles de auditoria via campos created_at e updated_at
- LPR-DS-006: Definição de Tabela: A tabela lista_produtos garante unicidade através do campo id (chave primária)
- LPR-DS-007: Definição de Tabela: A tabela lista_produtos mantém informações sobre produtos de higiene, limpeza, alimentação e outros insumos necessários ao cuidado
- LPR-DS-008: Definição de Tabela: A tabela lista_produtos permite rastrear quem solicitou cada produto através do campo funcionario_id
- LPR-DS-009: Definição de Tabela: A tabela lista_produtos facilita a gestão de suprimentos e comunicação com familiares sobre necessidades de reposição
- LPR-DS-010: Definição de Tabela: A tabela lista_produtos possui DELETE CASCADE sendo removida automaticamente quando assistido é excluído

- LPR-DS-011: Definição de Tabela: A tabela lista_produtos permite gerenciar necessidades de reposição de produtos para cada assistido
- LPR-DS-012: Definição de Tabela: A tabela lista_produtos exige referência válida a um assistido através do assistido_id obrigatório
- LPR-DS-013: Definição de Tabela: A tabela lista_produtos possui DELETE CASCADE no relacionamento com assistidos removendo itens quando o assistido é excluído
- LPR-DS-014: Definição de Tabela: O campo funcionario_id da tabela lista_produtos é opcional permitindo registros não vinculados a um funcionário específico
- LPR-DS-015: Definição de Tabela: O campo relatorio_enviado da tabela lista_produtos controla se a solicitação de produtos foi comunicada aos familiares ou responsáveis
- LPR-DS-015: Definição de Tabela: A tabela lista_produtos facilita a comunicação com familiares sobre necessidades de compra de suprimentos
- LPR-DS-016: Definição de Tabela: A tabela lista_produtos permite múltiplos produtos solicitados para o mesmo assistido viabilizando gestão completa de suprimentos
- LPR-DS-017: Definição de Tabela: O campo observacao da tabela lista_produtos permite adicionar especificações sobre marca, tipo, preferências ou instruções especiais para aquisição

## Sinônimos

- LPR-SN-001: Definição de Sinônimos: A tabela lista_produtos é sinônimo de: lista de produto, listas de produtos, lista de compras, necessidades de produtos, lista de suprimentos, itens necessários
- LPR-SN-002: Definição de Sinônimos: O campo assistido_id da tabela lista_produtos é sinônimo de: identificador do assistido, referência ao paciente, ID do cliente
- LPR-SN-003: Definição de Sinônimos: O campo nome da tabela lista_produtos é sinônimo de: produto, item, artigo, descrição do produto
- LPR-SN-004: Definição de Sinônimos: O campo quantidade da tabela lista_produtos é sinônimo de: qtd, volume, unidades necessárias
- LPR-SN-005: Definição de Sinônimos: O campo relatorio_enviado da tabela lista_produtos é sinônimo de: notificação enviada, comunicado aos responsáveis, aviso enviado
- LPR-SN-006: Definição de Sinônimos: O campo funcionario_id da tabela lista_produtos é sinônimo de: solicitante, requisitante, quem solicitou

## Campos

### Identificação
- LPR-CP-ID-001: O campo id da tabela lista_produtos é a chave primária do tipo char(36) UUID que identifica unicamente cada item de produto
- LPR-CP-ID-002: O campo assistido_id da tabela lista_produtos é chave estrangeira char(36) UUID obrigatória que referencia a tabela assistidos
- LPR-CP-ID-003: O campo funcionario_id da tabela lista_produtos é chave estrangeira char(36) UUID opcional que referencia a tabela funcionarios

### Operacional
- LPR-CP-OP-001: O campo nome da tabela lista_produtos é varchar(60) obrigatório que identifica o produto necessário
- LPR-CP-OP-002: O campo quantidade da tabela lista_produtos é varchar(60) opcional que especifica a quantidade ou volume necessário
- LPR-CP-OP-003: O campo observacao da tabela lista_produtos é text opcional que armazena informações adicionais sobre o produto
- LPR-CP-OP-004: O campo relatorio_enviado da tabela lista_produtos é tinyint com padrão 0 que indica se a solicitação foi comunicada aos responsáveis

### Sistema
- LPR-CP-SY-001: O campo created_at da tabela lista_produtos é timestamp opcional que registra a data e hora de criação da solicitação
- LPR-CP-SY-002: O campo updated_at da tabela lista_produtos é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- LPR-RL-001: Definição de Relacionamento: A tabela lista_produtos se relaciona com a tabela assistidos através do campo assistido_id com DELETE CASCADE removendo produtos quando assistido é excluído
- LPR-RL-002: Definição de Relacionamento: A tabela lista_produtos se relaciona com a tabela funcionarios através do campo funcionario_id identificando quem solicitou o produto
- LPR-RL-003: Definição de Relacionamento: A tabela lista_produtos permite rastrear qual funcionário identificou a necessidade do produto através de funcionario_id opcional

## Valores possíveis

- LPR-VP-001: Definição de Valores Possível: O campo relatorio_enviado da tabela lista_produtos pode ter os valores: 0 (não enviado - padrão) ou 1 (enviado aos responsáveis)
- LPR-VP-002: Definição de Valores Possível: O campo nome da tabela lista_produtos pode conter valores como: Fraldas geriátricas, Lenços umedecidos, Shampoo, Sabonete, Papel higiênico, Luvas descartáveis
- LPR-VP-003: Definição de Valores Possível: O campo quantidade da tabela lista_produtos pode conter valores como: 1 pacote, 2 unidades, 500ml, 1 caixa com 100 unidades
- LPR-VP-004: Definição de Valores Possível: O campo nome da tabela lista_produtos aceita até 60 caracteres para identificação do produto


