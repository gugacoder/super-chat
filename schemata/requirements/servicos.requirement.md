---
module: servicos
type: requirements
category: comercial
domain: servicos
tags:
  - servicos
  - cadastro
  - tipos-atendimento
  - comercial
  - gestao
created_at: 2025-10-24
modified_at: 2025-11-18
---

# Requisitos - Módulo Serviços

## Cadastro de Serviços

- RF206: Validar Campos Obrigatórios: O sistema deve exigir preenchimento dos campos obrigatórios antes de salvar: Nome, Tipo de Atendimento, Tempo de Assistência, Valor, Diurno/Noturno (checkbox), Ativo, Dias a Combinar, Feriados e Dias da Semana.
- RF207: Gerar Nome Automaticamente: O sistema deve gerar automaticamente o nome do serviço baseado nas configurações selecionadas: sigla do tipo de atendimento, tempo, período (diurno/noturno), dias específicos ou "combinar", e valor.
- RF208: Selecionar Tipo de Atendimento: O sistema deve permitir selecionar entre 8 tipos de atendimento: Assistência ao Idoso, Assistência ao Adulto, Assistência à Criança, Assistência Hospitalar, Assistência ao Lar, Assistência de Supervisor e Assistência ao Banho.
- RF209: Definir Tempo de Assistência: O sistema deve permitir definir tempo de assistência entre 1 e 24 horas, validando o intervalo mínimo e máximo.
- RF210: Marcar Período Diurno ou Noturno: O sistema deve permitir marcar serviço como Diurno, Noturno ou ambos através de checkboxes independentes.
- RF211: Definir Valor do Serviço: O sistema deve permitir definir valor do serviço em formato monetário com máscara R$ 0.000,00.
- RF212: Gerenciar Status Ativo/Inativo: O sistema deve permitir marcar serviço como Ativo ou Inativo através de slide toggle.
- RF213: Configurar Dias a Combinar: O sistema deve permitir ativar opção "Dias a combinar" que desabilita seleção individual de dias da semana e habilita seleção de frequência semanal (1-7 vezes).
- RF214: Incluir Feriados no Serviço: O sistema deve permitir ativar opção "Incluir feriados" através de slide toggle.
- RF215: Selecionar Dias da Semana Específicos: O sistema deve permitir selecionar dias específicos da semana (Segunda a Domingo) quando "Dias a combinar" está desativado.
- RF216: Marcar 44h Semanais: O sistema deve permitir marcar opção "44h semanais" quando dias da semana estão habilitados.
- RF217: Selecionar Frequência Semanal: O sistema deve permitir selecionar quantas vezes por semana o serviço ocorre (1-7 vezes) quando "Dias a combinar" está ativado.
- RF218: Adicionar Identificador Opcional: O sistema deve permitir adicionar identificador opcional ao nome do serviço (comentado na interface).
- RF219: Aplicar Formato ao Nome do Serviço: O sistema deve aplicar formato padronizado ao nome: [Sigla] - Cia [Diária] [X Horas] [(Período)] [- Combinar Xx] [(44h)] [- Dias] [- Identificador] (R$ Valor).
- RF220: Desabilitar Campos para Assistência de Supervisor: O sistema deve desabilitar campos Tempo, Diurno/Noturno e Feriados quando tipo de atendimento "Assistência de Supervisor" (código 7) é selecionado.

## Geração Automática de Nome

- RF221: Incluir Sigla do Tipo: O sistema deve incluir sigla do tipo de atendimento no início do nome (Id, Ad, Cr, Ho, La, Sv, Ba).
- RF222: Indicar Modalidade Diária: O sistema deve adicionar "Diária" ao nome quando "Dias a combinar" está ativado.
- RF223: Mostrar Horas de Trabalho: O sistema deve incluir quantidade de horas de trabalho no nome (ex: "12 Horas").
- RF224: Identificar Período: O sistema deve adicionar "(Diurno)", "(Noturno)" ou "(Diurno e Noturno)" baseado nos checkboxes selecionados.
- RF225: Indicar Combinar: O sistema deve adicionar "- Combinar Xx" quando "Dias a combinar" está ativado, onde X é a frequência semanal.
- RF226: Marcar 44h Semanais no Nome: O sistema deve adicionar "(44h)" ao nome quando opção está ativada.
- RF227: Listar Dias Selecionados: O sistema deve adicionar siglas dos dias selecionados ao nome (Sg, Tr, Qa, Qi, Sx, Sb, Dm) separadas por vírgula.
- RF228: Anexar Identificador: O sistema deve anexar identificador opcional ao nome quando preenchido.
- RF229: Exibir Valor no Nome: O sistema deve incluir valor do serviço formatado ao final do nome entre parênteses.
- RF230: Atualizar Nome em Tempo Real: O sistema deve atualizar o nome do serviço automaticamente sempre que qualquer campo do formulário é alterado.

## Listagem e Gerenciamento

- RF231: Listar Serviços: O sistema deve exibir lista paginada de todos os serviços do tenant com informações: Unidade, Nome, Feriados (Sim/Não), Ativo (Sim/Não), Valor e Ações.
- RF232: Pesquisar Serviços: O sistema deve permitir pesquisa de serviços por texto livre aplicando filtro em todos os campos visíveis da tabela.
- RF233: Ordenar Colunas: O sistema deve permitir ordenação crescente/decrescente em todas as colunas da listagem.
- RF234: Paginar Resultados: O sistema deve paginar os resultados da listagem permitindo navegação entre páginas.
- RF235: Editar Serviço: O sistema deve permitir editar cadastro do serviço existente carregando todos os dados para o formulário.
- RF236: Excluir Serviço: O sistema deve permitir excluir serviço do sistema (soft delete) após confirmação.
- RF237: Visualizar Serviço: O sistema deve permitir visualizar detalhes completos do serviço em tela dedicada.
- RF238: Exibir Total de Registros: O sistema deve exibir contador com total de serviços listados.

## Controle de Acesso

- RF239: Restringir por Perfil: O sistema deve permitir acesso ao módulo de serviços apenas para perfis autorizados: 1 (Administrador), 2, 6, 8 e 13.
- RF240: Validar Permissões CRUD: O sistema deve validar permissões específicas de criar, visualizar, atualizar e excluir serviços usando políticas de autorização (ServicoPolicy).
- RF241: Aplicar Filtro Multi-Tenancy: O sistema deve aplicar automaticamente filtro por tenant_id em todas as consultas de serviços.
- RF242: Permitir Seleção de Unidade para Admin: O sistema deve permitir administradores (role 1) selecionar manualmente a unidade ao criar serviço.
- RF243: Filtrar Serviços Ativos: O sistema deve permitir filtrar apenas serviços ativos por unidade através de endpoint específico.

## Auditoria e Logs

- RF244: Registrar Log de Criação: O sistema deve registrar log completo no canal "comercial" ao criar serviço incluindo usuário, dados enviados e resposta.
- RF245: Registrar Log de Atualização: O sistema deve registrar log completo no canal "comercial" ao atualizar serviço incluindo usuário, ID do serviço e dados alterados.
- RF246: Registrar Log de Exclusão: O sistema deve registrar log completo no canal "comercial" ao excluir serviço incluindo usuário e ID do serviço.
- RF247: Registrar Erros Detalhados: O sistema deve registrar erros com nível crítico incluindo stack trace completo e dados contextuais.
- RF248: Usar Transações para Integridade: O sistema deve usar transações de banco de dados (DB::beginTransaction) para operações de criação e atualização.

## Validações de Negócio

- RF249: Validar Tenant Obrigatório: O sistema deve validar que o tenant_id está presente em todas as operações de serviço.
- RF250: Validar Intervalo de Tempo: O sistema deve validar que o tempo de assistência está entre 1 e 24 horas.
- RF251: Requerer Pelo Menos um Período: O sistema deve validar que pelo menos um dos checkboxes (Diurno ou Noturno) está marcado.
- RF252: Validar Formato de Valor: O sistema deve validar que o valor do serviço está em formato numérico válido.
- RF253: Retornar 404 para Serviço Inexistente: O sistema deve retornar status 404 com mensagem apropriada ao buscar serviço que não existe.
- RF254: Usar UUID como Chave Primária: O sistema deve usar UUID como identificador único dos serviços ao invés de incremento numérico.
- RF255: Converter Booleanos para Inteiros: O sistema deve converter valores booleanos para 0/1 antes de enviar ao backend.
- RF256: Confirmar Antes de Salvar: O sistema deve exibir modal de confirmação antes de salvar novo serviço ou atualizar existente.
