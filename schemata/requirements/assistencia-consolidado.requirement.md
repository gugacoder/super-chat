---
module: assistencia
type: requirements
category: assistencia
domain: consolidacao
tags:
  - assistencia
  - consolidacao
  - revisao
  - medicamentos
  - insumos
  - contratantes
  - contratos
created_at: 2025-10-24
modified_at: 2025-11-18
---

# Consolidação - Módulo Assistência

> **Documento de Revisão e Consolidação**
> **Módulo**: Assistência
> **Data**: 2025-10-24
> **Sistema**: PrimeCare - Cia Cuidadores

---

## 📊 Status da Documentação

### Documentos Existentes

1. **requirements/assistencia.md**: RF005-RF084 (80 requisitos)
2. **requirements/medicamentos.md**: RF085-RF101 (17 requisitos)
3. **requirements/insumos.md**: RF102-RF118 (17 requisitos)
4. **requirements/contratantes.md**: RF119-RF144 (26 requisitos)
5. **user_stories/assistencia.md**: US002-US014 (13 stories)
6. **user_stories/medicamentos.md**: US015-US016 (2 stories)

**Total**: 140 requisitos funcionais + 15 user stories

### Rotas Documentadas no SITEMAP

✅ **Completas (10 rotas)**:
- /criar-assistido
- /listar-assistidos
- /criar-medicamento
- /listar-medicamentos
- /criar-insumo
- /listar-insumos
- /criar-contratante
- /listar-contratantes
- /criar-contrato
- /listar-contratos

❌ **Pendentes (8 rotas)**:
- /escalas
- /escala-supervisao
- /recibo-extra
- /relatorios
- /escala (imprimir)
- /imprimir-escala-supervisao
- /listar-candidatos-contratante
- /listar-candidatos-assistido

---

## 🔍 Análise de Validações Backend vs Documentação

### 1. Assistidos (CreateAssistidoRequest.php)

**Campos Obrigatórios no Backend**:
- nome, sexo, data_nascimento, rg, cpf
- estado_civil, profissao, reside, religiao
- cep, logradouro, numero_endereco, bairro, cidade, estado
- tenant_id, contratante_id

**Status**: ✅ Documentação alinhada com código

### 2. Medicamentos (CriarMedicamentoRequest.php)

**Campos Obrigatórios no Backend**:
- nome (max: 100)
- via_administracao
- dosagem

**Campos Opcionais**:
- restricao, descricao, efeitos_colaterais

**Gap Identificado**: ⚠️ Campos `restricao` e `efeitos_colaterais` não documentados

### 3. Insumos (CreateInsumoRequest.php)

**Campos Obrigatórios no Backend**:
- nome (max: 60)
- categoria
- descricao (opcional)

**Status**: ✅ Documentação alinhada

### 4. Contratantes (CriarContratanteRequest.php)

**Campos Obrigatórios no Backend**:
- nome, sexo, data_nascimento, num_celular, email, rg
- cep, logradouro, num_residencia, cidade, estado, bairro
- tenant_id

**Campos Condicionais**:
- cpf OU cnpj (nullable)

**Status**: ✅ Documentação alinhada

### 5. Contratos (CreateContratoRequest.php)

**Campos Obrigatórios no Backend**:
- tenant_id, contratante_id, assistido_id
- data_inicio, valor, tipo_pagamento
- turno, horas_trabalho, tipo_servico, tipo

**Campos Opcionais**:
- renovacao, obs_acordadas, arquivo_contrato, contrato_assinado, dias_usados

**Gap Identificado**: ⚠️ Módulo de Contratos não possui documentação de requirements

---

## 📋 Recomendações

### Documentação Faltante

1. **Criar requirements/contratos.md**
   - Documentar RF145+ para módulo de Contratos
   - Incluir validações de backend identificadas
   - Adicionar regras de negócio para contratos

2. **Criar requirements/escalas.md**
   - Documentar requisitos de escalas
   - Incluir escala de supervisão
   - Documentar recibo de extra

3. **Criar requirements/candidatos.md**
   - Documentar fluxo de candidatos a assistidos
   - Documentar fluxo de candidatos a contratantes

### Atualizações Necessárias

1. **medicamentos.md**:
   - Adicionar RF para campo `restricao`
   - Adicionar RF para campo `efeitos_colaterais`
   - Documentar limite de caracteres (100 para nome)

2. **assistencia.md**:
   - Adicionar campos de saúde identificados na interface:
     - tem_alergia, tipo_sanguineo, peso, altura
     - paciente_anda, usa_fralda, via_alimentacao
     - como_assistido_toma_banho

### Melhorias de Processo

1. **Padronização de Limites**:
   - Documentar todos os limites de caracteres
   - Alinhar limites entre front e back

2. **Validações Server-Side**:
   - Documentar todas as validações customizadas
   - Incluir mensagens de erro personalizadas

3. **Multi-tenancy**:
   - Garantir que todos os requisitos mencionem tenant_id
   - Documentar isolamento de dados

---

## ✅ Pontos Positivos

1. **Organização Clara**: Módulo bem estruturado com separação lógica
2. **Documentação Abrangente**: 140 requisitos documentados
3. **User Stories Detalhadas**: Critérios de sucesso bem definidos
4. **Consistência**: Padrão OSD aplicado consistentemente
5. **4 Dimensões de Cuidado**: Conceito inovador bem documentado

---

## 🎯 Próximos Passos

1. [ ] Documentar módulo de Contratos (RF145-RF160)
2. [ ] Documentar módulo de Escalas (RF161-RF180)
3. [ ] Documentar módulo de Candidatos (RF181-RF190)
4. [ ] Atualizar medicamentos.md com campos faltantes
5. [ ] Criar user stories para Contratos (US018-US020)
6. [ ] Validar campos de saúde adicionais em assistidos

---

**Última Revisão**: 2025-10-24
**Revisor**: Sistema de Análise Automatizada
**Status Geral**: 🟡 Bom, com melhorias identificadas