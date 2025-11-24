---
module: guardioes
type: requirements
category: cadastro
domain: recursos-humanos
tags:
  - guardioes
  - cuidadores
  - cadastro
  - documentos
  - avaliacoes
created_at: 2025-10-24
modified_at: 2025-11-18
---

# Requisitos - Módulo Guardiões (Funcionários)

## Cadastro de Guardião

- RF286: Validar Campos Obrigatórios Básicos: O sistema deve exigir preenchimento dos campos obrigatórios: nome, CPF, RG, data de nascimento, sexo, estado civil, telefone celular, CEP, logradouro, número, cidade, estado, bairro.
- RF287: Validar CPF Único: O sistema deve validar que o CPF não está duplicado no banco de dados antes de salvar novo guardião.
- RF288: Calcular Idade Automaticamente: O sistema deve calcular e exibir idade do guardião baseada na data de nascimento selecionada.
- RF289: Importar Dados de Currículo: O sistema deve permitir importar dados de candidatos aprovados do módulo de currículos via seleção por CPF.
- RF290: Importar Dados de Teste Prático: O sistema deve permitir importar dados de candidatos aprovados no teste prático via seleção por CPF.
- RF291: Carregar Foto do Funcionário: O sistema deve permitir upload de foto do funcionário em formato de imagem.
- RF292: Gerenciar Múltiplas Abas: O sistema deve organizar cadastro em 13 abas: Dados Pessoais, Endereço, Contato Pessoal, Dados Profissionais, Remuneração, Admissão, Documentos, Recibos, Feedbacks, Informações Admissionais, Reclamações de Assistidos, Reclamações de Colegas, Avaliações da Supervisão.
- RF293: Consultar CEP Automático: O sistema deve preencher automaticamente campos de endereço (logradouro, bairro, cidade, estado) ao digitar CEP válido via API externa.
- RF294: Validar Função de Guardião: O sistema deve filtrar apenas funcionários com função que tenha "Guardião" no nome ou campo eh_guardiao = true na função.

## Aba Contato Pessoal e Referências

- RF295: Adicionar Múltiplas Referências: O sistema deve permitir adicionar múltiplas referências pessoais com campos: nome, telefone, grau de parentesco.
- RF296: Excluir Referências: O sistema deve permitir remover referências pessoais adicionadas antes de salvar.
- RF297: Validar Campos de Referência: O sistema deve validar que todos os campos de uma referência estejam preenchidos antes de permitir adicionar nova.
- RF298: Listar Graus de Parentesco: O sistema deve exibir lista de graus de parentesco disponíveis: Pai, Mãe, Filho(a), Cônjuge, Irmão(ã), Avô(ó), Tio(a), Primo(a), Amigo(a), Outro.

## Aba Dados Profissionais

- RF299: Selecionar Função do Guardião: O sistema deve permitir selecionar função do guardião em dropdown carregado da API de funções.
- RF300: Registrar Formação Acadêmica: O sistema deve permitir selecionar formação acadêmica: Fundamental, Médio, Superior, Pós-graduação, Mestrado, Doutorado.
- RF301: Descrever Outros Cursos: O sistema deve permitir campo de texto livre para descrever outros cursos realizados.
- RF302: Descrever Competências Técnicas: O sistema deve permitir campo de texto livre para descrever competências técnicas do profissional.
- RF303: Filtrar Apenas Funções de Guardião: O sistema deve filtrar no dropdown apenas funções que contenham "Guardião" no nome.

## Aba Remuneração

- RF304: Definir Salário: O sistema deve permitir definir valor de salário com máscara monetária R$ 0.000,00.
- RF305: Selecionar Forma de Pagamento: O sistema deve permitir selecionar forma de pagamento entre opções disponíveis.
- RF306: Configurar Dados Bancários: O sistema deve permitir informar número da conta, agência e dia de pagamento.
- RF307: Configurar Chave PIX: O sistema deve permitir selecionar tipo de chave PIX (CPF, Email, Telefone, Chave aleatória) e informar a chave.
- RF308: Validar Dia de Pagamento: O sistema deve validar que dia de pagamento seja entre 1 e 31.

## Aba Admissão

- RF309: Definir Data de Admissão: O sistema deve permitir selecionar data de admissão do funcionário via datepicker.
- RF310: Selecionar Unidade: O sistema deve permitir administradores selecionarem unidade, outros perfis usam unidade do usuário logado automaticamente.
- RF311: Registrar Indicação: O sistema deve permitir campo opcional para registrar quem indicou o funcionário.
- RF312: Gerar Contrato de Trabalho: O sistema deve permitir gerar contrato de trabalho em PDF com dados do funcionário.
- RF313: Solicitar Assinatura Digital: O sistema deve permitir solicitar assinatura digital do contrato via integração com Zapsign.
- RF314: Visualizar Contrato Assinado: O sistema deve permitir abrir/download do contrato após assinatura digital.
- RF315: Marcar Guardião como Ativo: O sistema deve permitir marcar status do guardião como ativo (1), inativo (0) ou INSS (2).

## Aba Documentos

- RF316: Upload Múltiplos Documentos: O sistema deve permitir upload de múltiplos documentos do funcionário em formatos PDF, JPG, PNG.
- RF317: Nomear Documentos: O sistema deve permitir nomear cada documento enviado com descrição personalizada.
- RF318: Visualizar Documentos: O sistema deve permitir visualizar/download dos documentos anexados.
- RF319: Excluir Documentos: O sistema deve permitir excluir documentos anexados antes de salvar.
- RF320: Armazenar em Pasta por CPF: O sistema deve armazenar documentos em pasta específica baseada no CPF do funcionário.

## Aba Recibos

- RF321: Upload Múltiplos Recibos: O sistema deve permitir upload de múltiplos recibos/comprovantes em formatos PDF, JPG, PNG.
- RF322: Nomear Recibos: O sistema deve permitir nomear cada recibo com descrição personalizada.
- RF323: Visualizar Recibos: O sistema deve permitir visualizar/download dos recibos anexados.
- RF324: Excluir Recibos: O sistema deve permitir excluir recibos anexados antes de salvar.

## Aba Feedbacks

- RF325: Adicionar Múltiplos Feedbacks: O sistema deve permitir adicionar múltiplos feedbacks com campos: data, tipo (positivo/negativo), descrição.
- RF326: Excluir Feedbacks: O sistema deve permitir remover feedbacks adicionados antes de salvar.
- RF327: Ordenar Feedbacks por Data: O sistema deve exibir feedbacks ordenados por data decrescente.
- RF328: Registrar Autor do Feedback: O sistema deve registrar automaticamente o usuário que criou cada feedback.

## Aba Informações Admissionais

- RF329: Adicionar Informações Admissionais: O sistema deve permitir adicionar múltiplas informações admissionais com campos: data, tipo, descrição.
- RF330: Excluir Informações: O sistema deve permitir remover informações admissionais adicionadas.
- RF331: Validar Campos Obrigatórios: O sistema deve validar que todos os campos de uma informação estejam preenchidos.

## Aba Reclamações de Assistidos

- RF332: Registrar Reclamações de Assistidos: O sistema deve permitir registrar reclamações feitas por assistidos sobre o guardião.
- RF333: Selecionar Assistido Reclamante: O sistema deve permitir selecionar assistido de dropdown com todos assistidos do tenant.
- RF334: Descrever Reclamação: O sistema deve permitir campo de texto para descrever detalhes da reclamação.
- RF335: Registrar Data da Reclamação: O sistema deve permitir selecionar data em que a reclamação ocorreu.
- RF336: Excluir Reclamações: O sistema deve permitir remover reclamações antes de salvar.
- RF337: Exibir Apenas com Assistidos Cadastrados: O sistema deve exibir aba apenas se existem assistidos cadastrados no sistema.

## Aba Reclamações de Colegas

- RF338: Registrar Reclamações de Colegas: O sistema deve permitir registrar reclamações feitas por outros funcionários sobre o guardião.
- RF339: Selecionar Colega Reclamante: O sistema deve permitir selecionar funcionário de dropdown com todos funcionários do tenant.
- RF340: Descrever Reclamação de Colega: O sistema deve permitir campo de texto para descrever detalhes da reclamação.
- RF341: Registrar Data da Reclamação: O sistema deve permitir selecionar data em que a reclamação ocorreu.
- RF342: Excluir Reclamações de Colegas: O sistema deve permitir remover reclamações de colegas antes de salvar.
- RF343: Exibir Apenas com Funcionários Cadastrados: O sistema deve exibir aba apenas se existem outros funcionários cadastrados.

## Aba Avaliações da Supervisão

- RF344: Adicionar Avaliações: O sistema deve permitir adicionar múltiplas avaliações da supervisão com campos: data, nota, observações.
- RF345: Atribuir Nota de Avaliação: O sistema deve permitir atribuir nota de 0 a 10 para cada avaliação.
- RF346: Registrar Observações: O sistema deve permitir campo de texto para observações detalhadas sobre a avaliação.
- RF347: Registrar Supervisor Avaliador: O sistema deve registrar automaticamente o usuário supervisor que realizou a avaliação.
- RF348: Excluir Avaliações: O sistema deve permitir remover avaliações antes de salvar.

## Listagem de Guardiões

- RF349: Listar Guardiões: O sistema deve exibir lista paginada de todos os guardiões cadastrados com filtro por função "Guardião".
- RF350: Pesquisar Guardiões: O sistema deve permitir pesquisa por nome, CPF, função ou qualquer campo visível na tabela.
- RF351: Ordenar Colunas: O sistema deve permitir ordenação crescente/decrescente em todas as colunas da listagem.
- RF352: Exibir Informações Resumidas: O sistema deve exibir na lista: foto, nome, CPF, função, telefone, status (ativo/inativo/INSS), ações.
- RF353: Filtrar por Status: O sistema deve permitir filtrar guardiões por status: todos, apenas ativos, apenas inativos, apenas INSS.
- RF354: Exportar Lista: O sistema deve permitir exportar lista de guardiões para Excel ou PDF.

## Ações e Operações

- RF355: Criar Usuário do Sistema: O sistema deve permitir criar usuário de acesso ao sistema ao salvar guardião com opção "Enviar e Criar Usuário".
- RF356: Editar Guardião: O sistema deve permitir editar todos os dados do guardião carregando informações em todas as abas.
- RF357: Visualizar Detalhes: O sistema deve permitir visualizar todos os dados do guardião em modo somente leitura.
- RF358: Processar Demissão: O sistema deve permitir registrar demissão do guardião apenas para perfis autorizados (Admin e RH).
- RF359: Bloquear Edição de Demitido: O sistema deve bloquear botão de demissão se guardião já está com status inativo.
- RF360: Validar Permissões por Perfil: O sistema deve validar permissões usando FuncionarioPolicy para operações CRUD.

## Integrações

- RF361: Importar de Currículos: O sistema deve buscar dados de candidatos do módulo de currículos ao informar CPF.
- RF362: Importar de Teste Prático: O sistema deve buscar dados de candidatos aprovados em teste prático ao informar CPF.
- RF363: Integrar com Zapsign: O sistema deve integrar com API Zapsign para assinatura digital de contratos.
- RF364: Consultar API de CEP: O sistema deve consultar API externa (ViaCEP) para preenchimento automático de endereço.
- RF365: Sincronizar com Escalas: O sistema deve disponibilizar guardiões ativos para seleção no módulo de escalas.

## Controle de Acesso

- RF366: Restringir por Perfil: O sistema deve permitir acesso ao módulo de guardiões para perfis: 1 (Admin), 3, 6, 7 (RH), 8, 10 (Supervisor).
- RF367: Aplicar Multi-Tenancy: O sistema deve aplicar filtro automático por tenant_id em todas as operações.
- RF368: Validar Tenant na Criação: O sistema deve associar automaticamente tenant_id do usuário logado ao criar guardião.

## Validações de Negócio

- RF369: Validar CPF Válido: O sistema deve validar que CPF informado é válido usando algoritmo de validação.
- RF370: Validar Formato de Email: O sistema deve validar que email está em formato válido quando informado.
- RF371: Validar Idade Mínima: O sistema deve validar que guardião tem idade mínima de 18 anos.
- RF372: Validar Telefone Celular: O sistema deve validar que número de celular tem formato válido com DDD.
- RF373: Atualizar Status INSS Automaticamente: O sistema deve atualizar status para INSS (2) quando existe ocorrência tipo INSS ativa.
- RF374: Registrar Logs de Operações: O sistema deve registrar logs no canal "funcionario" para todas as operações realizadas.

## Relatório de Evoluções do Guardião

- RF375: Gerar Relatório de Evoluções: O sistema deve permitir gerar relatório de evoluções realizadas por guardiões em período específico.
- RF376: Filtrar por Data Inicial e Final: O sistema deve exigir seleção de período com data inicial e data final para o relatório.
- RF377: Filtrar por Funcionário Específico: O sistema deve permitir filtrar relatório por guardião específico selecionado em dropdown.
- RF378: Filtrar por Assistido: O sistema deve permitir filtrar evoluções de um assistido específico.
- RF379: Carregar Assistidos da Unidade: O sistema deve carregar apenas assistidos da unidade do usuário e unidades relacionadas (mesma cidade).
- RF380: Gerar PDF de Evoluções: O sistema deve gerar relatório em formato PDF com link para download.
- RF381: Exibir Mensagem de Sucesso: O sistema deve exibir mensagem "Relatório gerado com sucesso!" e abrir link de download.

## Relatório de Pontos Não Assinados

- RF382: Gerar Relatório de Pontos Pendentes: O sistema deve permitir gerar relatório de folhas de ponto não assinadas digitalmente.
- RF383: Selecionar Mês/Ano: O sistema deve permitir selecionar mês e ano no formato MM/YYYY para o relatório de pontos.
- RF384: Usar Data Atual como Padrão: O sistema deve preencher automaticamente o mês/ano atual como valor padrão.
- RF385: Limpar Filtro de Data: O sistema deve permitir limpar seleção e voltar para data atual.
- RF386: Gerar PDF de Pontos Pendentes: O sistema deve gerar relatório em PDF identificando guardiões com pontos não assinados.
- RF387: Abrir Download Automaticamente: O sistema deve abrir automaticamente o link de download do relatório gerado.

## Relatório de Guardiões (Ativos/Inativos)

- RF388: Gerar Relatório de Status: O sistema deve permitir gerar relatório de guardiões filtrando por status ativo/inativo/INSS.
- RF389: Filtrar por Bairro: O sistema deve permitir filtrar guardiões por bairro de residência.
- RF390: Selecionar Status do Guardião: O sistema deve permitir selecionar status: 1 (Ativo), 0 (Inativo), 2 (INSS).
- RF391: Definir Status Ativo como Padrão: O sistema deve selecionar status "Ativo" como padrão ao abrir tela.
- RF392: Pesquisar por Nome: O sistema deve permitir adicionar até 4 campos de nome para busca simultânea (comentado no código).
- RF393: Limpar Filtros do Relatório: O sistema deve permitir limpar todos os filtros e voltar aos valores padrão.
- RF394: Gerar PDF com Guardiões Filtrados: O sistema deve gerar relatório em PDF com lista de guardiões conforme filtros aplicados.

## Relatório Espelho de Ponto

- RF395: Gerar Espelho de Ponto: O sistema deve permitir gerar espelho de ponto detalhado de guardiões.
- RF396: Selecionar Período Mensal: O sistema deve exigir seleção de mês/ano no formato MM/YYYY para o espelho de ponto.
- RF397: Filtrar por Múltiplos Funcionários: O sistema deve permitir selecionar múltiplos guardiões ou marcar "Selecionar Todos".
- RF398: Filtrar por Assistido no Espelho: O sistema deve permitir filtrar pontos relacionados a um assistido específico.
- RF399: Escolher Tipo de Relatório: O sistema deve permitir escolher entre relatório "analítico" (detalhado) ou "sintético" (resumido).
- RF400: Filtrar por Status do Funcionário: O sistema deve permitir filtrar funcionários por status antes de gerar relatório.
- RF401: Carregar Apenas Guardiões: O sistema deve filtrar apenas funcionários com função eh_guardiao = 1.
- RF402: Gerar PDF do Espelho: O sistema deve gerar espelho de ponto em PDF com registros de entrada/saída detalhados.
- RF403: Atualizar Lista ao Mudar Status: O sistema deve recarregar lista de funcionários ao alterar filtro de status.