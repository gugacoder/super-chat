---
module: sistema-uteis
type: requirements
category: sistema
domain: integracao
tags:
  - sistema
  - whatsapp
  - integracao
  - api
  - mensagens
  - automacao
created_at: 2025-10-24
modified_at: 2025-11-18
---

# Requisitos - Módulo Sistema/Úteis

> **Documento de Engenharia Reversa - Padrão OSD (O Sistema Deve)**
> **Módulo**: Sistema - Úteis
> **Data**: 2025-10-24
> **Sistema**: PrimeCare - Cia Cuidadores

---

## WhatsApp Business API

### Gestão de Instância

- RF461: Criar Instância WhatsApp: O sistema deve permitir criar nova instância WhatsApp Business para a unidade.

- RF462: Validar Nome da Instância: O sistema deve usar o CNPJ/nome da empresa como identificador da instância.

- RF463: Conectar Instância: O sistema deve gerar QR Code para conexão do WhatsApp Business.

- RF464: Verificar Status da Conexão: O sistema deve verificar e exibir status da conexão (conectado/desconectado).

- RF465: Salvar Credenciais JWT: O sistema deve armazenar token JWT para autenticação com a API.

- RF466: Associar ao Tenant: O sistema deve vincular instância WhatsApp ao tenant_id da unidade.

- RF467: Reconectar Instância: O sistema deve permitir reconexão quando a instância desconectar.

- RF468: Exibir Número Conectado: O sistema deve mostrar número do WhatsApp conectado após autenticação.

- RF469: Mostrar Nome do Perfil: O sistema deve exibir nome do perfil WhatsApp Business conectado.

### Gerenciamento de Contatos

- RF470: Listar Contatos: O sistema deve exibir lista de contatos do WhatsApp da unidade.

- RF471: Criar Novo Contato: O sistema deve permitir adicionar novos contatos com nome e telefone.

- RF472: Categorizar Contatos: O sistema deve permitir categorização de contatos por tipo/grupo.

- RF473: Editar Contato: O sistema deve permitir edição de informações do contato.

- RF474: Excluir Contato: O sistema deve permitir exclusão de contatos com confirmação.

- RF475: Importar Contatos: O sistema deve permitir importação em massa de contatos.

- RF476: Exportar Contatos: O sistema deve permitir exportação da lista de contatos.

- RF477: Buscar Contatos: O sistema deve permitir busca por nome ou número.

### Conversas e Mensagens

- RF478: Listar Conversas: O sistema deve exibir lista de conversas ativas do WhatsApp.

- RF479: Visualizar Conversa: O sistema deve permitir visualização do histórico de mensagens.

- RF480: Enviar Mensagem de Texto: O sistema deve permitir envio de mensagens de texto.

- RF481: Enviar Mídia: O sistema deve permitir envio de imagens, vídeos, documentos e áudios.

- RF482: Receber Mensagens: O sistema deve receber e armazenar mensagens recebidas em tempo real.

- RF483: Marcar como Lida: O sistema deve marcar mensagens como lidas automaticamente.

- RF484: Notificar Novas Mensagens: O sistema deve notificar usuário sobre novas mensagens recebidas.

- RF485: Arquivar Conversa: O sistema deve permitir arquivamento de conversas concluídas.

### Templates de Mensagem

- RF486: Criar Template: O sistema deve permitir criação de templates de mensagem reutilizáveis.

- RF487: Usar Variáveis: O sistema deve suportar variáveis dinâmicas nos templates ({{nome}}, {{data}}).

- RF488: Categorizar Templates: O sistema deve organizar templates por categoria/finalidade.

- RF489: Editar Template: O sistema deve permitir edição de templates existentes.

- RF490: Excluir Template: O sistema deve permitir exclusão de templates não utilizados.

- RF491: Duplicar Template: O sistema deve permitir duplicação de templates para criar variações.

- RF492: Aprovar Template: O sistema deve controlar aprovação de templates conforme política Meta.

### Envio em Massa

- RF493: Selecionar Múltiplos Contatos: O sistema deve permitir seleção de múltiplos destinatários.

- RF494: Programar Envio: O sistema deve permitir agendamento de mensagens para data/hora futura.

- RF495: Personalizar Mensagens: O sistema deve personalizar mensagem com dados do contato.

- RF496: Controlar Taxa de Envio: O sistema deve respeitar limites de envio da API do WhatsApp.

- RF497: Relatório de Envio: O sistema deve gerar relatório de mensagens enviadas/falhas.

- RF498: Cancelar Envio Programado: O sistema deve permitir cancelamento de envios agendados.

### Gerenciamento de Mídia

- RF499: Upload de Arquivos: O sistema deve permitir upload de arquivos até limites do WhatsApp.

- RF500: Validar Formatos: O sistema deve validar formatos de mídia suportados pelo WhatsApp.

- RF501: Armazenar Mídia: O sistema deve armazenar mídia enviada/recebida organizadamente.

- RF502: Comprimir Imagens: O sistema deve otimizar imagens para envio eficiente.

- RF503: Gerar Miniaturas: O sistema deve gerar previews de mídia para visualização rápida.

- RF504: Download de Mídia: O sistema deve permitir download de mídia recebida.

### Webhooks e Integrações

- RF505: Receber Webhooks: O sistema deve processar webhooks do WhatsApp Business API.

- RF506: Processar Status: O sistema deve atualizar status de mensagens (enviada, entregue, lida).

- RF507: Registrar Eventos: O sistema deve registrar todos eventos de webhook para auditoria.

- RF508: Reprocessar Falhas: O sistema deve ter mecanismo de retry para webhooks falhos.

- RF509: Validar Assinatura: O sistema deve validar assinatura dos webhooks para segurança.

### Análise e Relatórios

- RF510: Dashboard de Mensagens: O sistema deve exibir métricas de mensagens (enviadas, recebidas, lidas).

- RF511: Taxa de Resposta: O sistema deve calcular taxa e tempo médio de resposta.

- RF512: Horários de Pico: O sistema deve identificar horários com maior volume de mensagens.

- RF513: Relatório por Período: O sistema deve gerar relatórios por período selecionado.

- RF514: Exportar Relatórios: O sistema deve permitir exportação de relatórios em PDF/Excel.

### Automação e Respostas

- RF515: Resposta de Boas-Vindas: O sistema deve enviar mensagem automática para novos contatos.

- RF516: Resposta Fora de Horário: O sistema deve responder automaticamente fora do expediente.

- RF517: Menu Interativo: O sistema deve suportar criação de menus interativos com botões.

- RF518: Encaminhamento Automático: O sistema deve encaminhar mensagens baseadas em palavras-chave.

- RF519: Fila de Atendimento: O sistema deve gerenciar fila de atendimento com distribuição.

### Permissões e Segurança

- RF520: Controle por Perfil: O sistema deve restringir acesso ao WhatsApp por perfil de usuário.

- RF521: Log de Ações: O sistema deve registrar todas ações realizadas no módulo WhatsApp.

- RF522: Criptografia de Dados: O sistema deve criptografar dados sensíveis de mensagens.

- RF523: Backup de Conversas: O sistema deve realizar backup periódico de conversas.

- RF524: Conformidade LGPD: O sistema deve permitir exclusão de dados mediante solicitação.

---

**Total**: 64 requisitos (RF461-RF524)
**Rota documentada**: /whatsapp (Sistema > Úteis)
**Última atualização**: 2025-10-24