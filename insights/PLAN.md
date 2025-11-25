# PLAN REVISADO - Formulação de Perguntas Estratégicas para Base de Dados

> **Objetivo**: Formular 3-5 perguntas perfeitas que, quando executadas na base CiaPrime, revelem insights transformacionais
> **Método**: Análise rápida → Hipótese → Pergunta → Validação
> **Entrega**: Documento conciso com perguntas prontas para execução

---

## 🎯 FASE ÚNICA: FORMULAÇÃO DIRETA (2-4h total)

### Passo 1: Entender o Modelo de Dados (30min)
- [x] Revisar entidades principais: assistidos, funcionarios, contratos, escalas, contas_receber
- [x] Identificar métricas calculáveis: LTV, CAC, utilização, churn, ticket médio
- [x] Mapear dados disponíveis vs necessários

### Passo 2: Identificar Dores do Negócio (30min)
- [x] Margem baixa → Onde está o vazamento?
- [x] Alto turnover → O que prediz saída?
- [x] Crescimento lento → Onde está o gargalo?
- [x] Qualidade variável → O que determina sucesso?

### Passo 3: Formular Hipóteses Testáveis (1h)
- [x] "A utilização dos cuidadores é < 70% causando margem negativa"
- [x] "Matchings por proximidade têm 2x mais permanência"
- [x] "Clientes que atrasam 2x tem 80% chance de cancelar"
- [x] "20% dos clientes poderiam pagar 30% mais"

### Passo 4: Converter em Perguntas SQL-Ready (1h)
- [x] Escrever a pergunta em linguagem natural
- [x] Definir os JOINs necessários
- [x] Especificar agregações e períodos
- [x] Validar se os dados existem

### Passo 5: Calcular Impacto Esperado (30min)
- [x] Quanto vale 1% de melhoria nesta métrica?
- [x] Qual ação tomaremos com a resposta?
- [x] Como isso muda nossa estratégia?

---

## ✅ CRITÉRIOS DE UMA PERGUNTA PERFEITA

1. **Específica**: Sem ambiguidade na interpretação
2. **Mensurável**: Resposta em números, não opiniões
3. **Acionável**: A resposta leva a uma decisão clara
4. **Relevante**: Impacta diretamente receita, custo ou qualidade
5. **Temporal**: Tem período definido e é comparável

---

## 📊 TEMPLATE DA PERGUNTA

```markdown
## PERGUNTA: [Título curto e claro]

**Formulação SQL-Ready**:
"[Pergunta específica com entidades, métricas e período]"

**Por que importa**:
- Impacto financeiro: R$ [valor estimado]
- Decisão habilitada: [o que faremos com a resposta]

**Dados necessários**:
- Tabela 1: [campos específicos]
- Tabela 2: [campos específicos]
- Cálculo: [fórmula]

**Benchmark esperado**:
- Mercado: [valor de referência]
- Meta: [onde queremos chegar]
```

---

## 🚀 FOCO: MENOS É MAIS

### NÃO precisamos:
- ❌ Pesquisa externa extensa
- ❌ Relatórios de mercado genéricos
- ❌ Teorias acadêmicas profundas
- ❌ Documentos de 4000 palavras

### Precisamos:
- ✅ 3-5 perguntas matadoras
- ✅ Queries executáveis
- ✅ Impacto quantificado
- ✅ Ação clara com a resposta

---

## 📈 PERGUNTAS JÁ IDENTIFICADAS

1. **LTV/CAC por Canal**: ROI do investimento em marketing
2. **Taxa de Utilização**: Eficiência operacional e margem
3. **Preditores de Churn**: Retenção proativa
4. **Matching Ótimo**: Qualidade e permanência
5. **Elasticidade-Preço**: Otimização de receita

---

## ⏱️ TIMELINE REAL

- **2 horas**: Formular perguntas
- **1 hora**: Validar com estrutura de dados
- **1 hora**: Documentar e justificar
- **TOTAL**: 4 horas (não 30 horas!)

---

**Status**: ✅ CONCLUÍDO em 24/11/2025
**Entrega**: `PERGUNTAS-ESTRATEGICAS.md` criado com 182 linhas

## 📋 EXECUÇÃO REALIZADA

**Data**: 24/11/2025
**Resultado**: Arquivo `insights/PERGUNTAS-ESTRATEGICAS.md` criado com sucesso

### Perguntas Formuladas:
1. Taxa de Utilização Real dos Cuidadores (impacto: R$ 45k/mês)
2. Tempo Médio de Permanência por Perfil de Matching (R$ 3.5k/recontratação)
3. Clientes com Maior Risco de Churn (R$ 8k LTV/cliente)
4. ROI Real de Cada Canal de Aquisição (R$ 15k/mês)
5. Oportunidade de Aumento de Preço (R$ 75k/mês)

**Impacto Total Estimado**: R$ 144.000/mês ou R$ 1.7M/ano

**Próximo Passo**: Executar as queries na base PrimeCare