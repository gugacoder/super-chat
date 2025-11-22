---
entity: proposta_servicos
type:
  - entity
  - entidade
table_name: proposta_servicos
related_to:
  - propostas
  - servicos
domain: comercial
tags:
  - propostas
  - servicos
  - vendas
  - itens
  - orcamento
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table proposta_servicos

## Descrição Semântica

- PSV-DS-001: A tabela proposta_servicos é responsável por armazenar o relacionamento many-to-many entre propostas e serviços oferecidos
- PSV-DS-002: A tabela proposta_servicos possui chave primária UUID representada pelo campo id
- PSV-DS-003: A tabela proposta_servicos armazena dados sobre proposta, serviço incluído, se é personalizado e se foi escolhido pelo cliente
- PSV-DS-004: A tabela proposta_servicos possui controles de auditoria via campos created_at e updated_at
- PSV-DS-005: A tabela proposta_servicos garante unicidade através do campo id
- PSV-DS-006: A tabela proposta_servicos não possui suporte a multi-tenancy explícito mas herda através da proposta
- PSV-DS-007: A tabela proposta_servicos diferencia serviços padrão de personalizados através do campo is_personalizado
- PSV-DS-008: A tabela proposta_servicos marca serviços selecionados pelo cliente através do campo isEscolhido

## Sinônimos

- PSV-SN-001: A tabela proposta_servicos é sinônimo de: serviço de proposta, serviços de proposta, itens da proposta, serviços cotados, produtos da cotação, linhas do orçamento
- PSV-SN-002: O campo proposta_id da tabela proposta_servicos é sinônimo de: orçamento, cotação, proposta comercial
- PSV-SN-003: O campo servico_id da tabela proposta_servicos é sinônimo de: item, produto, serviço oferecido
- PSV-SN-004: O campo is_personalizado da tabela proposta_servicos é sinônimo de: customizado, sob medida, serviço específico
- PSV-SN-005: O campo isEscolhido da tabela proposta_servicos é sinônimo de: selecionado pelo cliente, aceito, aprovado

## Campos

### Identificação

- PSV-CP-ID-001: O campo id da tabela proposta_servicos é a chave primária char(36) UUID que identifica unicamente cada item da proposta
- PSV-CP-ID-002: O campo proposta_id da tabela proposta_servicos é chave estrangeira char(36) UUID obrigatória que referencia a proposta em propostas(id)
- PSV-CP-ID-003: O campo servico_id da tabela proposta_servicos é chave estrangeira char(36) UUID obrigatória que referencia o serviço em servicos(id)

### Operacional

- PSV-CP-OP-001: O campo is_personalizado da tabela proposta_servicos é tinyint(1) obrigatório com padrão 0 que indica se o serviço é personalizado
- PSV-CP-OP-002: O campo isEscolhido da tabela proposta_servicos é tinyint(1) obrigatório com padrão 0 que indica se o cliente selecionou este serviço

### Sistema

- PSV-CP-SY-001: O campo created_at da tabela proposta_servicos é timestamp opcional que registra quando o serviço foi adicionado à proposta
- PSV-CP-SY-002: O campo updated_at da tabela proposta_servicos é timestamp opcional que registra a última atualização

## Relacionamentos

- PSV-RL-001: A tabela proposta_servicos se relaciona com propostas através do campo proposta_id estabelecendo vínculo many-to-many
- PSV-RL-002: A tabela proposta_servicos se relaciona com servicos através do campo servico_id estabelecendo vínculo many-to-many
- PSV-RL-003: A tabela proposta_servicos possui índice proposta_servicos_proposta_id_foreign para otimizar consultas por proposta
- PSV-RL-004: A tabela proposta_servicos possui índice proposta_servicos_servico_id_foreign para otimizar consultas por serviço

## Valores possíveis

- PSV-VP-001: O campo is_personalizado da tabela proposta_servicos pode ter os valores: 1 (serviço personalizado), 0 (serviço padrão do catálogo)
- PSV-VP-002: O campo isEscolhido da tabela proposta_servicos pode ter os valores: 1 (cliente selecionou/aprovou), 0 (serviço apenas cotado)

## Regras de Negócio

- PSV-RN-001: A tabela proposta_servicos implementa relacionamento many-to-many entre propostas e serviços
- PSV-RN-002: A tabela proposta_servicos permite incluir múltiplos serviços em uma proposta
- PSV-RN-003: A tabela proposta_servicos permite o mesmo serviço aparecer em múltiplas propostas
- PSV-RN-004: A tabela proposta_servicos diferencia serviços padrão de personalizados através do campo is_personalizado
- PSV-RN-005: A tabela proposta_servicos permite marcar quais serviços o cliente efetivamente escolheu através do campo isEscolhido
- PSV-RN-006: A tabela proposta_servicos pode conter serviços não escolhidos representando opções apresentadas ao cliente
- PSV-RN-007: A tabela proposta_servicos é fundamental para composição de propostas comerciais e precificação
- PSV-RN-008: A tabela proposta_servicos facilita criação de propostas com múltiplas opções para o cliente escolher
