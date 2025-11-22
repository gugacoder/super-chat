---
entity: contatos_emergenciais_assistidos
type:
  - entity
  - entidade
table_name: contatos_emergenciais_assistidos
related_to:
  - assistidos
  - unidades
domain: assistencia
tags:
  - contatos_emergencia
  - assistidos
  - familiares
  - responsaveis
  - comunicacao
  - seguranca
created_at: 2025-01-17
modified_at: 2025-01-17
---

# Table contatos_emergenciais_assistidos

## Descrição Semântica

- CEA-DS-001: A tabela contatos_emergenciais_assistidos é responsável por armazenar informações de contato de pessoas a serem acionadas em situações de emergência relacionadas aos assistidos
- CEA-DS-002: A tabela contatos_emergenciais_assistidos possui chave primária UUID representada pelo campo id
- CEA-DS-003: A tabela contatos_emergenciais_assistidos armazena dados sobre nome, telefones, grau de parentesco e país de origem dos contatos emergenciais
- CEA-DS-004: A tabela contatos_emergenciais_assistidos possui controles de auditoria via campos created_at e updated_at
- CEA-DS-005: A tabela contatos_emergenciais_assistidos garante que cada contato esteja vinculado a um assistido específico através de chave estrangeira obrigatória
- CEA-DS-006: A tabela contatos_emergenciais_assistidos suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- CEA-DS-007: A tabela contatos_emergenciais_assistidos mantém informações de múltiplos números telefônicos (celular e fixo) para maior alcance em emergências
- CEA-DS-008: A tabela contatos_emergenciais_assistidos é automaticamente excluída quando o assistido associado é removido (CASCADE)
- CEA-DS-010: A tabela contatos_emergenciais_assistidos suporta contatos internacionais através do campo origem_telefone com código do país

## Sinônimos

- CEA-SN-001: A tabela contatos_emergenciais_assistidos é sinônimo de: contato emergencial assistido, contatos de emergência, responsáveis em emergência, pessoas para acionar, contatos prioritários, familiares emergenciais
- CEA-SN-002: O campo nome da tabela contatos_emergenciais_assistidos é sinônimo de: nome do contato, identificação, nome completo, nome do responsável
- CEA-SN-003: O campo numero_celular da tabela contatos_emergenciais_assistidos é sinônimo de: telefone móvel, celular, whatsapp, telefone principal
- CEA-SN-004: O campo numero_fixo da tabela contatos_emergenciais_assistidos é sinônimo de: telefone residencial, telefone alternativo, telefone secundário
- CEA-SN-005: O campo grau_parentesco da tabela contatos_emergenciais_assistidos é sinônimo de: vínculo familiar, relação, parentesco, tipo de relacionamento
- CEA-SN-006: O campo origem_telefone da tabela contatos_emergenciais_assistidos é sinônimo de: código do país, DDI, código internacional, país do telefone
- CEA-SN-007: O campo assistido_id da tabela contatos_emergenciais_assistidos é sinônimo de: paciente, beneficiário, cliente assistido

## Campos

### Identificação (CP-ID)

- CEA-CP-ID-001: O campo id da tabela contatos_emergenciais_assistidos é a chave primária do tipo UUID (char 36) que identifica unicamente cada contato emergencial
- CEA-CP-ID-002: O campo assistido_id da tabela contatos_emergenciais_assistidos é chave estrangeira do tipo UUID (char 36) obrigatória que vincula o contato ao assistido
- CEA-CP-ID-003: O campo tenant_id da tabela contatos_emergenciais_assistidos é chave estrangeira do tipo bigint unsigned que identifica a unidade proprietária do registro

### Dados Pessoais (CP-PS)

- CEA-CP-PS-001: O campo nome da tabela contatos_emergenciais_assistidos é do tipo varchar(60) obrigatório que armazena o nome completo da pessoa de contato emergencial
- CEA-CP-PS-002: O campo grau_parentesco da tabela contatos_emergenciais_assistidos é do tipo tinyint nullable que identifica o tipo de vínculo familiar ou relação com o assistido

### Contato (CP-CT)

- CEA-CP-CT-001: O campo numero_celular da tabela contatos_emergenciais_assistidos é do tipo varchar(20) nullable que armazena o número de telefone celular do contato
- CEA-CP-CT-002: O campo numero_fixo da tabela contatos_emergenciais_assistidos é do tipo varchar(20) nullable que armazena o número de telefone fixo do contato
- CEA-CP-CT-003: O campo origem_telefone da tabela contatos_emergenciais_assistidos é do tipo varchar(10) obrigatório com valor padrão '55' que armazena o código do país (DDI) dos telefones

### Sistema (CP-SY)

- CEA-CP-SY-001: O campo created_at da tabela contatos_emergenciais_assistidos é do tipo timestamp nullable que registra quando o contato foi cadastrado
- CEA-CP-SY-002: O campo updated_at da tabela contatos_emergenciais_assistidos é do tipo timestamp nullable que registra a última atualização do contato
- CEA-CP-SY-003: O campo tenant_id da tabela contatos_emergenciais_assistidos implementa isolamento multi-tenant garantindo que cada unidade tenha seus próprios registros de contatos **[MULTI-TENANCY]**

## Relacionamentos

- CEA-RL-001: A tabela contatos_emergenciais_assistidos se relaciona com assistidos através do campo assistido_id em relacionamento muitos-para-um obrigatório
- CEA-RL-002: A tabela contatos_emergenciais_assistidos se relaciona com unidades através do campo tenant_id em relacionamento muitos-para-um obrigatório
- CEA-RL-003: A tabela contatos_emergenciais_assistidos permite exclusão em cascata ao remover assistido vinculado (ON DELETE CASCADE)
- CEA-RL-004: A tabela contatos_emergenciais_assistidos suporta múltiplos contatos por assistido em relacionamento um-para-muitos

## Valores possíveis

- CEA-VP-001: O campo grau_parentesco da tabela contatos_emergenciais_assistidos pode ter valores numéricos representando: 1 (Pai/Mãe), 2 (Filho/Filha), 3 (Cônjuge), 4 (Irmão/Irmã), 5 (Avô/Avó), 6 (Neto/Neta), 7 (Tio/Tia), 8 (Sobrinho/Sobrinha), 9 (Amigo), 10 (Outro), NULL (não informado)
- CEA-VP-002: O campo origem_telefone da tabela contatos_emergenciais_assistidos pode ter valores como: '55' (Brasil - padrão), '1' (EUA/Canadá), '351' (Portugal), '54' (Argentina), entre outros códigos de país
- CEA-VP-003: O campo numero_celular da tabela contatos_emergenciais_assistidos pode conter números no formato nacional ou internacional (ex: '11987654321', '+5511987654321')
- CEA-VP-004: O campo numero_fixo da tabela contatos_emergenciais_assistidos pode conter números no formato nacional ou internacional (ex: '1133334444', '+551133334444')
- CEA-VP-005: O campo nome da tabela contatos_emergenciais_assistidos pode ter até 60 caracteres

## Regras de Negócio

- CEA-RN-001: A tabela contatos_emergenciais_assistidos exige que pelo menos um número de telefone (celular ou fixo) seja preenchido (validação em nível de aplicação)
- CEA-RN-002: A tabela contatos_emergenciais_assistidos permite múltiplos contatos emergenciais para o mesmo assistido sem restrição de quantidade
- CEA-RN-003: A tabela contatos_emergenciais_assistidos é excluída automaticamente quando o assistido vinculado é removido (CASCADE)
- CEA-RN-004: A tabela contatos_emergenciais_assistidos deve manter os números telefônicos em formato que permita discagem direta em emergências
- CEA-RN-005: A tabela contatos_emergenciais_assistidos com origem_telefone diferente de '55' representa contatos internacionais
- CEA-RN-006: A tabela contatos_emergenciais_assistidos deve priorizar numero_celular sobre numero_fixo quando ambos estiverem disponíveis
- CEA-RN-007: A tabela contatos_emergenciais_assistidos com grau_parentesco preenchido permite identificação rápida do tipo de vínculo em situações críticas
- CEA-RN-008: A tabela contatos_emergenciais_assistidos deve ter os contatos ordenados por prioridade (normalmente por grau de parentesco mais próximo)
- CEA-RN-009: A tabela contatos_emergenciais_assistidos é fundamental para protocolos de segurança, comunicação em emergências médicas e notificações críticas
- CEA-RN-010: A tabela contatos_emergenciais_assistidos pode ser utilizada para comunicação de eventos importantes relacionados ao assistido além de emergências
