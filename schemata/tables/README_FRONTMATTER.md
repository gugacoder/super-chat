# Frontmatter YAML - Schema Database

Este diretório contém 135 arquivos SQL com definições de tabelas do banco de dados `ciaprime`.

## Estrutura do Frontmatter

Todos os arquivos SQL neste diretório foram anotados com frontmatter YAML seguindo o padrão:

```yaml
---
entity: nome_tabela
type: entity
table_name: nome_tabela
related_to:
  - tabela_relacionada1
  - tabela_relacionada2
domain: dominio
tags:
  - tag1
  - tag2
created_at: 2025-11-18
modified_at: 2025-11-18
---
```

## Domínios

Os arquivos são organizados em 8 domínios:

### 1. Sistema (40 tabelas - 29.6%)
Infraestrutura técnica, logs, migrações, jobs, permissões.

### 2. Pessoas (21 tabelas - 15.6%)
Cadastros de pessoas: assistidos, funcionários, candidatos, contratantes, dependentes.

### 3. Operacional (17 tabelas - 12.6%)
Gestão de operações: escalas, pontos, férias, folha de pagamento, ocorrências.

### 4. Financeiro (17 tabelas - 12.6%)
Gestão financeira: contratos, contas a pagar/receber, movimentações, centros de custo.

### 5. Comunicação (16 tabelas - 11.9%)
Mensagens, WhatsApp, contatos, propostas, feedbacks.

### 6. Configuração (12 tabelas - 8.9%)
Configurações de funcionalidades específicas do sistema.

### 7. Saúde (6 tabelas - 4.4%)
Área de saúde e cuidados: medicamentos, diagnósticos, alimentação, higiene.

### 8. Documentos (6 tabelas - 4.4%)
Gestão de documentos e processos admissionais.

## Estatísticas

- **Total de tabelas:** 135
- **Tabelas com relacionamentos:** 94 (69.6%)
- **Tabelas sem relacionamentos:** 41 (30.4%)
- **Data de processamento:** 2025-11-18

## Uso

O frontmatter permite:

1. **Busca por domínio:** Filtrar tabelas por área de negócio
2. **Navegação por relacionamentos:** Entender dependências entre tabelas
3. **Categorização por tags:** Agrupar tabelas por funcionalidade
4. **Metadados estruturados:** Facilitar indexação e busca

## Exemplos

### Buscar tabelas do domínio financeiro
```bash
grep -l "domain: financeiro" *.sql
```

### Buscar tabelas relacionadas a assistidos
```bash
grep -l "assistido" *.sql
```

### Buscar tabelas com relacionamentos
```bash
grep -A 5 "related_to:" *.sql | grep "ciaprime\."
```

## Convenções de Tags

- **assistido, paciente, beneficiario:** Dados de assistidos/pacientes
- **funcionario, colaborador, rh:** Recursos humanos
- **contrato, financeiro:** Gestão financeira e contratos
- **escala, agendamento, calendario:** Gestão de escalas
- **documento, arquivo:** Gestão documental
- **medicamento, farmacia, prescricao:** Área farmacêutica
- **log, auditoria, monitoramento:** Logs e rastreabilidade
- **configuracao, sistema:** Configurações técnicas

## Manutenção

Ao adicionar novos arquivos SQL:

1. Siga o padrão de frontmatter estabelecido
2. Classifique no domínio apropriado
3. Adicione tags relevantes
4. Documente relacionamentos (FOREIGN KEYs)
5. Mantenha as datas atualizadas

## Relatórios

Para relatório detalhado do processamento, consulte:
- `.tmp/FRONTMATTER_REPORT.md` - Relatório em Markdown
- `.tmp/frontmatter-report.json` - Dados estruturados em JSON

---

Última atualização: 2025-11-18
