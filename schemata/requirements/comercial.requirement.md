---
module: comercial
type: requirements
category: vendas
domain: vendas
tags:
  - propostas
  - whatsapp
  - crm
  - pipeline
  - templates
created_at: 2025-10-24
modified_at: 2025-11-18
---

# Requisitos - Módulo Comercial

## Gestão de Propostas

- RF513: Criar Proposta Comercial: O sistema deve permitir criar propostas de serviços para clientes potenciais.
- RF514: Selecionar Unidade: O sistema deve exigir seleção da unidade responsável pela proposta.
- RF515: Registrar Dados do Cliente: O sistema deve capturar nome, telefone, email e endereço do cliente.
- RF516: Adicionar Múltiplos Serviços: O sistema deve permitir adicionar múltiplos serviços à proposta.
- RF517: Incluir Serviços Personalizados: O sistema deve permitir criar serviços customizados não cadastrados.
- RF518: Calcular Total Automaticamente: O sistema deve somar valores de todos os serviços selecionados.
- RF519: Definir Validade da Proposta: O sistema deve registrar data de validade da proposta.
- RF520: Anexar Documentos: O sistema deve permitir anexar arquivos à proposta (fotos, laudos, etc).
- RF521: Registrar Observações: O sistema deve ter campo de texto livre para observações.
- RF522: Gerar PDF da Proposta: O sistema deve gerar proposta formatada em PDF para envio.
- RF523: Enviar por WhatsApp: O sistema deve permitir envio direto via WhatsApp integrado.
- RF524: Enviar por Email: O sistema deve permitir envio automático por email.
- RF525: Rastrear Status: O sistema deve controlar status: Rascunho, Enviada, Aprovada, Recusada, Expirada.

## Listar e Gerenciar Propostas

- RF526: Listar Todas as Propostas: O sistema deve exibir lista paginada de propostas.
- RF527: Filtrar por Status: O sistema deve permitir filtrar propostas por status atual.
- RF528: Filtrar por Período: O sistema deve permitir filtrar por data de criação ou validade.
- RF529: Pesquisar por Cliente: O sistema deve permitir busca por nome ou telefone do cliente.
- RF530: Visualizar Detalhes: O sistema deve exibir proposta completa em tela dedicada.
- RF531: Editar Proposta: O sistema deve permitir editar propostas não aprovadas.
- RF532: Aprovar Proposta: O sistema deve registrar aprovação com data e responsável.
- RF533: Recusar Proposta: O sistema deve registrar motivo da recusa.
- RF534: Reenviar Proposta: O sistema deve permitir reenviar por WhatsApp/email.
- RF535: Converter em Contrato: O sistema deve facilitar conversão de proposta aprovada em contrato.
- RF536: Clonar Proposta: O sistema deve permitir duplicar proposta existente.
- RF537: Histórico de Alterações: O sistema deve manter log de todas as modificações.

## Ações da Proposta

- RF538: Registrar Ações: O sistema deve permitir adicionar ações de acompanhamento (ligação, visita, negociação).
- RF539: Definir Tipo de Ação: O sistema deve classificar ação: Contato, Visita, Negociação, Follow-up.
- RF540: Agendar Ação Futura: O sistema deve permitir agendar ações com data e hora.
- RF541: Vincular Usuário: O sistema deve associar ação a um usuário responsável.
- RF542: Notificar Ações Agendadas: O sistema deve alertar sobre ações próximas.
- RF543: Registrar Resultado: O sistema deve capturar resultado da ação executada.
- RF544: Timeline de Ações: O sistema deve exibir histórico completo de ações em ordem cronológica.

## Configuração de Contatos para Boas-Vindas

- RF545: Cadastrar Contatos Boas-Vindas: O sistema deve permitir cadastrar contatos que receberão mensagens automáticas.
- RF546: Vincular a Unidade: O sistema deve associar contatos a unidades específicas.
- RF547: Definir Telefone: O sistema deve validar número de telefone no formato WhatsApp.
- RF548: Ativar/Desativar Contato: O sistema deve controlar quais contatos estão ativos.
- RF549: Listar Contatos: O sistema deve exibir lista de contatos configurados por unidade.
- RF550: Editar Contato: O sistema deve permitir alterar dados do contato.
- RF551: Excluir Contato: O sistema deve remover contato da lista de envio automático.

## Integração WhatsApp Business

- RF552: Conectar Instância WhatsApp: O sistema deve integrar com Meta WhatsApp Business API.
- RF553: Gerenciar Múltiplas Instâncias: O sistema deve suportar instâncias diferentes por unidade.
- RF554: Validar Conexão: O sistema deve verificar status de conexão da instância.
- RF555: Listar Conversas: O sistema deve exibir todas as conversas ativas.
- RF556: Filtrar Conversas: O sistema deve permitir filtrar por lidas/não lidas, data, contato.
- RF557: Exibir Mensagens: O sistema deve mostrar histórico completo de cada conversa.
- RF558: Enviar Mensagens: O sistema deve permitir envio de texto, áudio, imagem, documento.
- RF559: Enviar Mensagens em Massa: O sistema deve permitir envio para múltiplos contatos.
- RF560: Usar Templates: O sistema deve integrar com templates aprovados do WhatsApp Business.
- RF561: Agendar Envio: O sistema deve permitir agendar mensagens para data/hora futura.
- RF562: Marcar como Lida: O sistema deve atualizar status de leitura das mensagens.
- RF563: Adicionar Anotações: O sistema deve permitir anotações internas sobre conversas.
- RF564: Atribuir Conversa: O sistema deve atribuir conversa a usuário específico.

## Gerenciamento de Contatos WhatsApp

- RF565: Listar Contatos: O sistema deve exibir lista de todos os contatos do WhatsApp.
- RF566: Importar Contatos: O sistema deve importar contatos da lista do WhatsApp Business.
- RF567: Adicionar Contato Manual: O sistema deve permitir adicionar contatos manualmente.
- RF568: Categorizar Contatos: O sistema deve permitir criar tags e categorias.
- RF569: Pesquisar Contatos: O sistema deve buscar por nome, telefone ou tag.
- RF570: Visualizar Histórico: O sistema deve exibir histórico completo de interações.
- RF571: Exportar Contatos: O sistema deve exportar lista de contatos em CSV.
- RF572: Bloquear/Desbloquear: O sistema deve gerenciar contatos bloqueados.

## Templates de Mensagens

- RF573: Criar Template: O sistema deve permitir criar modelos de mensagem reutilizáveis.
- RF574: Usar Variáveis: O sistema deve suportar variáveis dinâmicas (nome, data, valor, etc).
- RF575: Categorizar Templates: O sistema deve classificar por tipo (proposta, boas-vindas, cobrança, etc).
- RF576: Listar Templates: O sistema deve exibir todos os templates cadastrados.
- RF577: Editar Template: O sistema deve permitir alterar conteúdo do template.
- RF578: Ativar/Desativar: O sistema deve controlar disponibilidade dos templates.
- RF579: Enviar com Template: O sistema deve preencher automaticamente variáveis ao enviar.
- RF580: Histórico de Uso: O sistema deve rastrear quantas vezes cada template foi usado.

## Remetentes (Phone Numbers)

- RF581: Cadastrar Número Remetente: O sistema deve registrar números WhatsApp Business autorizados.
- RF582: Validar Número: O sistema deve verificar se número está ativo na Meta API.
- RF583: Vincular a Unidade: O sistema deve associar número a unidades específicas.
- RF584: Definir Nome de Display: O sistema deve configurar nome exibido para clientes.
- RF585: Controlar Quota: O sistema deve monitorar limite de mensagens do número.
- RF586: Listar Remetentes: O sistema deve exibir todos os números cadastrados.
- RF587: Ativar/Desativar: O sistema deve controlar quais números estão em uso.
- RF588: Renovar Token: O sistema deve gerenciar renovação de tokens de acesso da Meta API.

## Automação de Mensagens

- RF589: Enviar Boas-Vindas Automático: O sistema deve enviar mensagem automática a novos clientes.
- RF590: Enviar Confirmação de Proposta: O sistema deve notificar automaticamente ao enviar proposta.
- RF591: Lembrete de Proposta: O sistema deve enviar lembretes de propostas pendentes.
- RF592: Notificação de Vencimento: O sistema deve alertar sobre propostas próximas de expirar.
- RF593: Acompanhamento Pós-Envio: O sistema deve agendar follow-up automático após X dias.
- RF594: Mensagem de Agradecimento: O sistema deve enviar agradecimento após aprovação.

## Métricas e Relatórios

- RF595: Dashboard de Propostas: O sistema deve exibir métricas de conversão de propostas.
- RF596: Taxa de Conversão: O sistema deve calcular % de propostas aprovadas.
- RF597: Tempo Médio de Resposta: O sistema deve medir tempo entre envio e resposta.
- RF598: Ranking de Serviços: O sistema deve identificar serviços mais propostos.
- RF599: Relatório de Vendedores: O sistema deve comparar desempenho dos vendedores.
- RF600: Análise de Motivos de Recusa: O sistema deve consolidar razões de recusas.
- RF601: Funil de Vendas: O sistema deve visualizar pipeline comercial.
- RF602: Exportar Relatórios: O sistema deve gerar relatórios em PDF/Excel.

## Controle de Acesso

- RF603: Restringir por Perfil: O sistema deve permitir acesso comercial para perfis: 1, 2, 6, 8, 13.
- RF604: Filtrar por Unidade: O sistema deve mostrar apenas propostas da unidade do usuário.
- RF605: Aprovar Propostas: O sistema deve exigir permissão específica para aprovação.
- RF606: Configurar WhatsApp: O sistema deve restringir configurações a administradores.
- RF607: Auditoria de Ações: O sistema deve registrar todas as interações no log comercial.