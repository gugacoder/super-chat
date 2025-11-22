# Padrão de Documentação de Entidades - Guia de Referência

## Objetivo
Documentar entidades do banco de dados de forma estruturada para permitir busca semântica eficiente e compreensão completa do modelo de dados.

## Estrutura do Arquivo

### 1. Frontmatter YAML (obrigatório)
```yaml
---
entity: {nome_da_entidade}
type:
  - entity
  - entidade
domain: {dominio_em_portugues}
table_name: {nome_da_tabela}
related_to:
  - {tabela_relacionada_1}
  - {tabela_relacionada_2}
tags:
  - {tag_relevante_1}
  - {tag_relevante_2}
created_at: YYYY-MM-DD
modified_at: YYYY-MM-DD
---
```

**Campos importantes:**
- `entity`: Nome da entidade (sem prefixos, minúsculo)
- `type`: SEMPRE usar array com `entity` e `entidade` (inglês + português)
- `domain`: Domínio de negócio EM PORTUGUÊS (ex: recursos_humanos, documentacao_cuidados, financeiro, operacional)
- `table_name`: Nome exato da tabela no banco
- `related_to`: Listar TODAS as tabelas com foreign keys
- `tags`: Conceitos-chave em português, usar underscore para palavras compostas
- `created_at` / `modified_at`: Datas no formato ISO (YYYY-MM-DD)

**Exemplos de domains em português:**
- `recursos_humanos` - RH, funcionários, demissões
- `documentacao_cuidados` - Registros de saúde, alimentação, medicação
- `financeiro` - Pagamentos, contas, orçamentos
- `operacional` - Operações gerais, configurações
- `cadastro` - Dados mestres, entidades base
- `auditoria` - Logs, rastreabilidade

### 2. Sistema de Siglas

**Formato:** `{PREFIXO}-{CATEGORIA}-{NÚMERO}`

**Prefixo da tabela:**
- 3 letras (preferido): DEM, ALM, ASS
- 5 letras (se necessário): DEMIS, ALIM

**Categorias fixas:**
- `DS` - Descrição Semântica
- `SN` - Sinônimos  
- `CP` - Campos
- `RL` - Relacionamentos
- `VP` - Valores Possíveis
- `RN` - Regras de Negócio

**Numeração:** Sequencial com 3 dígitos (001, 002, 003...)

### 3. Seções do Documento

#### 3.1 Descrição Semântica (DS)
**Propósito:** Visão geral da tabela

**Estrutura padrão (9 linhas):**
```markdown
- {XXX}-DS-001: A tabela {nome} é responsável por {propósito principal}
- {XXX}-DS-002: A tabela {nome} possui chave primária {tipo} representada pelo campo {campo}
- {XXX}-DS-003: A tabela {nome} armazena dados sobre {principais informações}
- {XXX}-DS-004: A tabela {nome} possui controles de auditoria via campos {campos}
- {XXX}-DS-005: A tabela {nome} garante unicidade através do campo {campo}
- {XXX}-DS-006: A tabela {nome} suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- {XXX}-DS-007: A tabela {nome} {característica relevante 1}
- {XXX}-DS-008: A tabela {nome} {característica relevante 2}
- {XXX}-DS-009: A tabela {nome} contém {N} registros no ambiente de produção indicando {interpretação}
```

**Regra crítica:** SEMPRE mencionar "A tabela {nome}" no início de cada linha

#### 3.2 Sinônimos (SN)
**Propósito:** Mapear linguagem natural para termos técnicos

**Padrão:**
```markdown
- {XXX}-SN-001: A tabela {nome} é sinônimo de: {sin1}, {sin2}, {sin3}
- {XXX}-SN-002: O campo {campo} da tabela {nome} é sinônimo de: {sin1}, {sin2}
```

**Regra crítica:** 
- Para tabela: "A tabela {nome} é sinônimo de:"
- Para campos: "O campo {campo} da tabela {nome} é sinônimo de:"
- Sempre mencionar a tabela para contexto semântico

**Dica:** Pensar em como usuários de negócio falariam (ex: "rescisão", "desligamento", "saída")

#### 3.3 Campos (CP)
**Propósito:** Documentar cada campo em detalhe

**Organizar por subcategorias:**
```markdown
### Identificação
- {XXX}-CP-ID-{N}: O campo {campo} da tabela {nome} é {descrição completa}

### Operacional  
- {XXX}-CP-OP-{N}: O campo {campo} da tabela {nome} é {descrição completa}

### Outros
- {XXX}-CP-OT-{N}: O campo {campo} da tabela {nome} é {descrição completa}

### Sistema
- {XXX}-CP-SY-{N}: O campo {campo} da tabela {nome} é {descrição completa}
```

**Informações obrigatórias por campo:**
- Tipo de dado (char(36), varchar(256), date, etc)
- Obrigatoriedade (obrigatório/opcional)
- Se é chave (primária/estrangeira)
- Propósito funcional

**Regra crítica:** "O campo {campo} da tabela {nome}"

#### 3.4 Relacionamentos (RL)
**Propósito:** Mapear relacionamentos, índices e constraints

**Estrutura:**
```markdown
- {XXX}-RL-001: A tabela {nome} se relaciona com {tabela_destino} através do campo {campo} {propósito}
- {XXX}-RL-002: A tabela {nome} possui índice {nome_indice} para otimizar consultas por {campo}
- {XXX}-RL-003: A tabela {nome} possui constraint {nome_constraint} com foreign key para {tabela}(campo)
```

**Cobrir:**
- Relacionamentos (N:1, 1:N, N:N)
- Índices de performance
- Constraints e foreign keys
- ON DELETE/UPDATE behaviors

#### 3.5 Valores Possíveis (VP)
**Propósito:** Enumerar valores aceitos ou formatos

**Exemplos:**
```markdown
- {XXX}-VP-001: O campo {campo} da tabela {nome} pode ter valores como: 1 (desc), 2 (desc), 3 (desc)
- {XXX}-VP-002: O campo {campo} da tabela {nome} aceita até {N} caracteres
- {XXX}-VP-003: O campo {campo} da tabela {nome} aceita datas no formato: YYYY-MM-DD
```

**Quando incluir:**
- Campos enumerados (tinyint, enum)
- Limitações de tamanho
- Formatos específicos
- Ranges permitidos

#### 3.6 Regras de Negócio (RN)
**Propósito:** Documentar lógica de negócio e uso da tabela

**Exemplos:**
```markdown
- {XXX}-RN-001: A tabela {nome} registra formalmente {processo de negócio}
- {XXX}-RN-002: A tabela {nome} permite {funcionalidade}
- {XXX}-RN-003: A tabela {nome} rastreia {o quê} através do campo {campo}
- {XXX}-RN-004: A tabela {nome} possui {característica técnica} garantindo {benefício}
- {XXX}-RN-005: A tabela {nome} é fundamental para {processo macro}
```

**Cobrir:**
- Processos de negócio suportados
- Integrações com outros sistemas
- Impacto operacional
- Segurança e compliance (PHI, LGPD, etc)

## Princípios de Qualidade

### ✅ SEMPRE FAZER:
1. Mencionar explicitamente "a tabela {nome}" ou "o campo {campo} da tabela {nome}" em CADA linha
2. Usar linguagem clara e objetiva
3. Incluir informações do arquivo SQL (tipos, constraints, índices)
4. Pensar em sinônimos de linguagem natural
5. Documentar volume de dados (contagem de registros)
6. Marcar características especiais com **[TAG]** (ex: **[MULTI-TENANCY]**, **[PHI]**)
7. Domain SEMPRE em português com underscore

### ❌ NUNCA FAZER:
1. Escrever linhas genéricas sem mencionar a tabela
2. Omitir relacionamentos ou constraints
3. Usar jargão técnico sem contexto
4. Deixar seções vazias
5. Repetir informações sem valor agregado
6. Colocar domain em inglês

## Workflow Sugerido

1. **Análise do SQL:** Ler completamente o arquivo .sql
2. **Frontmatter:** Preencher metadados base (lembrar: type array, domain em português)
3. **Descrição Semântica:** Visão macro da tabela (9 statements padrão)
4. **Sinônimos:** Brainstorm de termos naturais
5. **Campos:** Documentar campo por campo organizando por categoria
6. **Relacionamentos:** Extrair FKs, índices e constraints do SQL
7. **Valores Possíveis:** Identificar enums e formatos
8. **Regras de Negócio:** Conectar com processos de negócio reais
9. **Revisão:** Verificar se todas as linhas mencionam a tabela

## Exemplo de Qualidade

✅ **BOM:**
```markdown
- DEM-SN-002: O campo funcionario_id da tabela demissoes é sinônimo de: empregado demitido, colaborador desligado, ex-funcionário
```

❌ **RUIM:**
```markdown
- DEM-SN-002: É sinônimo de: empregado demitido
```

**Por quê?** A linha boa é autocontida e carrega contexto semântico completo para busca vetorial.

## Tags de Qualidade

Use estas tags quando aplicável:
- **[MULTI-TENANCY]** - Tabela com isolamento por tenant
- **[PHI]** - Protected Health Information (dados de saúde)
- **[PII]** - Personally Identifiable Information
- **[LGPD]** - Dados sujeitos à LGPD
- **[AUDIT]** - Tabela de auditoria
- **[SOFT-DELETE]** - Usa soft delete
- **[CRITICAL]** - Tabela crítica para operação

## Checklist Final

Antes de finalizar, verificar:
- [ ] Frontmatter completo com type array: [entity, entidade]
- [ ] Domain em português com underscore
- [ ] Todas as foreign keys em `related_to`
- [ ] Tags em português relevantes ao domínio
- [ ] Todas as linhas mencionam explicitamente a tabela
- [ ] Seção DS tem 9 statements padrão
- [ ] Todos os campos do SQL documentados
- [ ] Todos os relacionamentos/FKs mapeados
- [ ] Índices documentados
- [ ] Regras de negócio conectam com valor real
- [ ] Volume de dados mencionado (se disponível)