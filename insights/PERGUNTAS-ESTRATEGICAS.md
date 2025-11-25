# PERGUNTAS ESTRATÉGICAS - Base de Dados CiaPrime

> **Objetivo**: Perguntas fundamentais para investigar na base de dados e revelar insights transformacionais
> **Método**: Hipóteses baseadas nas dores reais do negócio identificadas
> **Próximo passo**: Traduzir em queries SQL quando houver acesso à estrutura real do banco

---

## PERGUNTA 1: Qual a Taxa de Utilização Real dos Cuidadores?

**O que queremos descobrir:**
- Quantas horas cada cuidador trabalha vs quantas horas está disponível
- Identificar cuidadores com baixa utilização (ociosos)
- Entender se há desperdício de recursos humanos contratados

**Por que é relevante:**
- A empresa tem margem baixa e 150 funcionários CLT
- Cuidadores ociosos representam custo fixo sem geração de receita
- Pode revelar necessidade de otimização do quadro ou melhor distribuição de escalas

**Hipótese a testar:**
"Existe um percentual significativo de cuidadores com utilização abaixo de 70%"

---

## PERGUNTA 2: Existe Correlação Entre Características do Matching e Tempo de Permanência?

**O que queremos descobrir:**
- Se a distância entre residência do cuidador e local de trabalho afeta permanência
- Se experiência prévia correlaciona com maior retenção
- Se tipo de cuidado (idoso, pós-cirúrgico, etc) influencia rotatividade

**Por que é relevante:**
- Alto turnover é uma das principais dores (reentrevistas frequentes)
- Matching melhor pode reduzir custos de recrutamento e treinamento
- Necessidade de ter cuidador operando em até 48h

**Hipótese a testar:**
"Cuidadores que moram mais próximos ao local de trabalho permanecem 2x mais tempo"

---

## PERGUNTA 3: Quais Padrões Precedem o Cancelamento de Clientes?

**O que queremos descobrir:**
- Se atrasos de pagamento são indicadores de cancelamento futuro
- Se existem reclamações ou eventos específicos antes do churn
- Qual o tempo médio entre primeiro sinal e cancelamento efetivo

**Por que é relevante:**
- Perder cliente é perder receita recorrente (500+ famílias atendidas)
- Ação preventiva pode salvar relacionamentos
- Empresa depende de receita recorrente para sustentar estrutura CLT

**Hipótese a testar:**
"Clientes que atrasam pagamento 2x têm alta probabilidade de cancelar em 60 dias"

---

## PERGUNTA 4: Qual o Desempenho Real de Cada Canal de Aquisição?

**O que queremos descobrir:**
- De onde vêm os clientes (indicação, Google, Instagram, site)
- Quanto tempo cada cliente permanece por canal de origem
- Qual o valor médio gerado por cliente de cada canal

**Por que é relevante:**
- Crescimento lento é uma das dores identificadas
- Otimizar investimento em marketing direcionando para canais eficazes
- Empresa pode estar gastando em canais com baixo retorno

**Hipótese a testar:**
"Clientes por indicação permanecem 3x mais tempo que clientes de mídias pagas"

---

## PERGUNTA 5: Há Espaço para Diferenciação de Preços?

**O que queremos descobrir:**
- Distribuição atual de valores pagos pelos clientes
- Se clientes antigos e sem reclamações aceitariam aumento
- Se existe segmentação natural de clientes por valor/serviço

**Por que é relevante:**
- Margem baixa requer otimização de receita
- Empresa tem diferencial competitivo (único com CLT na região)
- Pode haver clientes dispostos a pagar mais por qualidade

**Hipótese a testar:**
"30% dos clientes mais antigos e satisfeitos aceitariam aumento de 10-15% sem cancelar"

---

## CONSIDERAÇÕES IMPORTANTES

### Sobre este documento:
- As perguntas são **conceituais** baseadas nas dores reais identificadas
- Não presumimos estrutura de banco, tabelas ou campos específicos
- Os valores e percentuais nas hipóteses são **suposições a validar** com dados reais

### Próximos passos necessários:
1. Mapear estrutura real do banco PrimeCare
2. Verificar quais dados estão disponíveis
3. Traduzir perguntas em queries SQL específicas
4. Executar análises e validar/refutar hipóteses
5. Quantificar impacto real com base nos resultados

### Limitações:
- Sem acesso ao banco, não podemos afirmar quais análises são tecnicamente viáveis
- Algumas perguntas podem requerer dados que não são coletados atualmente
- Hipóteses precisam ser validadas com dados reais antes de tomar decisões

---

**Documento revisado**: 2025-11-24
**Status**: Perguntas conceituais prontas para investigação
**Nota**: Este documento contém hipóteses a validar, não conclusões