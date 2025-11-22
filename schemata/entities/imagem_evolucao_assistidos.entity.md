---
entity: imagem_evolucao_assistidos
type:
  - entity
  - entidade
domain: documentacao_cuidados
table_name: imagem_evolucao_assistidos
related_to:
  - assistidos
  - guardioes_assistidos
  - unidades
tags:
  - imagem
  - evolucao
  - assistido
  - guardiao
  - foto
  - multi_tenancy
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table imagem_evolucao_assistidos

## Descrição Semântica

- IEA-DS-001: Definição de Tabela: A tabela imagem_evolucao_assistidos é responsável por armazenar referências a imagens relacionadas à evolução clínica dos assistidos
- IEA-DS-003: Definição de Tabela: A tabela imagem_evolucao_assistidos possui chave primária UUID representada pelo campo id
- IEA-DS-004: Definição de Tabela: A tabela imagem_evolucao_assistidos armazena dados sobre imagens capturadas por guardiões durante plantões diurnos ou noturnos
- IEA-DS-005: Definição de Tabela: A tabela imagem_evolucao_assistidos possui controles de auditoria via campos created_at e updated_at
- IEA-DS-006: Definição de Tabela: A tabela imagem_evolucao_assistidos garante unicidade através do campo id (chave primária)
- IEA-DS-007: Definição de Tabela: A tabela imagem_evolucao_assistidos suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- IEA-DS-008: Definição de Tabela: A tabela imagem_evolucao_assistidos mantém vínculo obrigatório com assistidos, guardiões e unidades
- IEA-DS-009: Definição de Tabela: A tabela imagem_evolucao_assistidos permite categorizar imagens por turno de trabalho (diurno ou noturno)
- IEA-DS-010: Definição de Tabela: A tabela imagem_evolucao_assistidos armazena metadados de imagens para documentação visual da evolução do assistido

- IEA-DS-011: Definição de Tabela: A tabela imagem_evolucao_assistidos exige vinculação obrigatória a um assistido, guardião e unidade válidos
- IEA-DS-012: Definição de Tabela: A tabela imagem_evolucao_assistidos requer que o campo caminho seja preenchido apontando para o local da imagem
- IEA-DS-013: Definição de Tabela: A tabela imagem_evolucao_assistidos implementa multi-tenancy obrigatório através do campo tenant_id
- IEA-DS-014: Definição de Tabela: A tabela imagem_evolucao_assistidos permite categorizar imagens por turno através dos campos diurno e noturno
- IEA-DS-015: Definição de Tabela: A tabela imagem_evolucao_assistidos armazena apenas metadados sendo o conteúdo binário da imagem armazenado no sistema de arquivos referenciado por caminho
- IEA-DS-016: Definição de Tabela: A tabela imagem_evolucao_assistidos permite rastreabilidade de quem registrou cada imagem através do campo guardiao_id
- IEA-DS-017: Definição de Tabela: A tabela imagem_evolucao_assistidos é essencial para documentação visual da evolução clínica e condições do assistido **[PHI]**
- IEA-DS-017: Definição de Tabela: A tabela imagem_evolucao_assistidos permite que uma imagem seja categorizada como diurna, noturna, ambas ou nenhuma através de campos independentes
- IEA-DS-018: Definição de Tabela: A tabela imagem_evolucao_assistidos facilita a comunicação visual entre guardiões e equipes médicas sobre a condição do assistido
- IEA-DS-019: Definição de Tabela: A tabela imagem_evolucao_assistidos permite registro temporal através do campo created_at para acompanhamento cronológico da evolução

## Sinônimos

- IEA-SN-001: Definição de Sinônimos: A tabela imagem_evolucao_assistidos é sinônimo de: imagem de evolução do assistido, imagens de evolução dos assistidos, imagens de evolução, fotos de acompanhamento, registro fotográfico de cuidados, documentação visual
- IEA-SN-002: Definição de Sinônimos: O campo caminho da tabela imagem_evolucao_assistidos é sinônimo de: path da imagem, localização do arquivo, diretório da foto, URL da imagem
- IEA-SN-003: Definição de Sinônimos: O campo diurno da tabela imagem_evolucao_assistidos é sinônimo de: turno dia, plantão diurno, período diurno, manhã/tarde
- IEA-SN-004: Definição de Sinônimos: O campo noturno da tabela imagem_evolucao_assistidos é sinônimo de: turno noite, plantão noturno, período noturno
- IEA-SN-005: Definição de Sinônimos: O campo guardiao_id da tabela imagem_evolucao_assistidos é sinônimo de: ID do cuidador, referência do guardião, identificador do profissional

## Campos

### Identificação
- IEA-CP-ID-001: O campo id da tabela imagem_evolucao_assistidos é a chave primária do tipo char(36) UUID que identifica unicamente cada imagem de evolução
- IEA-CP-ID-002: O campo assistido_id da tabela imagem_evolucao_assistidos é chave estrangeira char(36) UUID obrigatória que referencia o assistido ao qual a imagem pertence
- IEA-CP-ID-003: O campo guardiao_id da tabela imagem_evolucao_assistidos é chave estrangeira char(36) UUID obrigatória que referencia o guardião que registrou a imagem

### Documento
- IEA-CP-DC-001: O campo caminho da tabela imagem_evolucao_assistidos é varchar(250) obrigatório que armazena o caminho completo onde a imagem está armazenada

### Operacional
- IEA-CP-OP-001: O campo diurno da tabela imagem_evolucao_assistidos é tinyint(1) obrigatório com valor padrão 0 que indica se a imagem foi registrada durante o turno diurno
- IEA-CP-OP-002: O campo noturno da tabela imagem_evolucao_assistidos é tinyint(1) obrigatório com valor padrão 0 que indica se a imagem foi registrada durante o turno noturno

### Sistema
- IEA-CP-SY-001: O campo tenant_id da tabela imagem_evolucao_assistidos é chave estrangeira bigint unsigned obrigatória que referencia a unidade em unidades(id)
- IEA-CP-SY-002: O campo created_at da tabela imagem_evolucao_assistidos é timestamp opcional que registra a data e hora de criação do registro
- IEA-CP-SY-003: O campo updated_at da tabela imagem_evolucao_assistidos é timestamp opcional que registra a data e hora da última atualização

## Relacionamentos

- IEA-RL-001: Definição de Relacionamento: A tabela imagem_evolucao_assistidos se relaciona com a tabela assistidos através do campo assistido_id identificando o paciente relacionado à imagem
- IEA-RL-002: Definição de Relacionamento: A tabela imagem_evolucao_assistidos se relaciona com a tabela guardioes_assistidos através do campo guardiao_id identificando quem registrou a imagem
- IEA-RL-003: Definição de Relacionamento: A tabela imagem_evolucao_assistidos se relaciona com a tabela unidades através do campo tenant_id para isolamento multi-tenant
- IEA-RL-004: Definição de Relacionamento: A tabela imagem_evolucao_assistidos possui relacionamento N:1 com assistidos onde um assistido pode ter múltiplas imagens de evolução
- IEA-RL-005: Definição de Relacionamento: A tabela imagem_evolucao_assistidos possui relacionamento N:1 com guardioes_assistidos onde um guardião pode registrar múltiplas imagens
- IEA-RL-006: Definição de Relacionamento: A tabela imagem_evolucao_assistidos possui constraint de chave estrangeira imagem_evolucao_assistidos_assistido_id_foreign
- IEA-RL-007: Definição de Relacionamento: A tabela imagem_evolucao_assistidos possui constraint de chave estrangeira imagem_evolucao_assistidos_guardiao_id_foreign
- IEA-RL-008: Definição de Relacionamento: A tabela imagem_evolucao_assistidos possui constraint de chave estrangeira imagem_evolucao_assistidos_tenant_id_foreign

## Valores possíveis

- IEA-VP-001: Definição de Valores Possível: O campo diurno da tabela imagem_evolucao_assistidos pode ter os valores: 0 (não é turno diurno) ou 1 (é turno diurno)
- IEA-VP-002: Definição de Valores Possível: O campo noturno da tabela imagem_evolucao_assistidos pode ter os valores: 0 (não é turno noturno) ou 1 (é turno noturno)
- IEA-VP-003: Definição de Valores Possível: O campo caminho da tabela imagem_evolucao_assistidos pode conter caminhos relativos ou absolutos para o sistema de armazenamento de arquivos com até 250 caracteres
- IEA-VP-004: Definição de Valores Possível: A tabela imagem_evolucao_assistidos permite que campos diurno e noturno tenham valor padrão 0 criando novos registros sem turno definido por padrão


