---
module: financeiro
type: requirements
category: gestao
domain: financeiro
tags:
  - financeiro
  - custos
  - contas
  - fornecedores
  - receitas
  - despesas
created_at: 2025-10-24
modified_at: 2025-11-18
---

# Requisitos - Módulo Financeiro

## Centros de Custos

- RF404: Criar Centro de Custos: O sistema deve permitir criar centros de custos para categorização de despesas e receitas.
- RF405: Vincular Múltiplas Unidades: O sistema deve permitir vincular um centro de custos a múltiplas unidades.
- RF406: Validar Descrição Obrigatória: O sistema deve exigir descrição com mínimo de 3 caracteres.
- RF407: Controlar Status Ativo/Inativo: O sistema deve permitir ativar ou desativar centros de custos.
- RF408: Listar Centros de Custos: O sistema deve exibir lista paginada de todos os centros de custos cadastrados.
- RF409: Editar Centro de Custos: O sistema deve permitir editar descrição e unidades vinculadas.
- RF410: Excluir Centro de Custos: O sistema deve permitir exclusão lógica (soft delete) de centros de custos.
- RF411: Filtrar por Unidade: O sistema deve filtrar centros de custos baseado nas permissões de unidade do usuário.
- RF412: Relacionar com Contas Gerenciais: O sistema deve permitir vincular centros de custos a contas gerenciais com percentual de rateio.

## Contas Gerenciais

- RF413: Criar Conta Gerencial: O sistema deve permitir criar contas gerenciais para classificação contábil.
- RF414: Definir Código da Conta: O sistema deve exigir código único para identificação da conta gerencial.
- RF415: Descrever Conta: O sistema deve exigir descrição detalhada da conta gerencial.
- RF416: Classificar Tipo de Conta: O sistema deve permitir classificar como Receita, Despesa ou Investimento.
- RF417: Vincular a Centro de Custos: O sistema deve permitir vincular conta gerencial a múltiplos centros de custos com rateio.
- RF418: Definir Percentual de Rateio: O sistema deve permitir definir percentual de rateio entre centros de custos (soma = 100%).
- RF419: Listar Contas Gerenciais: O sistema deve exibir lista de contas com código, descrição e tipo.
- RF420: Editar Conta Gerencial: O sistema deve permitir alterar dados e rateios da conta.
- RF421: Excluir Conta Gerencial: O sistema deve fazer soft delete mantendo histórico.
- RF422: Validar Unicidade de Código: O sistema deve garantir que código da conta seja único por tenant.

## Caixas e Bancos

- RF423: Cadastrar Conta Bancária: O sistema deve permitir cadastrar contas bancárias e caixas da empresa.
- RF424: Definir Dados Bancários: O sistema deve armazenar banco, agência, conta e tipo de conta.
- RF425: Registrar Saldo Inicial: O sistema deve permitir definir saldo inicial da conta.
- RF426: Controlar Saldo Atual: O sistema deve calcular e exibir saldo atual baseado nas movimentações.
- RF427: Listar Contas Bancárias: O sistema deve exibir lista de todas as contas com saldos.
- RF428: Editar Conta Bancária: O sistema deve permitir alterar dados bancários.
- RF429: Desativar Conta: O sistema deve permitir desativar conta sem excluir histórico.
- RF430: Vincular a Unidade: O sistema deve associar conta bancária a unidades específicas.

## Fornecedores

- RF431: Cadastrar Fornecedor: O sistema deve permitir cadastrar fornecedores com dados completos.
- RF432: Validar CNPJ/CPF: O sistema deve validar CNPJ para empresa ou CPF para pessoa física.
- RF433: Registrar Razão Social: O sistema deve armazenar razão social e nome fantasia.
- RF434: Cadastrar Contatos: O sistema deve permitir múltiplos telefones e emails de contato.
- RF435: Registrar Endereço: O sistema deve armazenar endereço completo com CEP.
- RF436: Categorizar Fornecedor: O sistema deve permitir categorizar por tipo de serviço/produto.
- RF437: Listar Fornecedores: O sistema deve exibir lista com filtros e busca.
- RF438: Editar Fornecedor: O sistema deve permitir atualizar todos os dados.
- RF439: Inativar Fornecedor: O sistema deve permitir inativar sem perder histórico.
- RF440: Anexar Documentos: O sistema deve permitir anexar contratos e documentos do fornecedor.

## Formas de Pagamento

- RF441: Criar Forma de Pagamento: O sistema deve permitir cadastrar formas de pagamento disponíveis.
- RF442: Definir Tipo: O sistema deve classificar como Dinheiro, Boleto, Cartão, PIX, Transferência, etc.
- RF443: Configurar Taxas: O sistema deve permitir definir taxas ou descontos por forma de pagamento.
- RF444: Definir Prazo de Compensação: O sistema deve registrar dias para compensação do pagamento.
- RF445: Listar Formas de Pagamento: O sistema deve exibir todas as formas cadastradas.
- RF446: Editar Forma de Pagamento: O sistema deve permitir alterar configurações.
- RF447: Ativar/Desativar: O sistema deve controlar quais formas estão disponíveis.

## Contas a Pagar

- RF448: Lançar Conta a Pagar: O sistema deve permitir criar lançamentos de contas a pagar.
- RF449: Definir Fornecedor: O sistema deve exigir seleção de fornecedor cadastrado.
- RF450: Definir Vencimento: O sistema deve exigir data de vencimento da conta.
- RF451: Registrar Valor: O sistema deve registrar valor original e valor com juros/desconto.
- RF452: Classificar Despesa: O sistema deve exigir vinculação a conta gerencial e centro de custos.
- RF453: Anexar Documento: O sistema deve permitir anexar boleto, nota fiscal ou comprovante.
- RF454: Registrar Pagamento: O sistema deve permitir baixa da conta com data e valor pago.
- RF455: Gerar Recorrência: O sistema deve permitir criar contas recorrentes (mensal, trimestral, etc).
- RF456: Parcelar Conta: O sistema deve permitir dividir conta em múltiplas parcelas.
- RF457: Listar Contas a Pagar: O sistema deve exibir contas com filtros por status, vencimento, fornecedor.
- RF458: Editar Conta: O sistema deve permitir alterar dados antes do pagamento.
- RF459: Cancelar Conta: O sistema deve permitir cancelar com justificativa.
- RF460: Alertar Vencimentos: O sistema deve notificar contas próximas ao vencimento.

## Contas a Receber

- RF461: Lançar Conta a Receber: O sistema deve permitir criar lançamentos de receitas.
- RF462: Definir Cliente: O sistema deve permitir selecionar contratante ou assistido.
- RF463: Definir Vencimento: O sistema deve registrar data prevista de recebimento.
- RF464: Registrar Valor: O sistema deve registrar valor original e possíveis descontos.
- RF465: Classificar Receita: O sistema deve vincular a conta gerencial apropriada.
- RF466: Gerar Boleto: O sistema deve permitir geração de boleto para cobrança.
- RF467: Registrar Recebimento: O sistema deve permitir baixa com data e valor recebido.
- RF468: Calcular Juros: O sistema deve calcular juros e multa por atraso automaticamente.
- RF469: Criar Recorrência: O sistema deve gerar cobranças recorrentes automaticamente.
- RF470: Listar Contas a Receber: O sistema deve exibir contas com filtros diversos.
- RF471: Enviar Cobrança: O sistema deve permitir envio de cobrança por email/WhatsApp.
- RF472: Gerar Relatório de Inadimplência: O sistema deve identificar clientes inadimplentes.

## Movimentações de Caixa e Banco

- RF473: Registrar Movimentação: O sistema deve permitir lançamentos manuais de entrada/saída.
- RF474: Selecionar Conta: O sistema deve exigir seleção da conta bancária/caixa.
- RF475: Classificar Movimentação: O sistema deve vincular a conta gerencial e centro de custos.
- RF476: Descrever Movimentação: O sistema deve exigir descrição detalhada do lançamento.
- RF477: Anexar Comprovante: O sistema deve permitir anexar comprovantes.
- RF478: Listar Movimentações: O sistema deve exibir extrato com saldo anterior e atual.
- RF479: Filtrar por Período: O sistema deve permitir filtrar movimentações por data.
- RF480: Conciliar Bancária: O sistema deve permitir marcar movimentações como conciliadas.

## Transferências entre Contas

- RF481: Realizar Transferência: O sistema deve permitir transferências entre contas da empresa.
- RF482: Definir Conta Origem/Destino: O sistema deve validar contas envolvidas.
- RF483: Registrar Valor: O sistema deve debitar origem e creditar destino.
- RF484: Registrar Taxas: O sistema deve permitir lançar taxas de transferência.
- RF485: Histórico de Transferências: O sistema deve manter log de todas as transferências.

## Configurações Financeiras

- RF486: Configurar Pagamento de Extra: O sistema deve definir regras para pagamento de horas extras.
- RF487: Configurar Cobrança de Extra: O sistema deve definir valores de cobrança por hora extra.
- RF488: Configurar Transferências entre Unidades: O sistema deve definir regras para transferências interunidades.
- RF489: Cadastrar Feriados: O sistema deve manter calendário de feriados para cálculos.
- RF490: Configurar Conta Salário: O sistema deve definir conta padrão para folha de pagamento.

## Folha de Pagamento

- RF491: Importar Folha CSV: O sistema deve permitir importação de arquivo CSV com dados da folha.
- RF492: Validar Dados Importados: O sistema deve validar CPFs e valores antes de processar.
- RF493: Gerar Lançamentos: O sistema deve criar contas a pagar para cada funcionário.
- RF494: Agrupar por Data: O sistema deve agrupar pagamentos por data de vencimento.
- RF495: Processar em Lote: O sistema deve permitir aprovação e pagamento em lote.

## Relatórios Financeiros

- RF496: Gerar DRE: O sistema deve gerar Demonstrativo de Resultados do Exercício.
- RF497: Filtrar DRE por Período: O sistema deve permitir selecionar período mensal, trimestral ou anual.
- RF498: Agrupar por Conta Gerencial: O sistema deve totalizar receitas e despesas por conta.
- RF499: Calcular Resultado: O sistema deve calcular lucro/prejuízo do período.
- RF500: Gerar Fluxo de Caixa: O sistema deve projetar fluxo de caixa futuro.
- RF501: Análise de Extras: O sistema deve gerar relatório detalhado de horas extras.
- RF502: Relatório de Contas a Pagar: O sistema deve listar contas por vencimento e status.
- RF503: Relatório de Contas a Receber: O sistema deve identificar receitas previstas e realizadas.
- RF504: Exportar Relatórios: O sistema deve exportar relatórios em PDF e Excel.

## Controle de Acesso

- RF505: Restringir por Perfil: O sistema deve permitir acesso ao financeiro apenas para perfis autorizados (1, 6, 8).
- RF506: Segregar por Unidade: O sistema deve filtrar dados financeiros por unidade do usuário.
- RF507: Auditoria de Operações: O sistema deve registrar log de todas as operações financeiras.
- RF508: Aprovação de Pagamentos: O sistema deve exigir aprovação para pagamentos acima de limite.

## Integrações

- RF509: Integrar com Bancos: O sistema deve importar extratos bancários (OFX/CNAB).
- RF510: Integrar com Contabilidade: O sistema deve exportar dados para sistemas contábeis.
- RF511: Integrar com Fiscal: O sistema deve gerar arquivos para obrigações fiscais.
- RF512: API de Consulta: O sistema deve disponibilizar API para consulta de dados financeiros.