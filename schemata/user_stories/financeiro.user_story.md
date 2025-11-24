---
module: financeiro
type: user_stories
domain: gestao_financeira
tags:
  - financeiro
  - contas_pagar
  - contas_receber
  - plano_contas
  - fluxo_caixa
  - dre
  - relatorios_financeiros
created_at: 2025-11-18
modified_at: 2025-11-18
---

# User Stories - Módulo Financeiro

## US042: Gerenciar Centros de Custos

**Como** gestor financeiro
**Quero** criar e gerenciar centros de custos
**Para** categorizar e controlar despesas e receitas por departamento ou projeto

### Critérios de Sucesso

- Cadastro com descrição e unidades vinculadas
- Possibilidade de vincular múltiplas unidades
- Status ativo/inativo para controle
- Relacionamento com contas gerenciais usando rateio percentual
- Lista com filtros e busca
- Soft delete mantendo histórico

### Campos

- Descrição (mínimo 3 caracteres)
- Unidades (múltipla seleção)
- Status (ativo/inativo)
- Rateio com contas gerenciais

---

## US043: Configurar Plano de Contas Gerenciais

**Como** contador ou gestor financeiro
**Quero** configurar o plano de contas gerenciais
**Para** classificar corretamente receitas e despesas conforme padrão contábil

### Critérios de Sucesso

- Código único por conta
- Descrição detalhada
- Tipo: Receita, Despesa ou Investimento
- Vinculação com centros de custos
- Rateio percentual entre centros (soma = 100%)
- Hierarquia de contas (contas pai/filho)

### Estrutura Típica

- 1. Receitas
  - 1.1 Receitas Operacionais
  - 1.2 Receitas Financeiras
- 2. Despesas
  - 2.1 Despesas Administrativas
  - 2.2 Despesas Operacionais
- 3. Investimentos

---

## US044: Gerenciar Contas Bancárias

**Como** tesoureiro
**Quero** cadastrar e controlar contas bancárias e caixas
**Para** registrar movimentações e controlar saldos

### Critérios de Sucesso

- Dados bancários completos (banco, agência, conta)
- Tipo de conta (corrente, poupança, caixa)
- Saldo inicial
- Saldo atual calculado automaticamente
- Vinculação com unidades
- Histórico de movimentações
- Conciliação bancária

---

## US045: Cadastrar Fornecedores

**Como** comprador ou financeiro
**Quero** manter cadastro completo de fornecedores
**Para** controlar pagamentos e histórico de compras

### Critérios de Sucesso

- CNPJ/CPF validado
- Razão social e nome fantasia
- Múltiplos contatos (telefone, email)
- Endereço com CEP automático
- Categoria de fornecedor
- Anexo de contratos e documentos
- Status ativo/inativo
- Histórico de transações

---

## US046: Lançar Contas a Pagar

**Como** analista financeiro
**Quero** registrar todas as contas a pagar da empresa
**Para** controlar vencimentos e realizar pagamentos organizadamente

### Critérios de Sucesso

- Fornecedor obrigatório
- Data de vencimento
- Valor original e valor com juros/desconto
- Classificação por conta gerencial e centro de custos
- Anexo de documentos (boleto, NF)
- Registro de pagamento (baixa)
- Contas recorrentes automáticas
- Parcelamento de contas
- Alertas de vencimento
- Aprovação para valores altos

### Estados da Conta

- Aberta: aguardando pagamento
- Vencida: passou do vencimento
- Paga: baixada com sucesso
- Cancelada: com justificativa

---

## US047: Lançar Contas a Receber

**Como** analista de cobrança
**Quero** controlar todas as receitas previstas
**Para** gerenciar recebimentos e identificar inadimplências

### Critérios de Sucesso

- Cliente/contratante vinculado
- Data prevista de recebimento
- Valor e possíveis descontos
- Classificação contábil
- Geração de boleto
- Registro de recebimento (baixa)
- Cálculo automático de juros
- Cobranças recorrentes
- Envio de cobrança por email/WhatsApp
- Relatório de inadimplência

### Tipos de Receita

- Mensalidades de contratos
- Serviços extras
- Taxas administrativas
- Outras receitas

---

## US048: Realizar Movimentações Bancárias

**Como** tesoureiro
**Quero** registrar entradas e saídas nas contas
**Para** manter controle do fluxo de caixa

### Critérios de Sucesso

- Seleção de conta bancária/caixa
- Tipo: entrada ou saída
- Classificação contábil
- Descrição detalhada
- Anexo de comprovantes
- Atualização automática de saldo
- Extrato por período
- Conciliação bancária

---

## US049: Transferir entre Contas

**Como** tesoureiro
**Quero** realizar transferências entre contas da empresa
**Para** gerenciar liquidez entre diferentes contas e unidades

### Critérios de Sucesso

- Conta origem e destino
- Valor da transferência
- Taxas bancárias
- Débito e crédito automáticos
- Comprovante de transferência
- Log de auditoria
- Aprovação para valores altos

---

## US050: Importar Folha de Pagamento

**Como** RH/Financeiro
**Quero** importar arquivo da folha de pagamento
**Para** gerar automaticamente as obrigações de pagamento aos funcionários

### Critérios de Sucesso

- Upload de arquivo CSV
- Validação de CPFs
- Validação de valores
- Criação em lote de contas a pagar
- Agrupamento por data de pagamento
- Processamento com aprovação
- Log de importação
- Tratamento de erros

### Estrutura CSV

- CPF
- Nome
- Valor líquido
- Data pagamento
- Banco/Conta

---

## US051: Gerar DRE - Demonstrativo de Resultados

**Como** gestor/contador
**Quero** visualizar o DRE da empresa
**Para** analisar resultado operacional e tomar decisões

### Critérios de Sucesso

- Período selecionável (mês, trimestre, ano)
- Agrupamento por conta gerencial
- Totalização de receitas
- Totalização de despesas
- Cálculo de resultado (lucro/prejuízo)
- Comparativo com períodos anteriores
- Exportação em PDF/Excel
- Gráficos de análise

### Estrutura DRE

1. Receita Bruta
2. (-) Deduções
3. (=) Receita Líquida
4. (-) Custos
5. (=) Lucro Bruto
6. (-) Despesas Operacionais
7. (=) Resultado Operacional
8. (+/-) Resultado Financeiro
9. (=) Resultado antes IR
10. (-) IR/CSLL
11. (=) Resultado Líquido

---

## US052: Analisar Fluxo de Caixa

**Como** tesoureiro/gestor
**Quero** visualizar e projetar o fluxo de caixa
**Para** garantir liquidez e planejar necessidades de capital

### Critérios de Sucesso

- Visão diária, semanal ou mensal
- Saldo inicial
- Entradas previstas e realizadas
- Saídas previstas e realizadas
- Saldo final projetado
- Gráfico de evolução
- Alertas de saldo negativo
- Simulações e cenários

---

## US053: Configurar Regras de Horas Extras

**Como** RH/Financeiro
**Quero** configurar valores e regras de horas extras
**Para** automatizar cálculos de pagamento e cobrança

### Critérios de Sucesso

- Valor por hora extra (50%, 100%)
- Diferenciação por período (diurno/noturno)
- Diferenciação por dia (útil/feriado)
- Regras de cobrança ao cliente
- Regras de pagamento ao funcionário
- Configuração por unidade
- Histórico de alterações

---

## US054: Gerar Relatórios Financeiros

**Como** gestor/contador
**Quero** acessar diversos relatórios financeiros
**Para** acompanhar situação financeira e tomar decisões

### Critérios de Sucesso

- Contas a pagar por vencimento
- Contas a receber por cliente
- Análise de inadimplência
- Relatório de horas extras
- Fluxo de caixa realizado
- DRE sintético e analítico
- Comparativos entre períodos
- Exportação em múltiplos formatos
- Agendamento de relatórios
- Envio automático por email

### Tipos de Relatórios

- Operacionais (diários)
- Gerenciais (semanais/mensais)
- Estratégicos (mensais/anuais)
- Fiscais (conforme legislação)