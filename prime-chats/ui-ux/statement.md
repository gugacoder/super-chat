Com base na pesquisa sobre patterns de arquitetura de agentes, streaming real-time, e message queues, aqui está seu outline corrigido e organizado:

## Sistema de Chat com Agente IA Analítico

### Gerenciamento de Sessão
* Criar chat e retornar ID único ao receber primeira mensagem
* Aplicação mantém lista de chats ativos
* Chat pode ser acessado/retomado por ID a qualquer momento
* Deletar chat limpa todos recursos associados (mensagens, pensamentos, artefatos)

### Arquitetura de Mensagens (Message Queue Pattern)
* Fila de mensagens do usuário (FIFO)
  - Usuário envia mensagens para fila
  - Agente consome mensagens sequencialmente
  - Status de leitura por mensagem (não lida/lida/processando)
  - UI monitora status para feedback visual

### Estado do Agente
* Estado binário: processando/idle
* UI monitora estado continuamente
* Transições de estado sincronizadas com fila

### Canais de Comunicação (Pub/Sub Pattern)
* Canal de pensamento (thinking stream)
  - Agente emite pensamentos durante processamento
  - UI exibe último pensamento em tempo real
  - Streaming token-by-token para transparência
  - Visível apenas quando agente em processamento

* Canal de mensagens (response stream)
  - Agente emite respostas incrementalmente
  - UI constrói markdown localmente (streaming)
  - Mensagens persistidas em histórico
  - Suporta citações e referências

* Canal de artefatos (artifact storage)
  - Artefatos com visibilidade: interna (agente only) / externa (UI pode acessar)
  - Metadados: ID, tipo, timestamp, visibilidade
  - UI cria links para artefatos externos mencionados
  - Artefatos renderizados no painel lateral

### Interface do Usuário
Painel esquerdo (70%):
  - Histórico de mensagens (usuário + agente)
  - Indicador de pensamento (quando processando)
  - Mensagens em streaming (construção incremental)
  - Mensagens em fila (pending feedback)
  - Input do usuário (sempre acessível)

Painel direito (30%):
  - Lista de artefatos externos
  - Preview/download de artefatos (pdf, png, etc)
  - Links clicáveis mencionados nas mensagens

.----------------------------.----------------------------.
|                            |                            |
|             {user message} |                            |
|                            |                            |
| {agent thinking}           |                            |
| {agent message}            |                            |
|                            |                            |
|             {user message} |                            |
|                            |      ARTEFATO              |
| {agent thinking}           |        pdf                 |
| {agent message}            |        png                 |
|                            |        etc                 |
|             {user message} |                            |
|                            |                            |
| {agent thinking...}        |                            |
| {agent message...}         |                            |
|                            |                            |
| {queued user input}        |                            |
|----------------------------|                            |
| {user intput}              |                            |
'----------------------------'----------------------------'
