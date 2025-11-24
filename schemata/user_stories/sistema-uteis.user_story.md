---
module: sistema-uteis
type: user_stories
domain: comunicacao
tags:
  - whatsapp
  - comunicacao
  - integracao
  - automacao
created_at: 2025-10-24
modified_at: 2025-11-18
---

# User Stories - Módulo Sistema/Úteis

> **Documento de Engenharia Reversa**
> **Módulo**: Sistema - Úteis
> **Data**: 2025-10-24
> **Sistema**: PrimeCare - Cia Cuidadores

---

## US057: Configurar WhatsApp Business para Unidade

**Como** administrador do sistema ou dono de franquia
**Quero** configurar WhatsApp Business para minha unidade
**Para** centralizar comunicação com clientes e candidatos

### Critérios de Sucesso
- Sistema cria instância usando CNPJ/nome da empresa
- Gera QR Code para conexão via WhatsApp Business
- Armazena token JWT para autenticação futura
- Vincula automaticamente ao tenant_id da unidade
- Exibe status de conexão em tempo real
- Mostra número e nome do perfil conectado
- Permite reconexão quando necessário
- Mantém histórico de conexões

### Fluxo de Configuração
1. Acessar configurações do WhatsApp
2. Sistema busca nome da instância (CNPJ)
3. Criar nova instância se não existir
4. Gerar QR Code para autenticação
5. Escanear QR Code com WhatsApp Business
6. Confirmar conexão bem-sucedida
7. Salvar credenciais no banco

### Informações Exibidas
- Status da conexão (conectado/desconectado)
- Número do WhatsApp conectado
- Nome do perfil Business
- Data/hora da última conexão
- Botões de ação (conectar/reconectar/desconectar)

### Rota
`/whatsapp` (Sistema > Úteis)

---

## US058: Gerenciar Contatos do WhatsApp

**Como** usuário do sistema com permissão
**Quero** gerenciar contatos do WhatsApp Business
**Para** organizar e categorizar contatos para comunicação

### Critérios de Sucesso
- Lista todos contatos salvos
- Permite adicionar novos contatos
- Valida formato de número brasileiro
- Categoriza contatos por tipo
- Permite edição de informações
- Confirma antes de excluir
- Importa contatos em massa (CSV)
- Exporta lista de contatos
- Busca por nome ou número

### Campos do Contato
- Nome completo*
- Número WhatsApp* (+55...)
- Categoria/Tipo
- Email
- Observações
- Tags
- Data de cadastro
- Última interação

### Categorias Típicas
- Cliente ativo
- Candidato
- Fornecedor
- Colaborador
- Familiar/Responsável
- Parceiro
- Outros

---

## US059: Enviar e Receber Mensagens

**Como** atendente ou usuário autorizado
**Quero** trocar mensagens via WhatsApp integrado
**Para** comunicar com contatos sem sair do sistema

### Critérios de Sucesso
- Exibe lista de conversas ativas
- Mostra histórico completo de mensagens
- Envia mensagens de texto instantaneamente
- Suporta envio de mídia (foto, vídeo, documento, áudio)
- Recebe mensagens em tempo real
- Marca como lida automaticamente
- Notifica sobre novas mensagens
- Permite arquivar conversas
- Mantém organização por data/hora

### Tipos de Mídia Suportados
- Imagens: JPEG, PNG, WebP (até 5MB)
- Vídeos: MP4, 3GPP (até 16MB)
- Áudios: AAC, AMR, MP3, OGG (até 16MB)
- Documentos: PDF, DOC, DOCX, XLS, XLSX, PPT, PPTX (até 100MB)

### Interface de Chat
- Lista de conversas à esquerda
- Área de mensagens ao centro
- Informações do contato à direita
- Campo de digitação com anexos
- Indicadores de status (enviando, enviado, entregue, lido)
- Timestamps em cada mensagem
- Botão de scroll para mensagens novas

---

## US060: Usar Templates de Mensagem

**Como** usuário do sistema
**Quero** criar e usar templates de mensagens
**Para** padronizar comunicação e economizar tempo

### Critérios de Sucesso
- Cria templates com texto fixo e variáveis
- Suporta variáveis dinâmicas ({{nome}}, {{data}}, {{horario}})
- Organiza por categoria/finalidade
- Permite edição de templates
- Duplica para criar variações
- Preview antes de enviar
- Aplica template com um clique
- Respeita aprovação Meta/WhatsApp

### Categorias de Templates
- Boas-vindas
- Confirmação de agendamento
- Lembrete de horário
- Solicitação de documentos
- Feedback de serviço
- Informações gerais
- Promoções (com aprovação)
- Notificações de sistema

### Variáveis Comuns
- {{nome}} - Nome do contato
- {{data}} - Data formatada
- {{horario}} - Horário formatado
- {{servico}} - Tipo de serviço
- {{unidade}} - Nome da unidade
- {{telefone}} - Telefone de contato
- {{endereco}} - Endereço da unidade

---

## US061: Enviar Mensagens em Massa

**Como** gerente ou coordenador
**Quero** enviar mensagens para múltiplos contatos
**Para** comunicar informações importantes ou campanhas

### Critérios de Sucesso
- Seleciona múltiplos destinatários
- Filtra por categoria/tags
- Personaliza com dados do contato
- Programa envio para data/hora futura
- Respeita limites da API (1000 msg/dia)
- Distribui envio para evitar bloqueio
- Gera relatório de envio
- Permite cancelar agendamentos
- Rastreia taxa de entrega

### Filtros de Seleção
- Por categoria de contato
- Por tags específicas
- Por data de cadastro
- Por última interação
- Por status (ativo/inativo)
- Por localização/região
- Seleção manual múltipla

### Relatório de Envio
- Total de destinatários
- Mensagens enviadas com sucesso
- Falhas de envio
- Taxa de entrega (%)
- Horário de início/fim
- Tempo total de envio
- Lista de erros

---

## US062: Analisar Métricas do WhatsApp

**Como** gestor ou administrador
**Quero** visualizar métricas de uso do WhatsApp
**Para** avaliar eficiência da comunicação

### Critérios de Sucesso
- Dashboard com indicadores principais
- Total de mensagens enviadas/recebidas
- Taxa de resposta média
- Tempo médio de resposta
- Horários de pico
- Conversas ativas por período
- Top contatos mais ativos
- Gráficos de evolução
- Exporta relatórios

### Métricas Principais
- Volume de mensagens (enviadas vs recebidas)
- Taxa de resposta (% respondidas)
- Tempo médio de primeira resposta
- Tempo médio de resolução
- Horários com maior volume
- Dias da semana mais movimentados
- Tipos de mídia mais usados
- Templates mais utilizados

### Períodos de Análise
- Hoje
- Últimos 7 dias
- Últimos 30 dias
- Mês atual
- Personalizado (data inicial e final)

---

## US063: Configurar Respostas Automáticas

**Como** administrador da unidade
**Quero** configurar respostas automáticas
**Para** melhorar atendimento fora do expediente

### Critérios de Sucesso
- Define mensagem de boas-vindas
- Configura resposta fora de horário
- Cria menu interativo com opções
- Define palavras-chave para ações
- Configura horário de expediente
- Personaliza por dia da semana
- Ativa/desativa automação
- Testa antes de ativar

### Tipos de Automação
- **Boas-vindas**: Primeiro contato do cliente
- **Fora de expediente**: Resposta automática com horários
- **Menu interativo**: Opções numeradas com ações
- **FAQ automático**: Respostas para perguntas frequentes
- **Encaminhamento**: Direciona para setor específico
- **Confirmação**: Confirma recebimento de mensagem
- **Fila de espera**: Informa posição na fila

### Configurações de Horário
- Segunda a Sexta: 08:00 às 18:00
- Sábado: 08:00 às 12:00
- Domingo: Fechado
- Feriados: Configurável
- Horário de almoço: 12:00 às 13:00

---

## US064: Fazer Backup de Conversas

**Como** administrador do sistema
**Quero** realizar backup de conversas do WhatsApp
**Para** garantir segurança e conformidade com LGPD

### Critérios de Sucesso
- Backup automático diário
- Backup manual sob demanda
- Inclui mensagens e mídia
- Compactação para economia
- Armazena em local seguro
- Permite restauração
- Define retenção de dados
- Criptografa backups
- Log de backups realizados

### Política de Retenção
- Mensagens: 2 anos
- Mídia: 1 ano
- Logs: 6 meses
- Backups: 90 dias
- Dados excluídos: 30 dias (lixeira)

### Conformidade LGPD
- Permite exclusão mediante solicitação
- Exporta dados do titular
- Anonimiza dados antigos
- Registro de consentimento
- Histórico de solicitações
- Prazo de 15 dias para atendimento

---

**Total**: 8 user stories (US057-US064)
**Rota documentada**: /whatsapp (Sistema > Úteis)
**Última atualização**: 2025-10-24