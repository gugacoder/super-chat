---
module: cia-sabe-tudo
type: user_stories
domain: suporte
tags:
  - chatbot
  - suporte
  - typebot
  - ajuda
  - faq
created_at: 2025-10-24
modified_at: 2025-11-18
---

# User Stories - Módulo Cia Sabe Tudo

## US079: Acessar Chatbot de Suporte

**Como** usuário do sistema
**Quero** acessar um assistente virtual de suporte
**Para** tirar dúvidas e resolver problemas rapidamente

### Critérios de Sucesso

- Menu "Cia sabe tudo" visível com ícone de ajuda
- Rota `/suporte` carrega interface do chatbot
- Iframe do Typebot renderiza sem bordas
- Altura de 600px para visualização adequada
- Largura responsiva ocupando todo container
- Loading spinner enquanto carrega (se necessário)
- Interface integrada ao layout do sistema

### Acesso

- Disponível para todos os perfis autorizados
- Acesso direto via menu principal
- Navegação direta por URL

---

## US080: Obter Ajuda Automatizada

**Como** usuário com dúvidas sobre o sistema
**Quero** conversar com chatbot inteligente
**Para** obter respostas imediatas sem esperar suporte humano

### Critérios de Sucesso

- Chatbot responde em português brasileiro
- Base de conhecimento sobre funcionalidades do sistema
- Respostas automáticas para perguntas frequentes
- Orientação passo a passo para tarefas comuns
- Sugestões contextualizadas conforme perfil do usuário
- Reconhecimento de intenção do usuário
- Fluxos conversacionais intuitivos

### Tópicos de Ajuda

- Como criar assistidos
- Como gerenciar escalas
- Como registrar pontos
- Como gerar relatórios
- Como lançar contas financeiras
- Como enviar propostas
- Dúvidas sobre permissões
- Problemas de acesso
- Configurações do sistema

---

## US081: Escalar para Suporte Humano

**Como** usuário que não conseguiu resolver via chatbot
**Quero** solicitar atendimento humano
**Para** resolver problemas mais complexos

### Critérios de Sucesso

- Opção "Falar com atendente" visível no chatbot
- Coleta de informações do problema
- Coleta de dados de contato
- Criação de ticket de suporte
- Notificação à equipe de suporte
- Confirmação de abertura do chamado
- Prazo estimado de retorno
- Número do protocolo

### Informações Coletadas

- Nome do usuário
- Unidade/Franquia
- Perfil de acesso
- Descrição do problema
- Prints (se possível)
- Passos já tentados
- Urgência do chamado

---

## US082: Fornecer Feedback sobre o Sistema

**Como** usuário do sistema
**Quero** enviar sugestões e reclamações
**Para** contribuir com melhorias do sistema

### Critérios de Sucesso

- Fluxo de feedback no chatbot
- Categorização: Sugestão, Reclamação, Elogio
- Campo de descrição livre
- Opção de anexar prints (se possível)
- Classificação de prioridade
- Confirmação de recebimento
- Agradecimento personalizado
- Registro para análise da equipe

### Categorias de Feedback

- Sugestão de funcionalidade
- Melhoria de usabilidade
- Reclamação sobre bug
- Elogio à equipe ou sistema
- Solicitação de treinamento
- Dúvida sobre processo

---

## US083: Aprender Sobre Funcionalidades

**Como** novo usuário do sistema
**Quero** acessar tutoriais e documentação
**Para** aprender a usar o sistema de forma autônoma

### Critérios de Sucesso

- Tutoriais passo a passo via chatbot
- Vídeos explicativos (links)
- Documentação contextual
- Exemplos práticos
- Fluxos guiados para tarefas comuns
- Dicas e boas práticas
- Atalhos e funcionalidades avançadas

### Tópicos de Treinamento

- Primeiro acesso ao sistema
- Navegação no menu
- Cadastros básicos
- Gestão de escalas
- Controle financeiro
- Relatórios gerenciais
- Configurações de unidade
- Integrações (WhatsApp, Zapsign)

---

## US084: Configurar Fluxos do Chatbot

**Como** administrador do sistema
**Quero** gerenciar conteúdo e fluxos do chatbot
**Para** manter informações atualizadas e relevantes

### Critérios de Sucesso

- Acesso à plataforma Typebot
- Editor visual de fluxos conversacionais
- Criação de novos fluxos
- Edição de respostas existentes
- Condicionais baseadas em perfil/unidade
- Integração com webhooks (se necessário)
- Teste de fluxos antes de publicar
- Publicação de atualizações

### Configurações Disponíveis

- Mensagens de boas-vindas
- Perguntas frequentes
- Fluxos de escalação
- Formulários de coleta
- Respostas automáticas
- Horários de atendimento
- Mensagens de fallback
- Integrações externas

---

## US085: Monitorar Uso do Chatbot

**Como** gestor de suporte
**Quero** acompanhar métricas de uso do chatbot
**Para** identificar melhorias e avaliar efetividade

### Critérios de Sucesso

- Dashboard de analytics no Typebot
- Número de conversas por período
- Perguntas mais frequentes
- Taxa de resolução automática
- Taxa de escalação para humano
- Tempo médio de interação
- Horários de maior uso
- Satisfação dos usuários
- Exportação de dados

### Indicadores

- Total de conversas mensais
- Conversas resolvidas pelo bot
- Conversas escaladas
- Feedbacks recebidos
- Usuários únicos atendidos
- Perguntas sem resposta
- Fluxos mais utilizados
- Taxa de abandono

---

## US086: Integrar Chatbot com Contexto do Sistema

**Como** desenvolvedor
**Quero** passar dados do usuário logado para o chatbot
**Para** personalizar experiência e respostas

### Critérios de Sucesso

- Injeção de variáveis no iframe (se suportado)
- Identificação do usuário logado
- Contexto de tenant_id/unidade
- Perfil de acesso do usuário
- Respostas adaptadas ao contexto
- Atalhos diretos para módulos específicos
- Histórico de interações por usuário

### Variáveis de Contexto

- Nome do usuário
- Email do usuário
- Perfil (role)
- Unidade/Franquia
- Módulos com acesso
- Idioma preferencial
- Timezone

---

## US087: Garantir Disponibilidade do Suporte

**Como** usuário do sistema
**Quero** ter acesso ao suporte 24/7
**Para** resolver problemas a qualquer momento

### Critérios de Sucesso

- Chatbot disponível 24 horas por dia
- Tratamento de erro se Typebot estiver offline
- Mensagem alternativa com contatos
- Email de suporte visível
- WhatsApp de emergência
- Telefone de suporte (horário comercial)
- Timeout máximo de 10 segundos no carregamento
- Fallback gracioso em caso de falha

### Informações de Fallback

- Email: suporte@ciacuidadores.com.br
- WhatsApp: (XX) XXXXX-XXXX
- Telefone: (XX) XXXX-XXXX (Seg-Sex 8h-18h)
- Status da plataforma: status.ciacuidadores.com.br
