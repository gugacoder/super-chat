---
module: cia-sabe-tudo
type: requirements
category: suporte
domain: suporte
tags:
  - chatbot
  - typebot
  - ajuda
  - faq
  - integracao
created_at: 2025-10-24
modified_at: 2025-11-18
---

# Requisitos - Módulo Cia Sabe Tudo

## Integração com Typebot

- RF758: Integrar Chatbot de Suporte: O sistema deve integrar chatbot Typebot via iframe.
- RF759: Configurar URL do Typebot: O sistema deve apontar para https://typebot.co/pops-cia-cuidadores.
- RF760: Exibir Interface Completa: O sistema deve renderizar iframe sem bordas ocupando largura total.
- RF761: Definir Altura do Iframe: O sistema deve configurar altura de 600px para o chatbot.
- RF762: Carregar de Forma Assíncrona: O sistema deve carregar iframe sem bloquear interface.
- RF763: Exibir Loading: O sistema deve mostrar spinner enquanto carrega (se necessário).

## Interface do Usuário

- RF764: Exibir Card Container: O sistema deve mostrar chatbot dentro de mat-card.
- RF765: Título "Cia sabe tudo": O sistema deve exibir título no header do card.
- RF766: Dividir Visualmente: O sistema deve usar mat-divider entre header e conteúdo.
- RF767: Responsividade: O sistema deve adaptar largura do iframe ao container pai.

## Acesso ao Módulo

- RF768: Menu "Cia sabe tudo": O sistema deve exibir item no menu principal com ícone help_outline.
- RF769: Rota `/suporte`: O sistema deve configurar rota dedicada para o módulo.
- RF770: Perfis Autorizados: O sistema deve permitir acesso conforme configuração de RBAC.
- RF771: Navegação Direta: O sistema deve permitir acesso direto via URL.

## Funcionalidades do Chatbot

- RF772: Responder Perguntas Frequentes: O chatbot deve fornecer respostas automáticas sobre o sistema.
- RF773: Orientar Usuários: O chatbot deve guiar usuários em tarefas comuns.
- RF774: Coletar Feedback: O chatbot deve permitir registro de sugestões e reclamações.
- RF775: Escalar para Humano: O chatbot deve oferecer opção de falar com suporte humano.
- RF776: Registrar Conversas: O sistema Typebot deve manter histórico de interações.
- RF777: Base de Conhecimento: O chatbot deve acessar documentação e tutoriais do sistema.
- RF778: Contexto do Usuário: O chatbot deve reconhecer perfil e unidade do usuário logado.

## Integrações Typebot

- RF779: Webhook de Eventos: O sistema Typebot deve notificar eventos importantes via webhook.
- RF780: Variáveis de Contexto: O sistema deve passar dados do usuário para o Typebot (se configurado).
- RF781: Personalização por Tenant: O chatbot deve adaptar respostas conforme unidade/franquia.
- RF782: Multi-idioma: O chatbot deve suportar português brasileiro.

## Administração

- RF783: Gerenciar Fluxos no Typebot: Administradores devem configurar fluxos diretamente na plataforma Typebot.
- RF784: Atualizar Base de Conhecimento: Administradores devem manter conteúdo atualizado no Typebot.
- RF785: Monitorar Interações: Administradores devem acompanhar métricas de uso do chatbot.
- RF786: Exportar Conversas: O sistema Typebot deve permitir exportação de logs para análise.

## Performance e Disponibilidade

- RF787: Timeout de Carregamento: O sistema deve exibir mensagem se iframe não carregar em 10 segundos.
- RF788: Fallback de Erro: O sistema deve mostrar informações de contato alternativas se Typebot estiver offline.
- RF789: Cache de Respostas: O Typebot deve cachear respostas frequentes para performance.
- RF790: Disponibilidade 24/7: O chatbot deve estar disponível a qualquer hora.

## Segurança

- RF791: Isolamento de Contexto: O iframe deve rodar em contexto isolado (sandbox).
- RF792: HTTPS Obrigatório: A integração deve usar conexão segura.
- RF793: Validar Origem: O sistema deve validar origem do iframe (typebot.co).
- RF794: Proteção de Dados: O chatbot não deve armazenar dados sensíveis (senhas, CPF completo).
