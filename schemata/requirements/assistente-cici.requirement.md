---
module: assistente-cici
type: requirements
category: inteligencia-artificial
domain: marketing
tags:
  - assistente-virtual
  - chatgpt
  - marketing
  - branding
  - ia
  - cici
created_at: 2025-10-24
modified_at: 2025-11-18
---

# Requisitos - Módulo Assistente Cici

## Integração com ChatGPT

- RF795: Integrar GPT Customizado: O sistema deve integrar com ChatGPT via link direto.
- RF796: Configurar URL do GPT: O sistema deve apontar para https://chatgpt.com/g/g-67e725acaaec81919e4c124c0e8fb824.
- RF797: Abrir em Nova Aba: O sistema deve abrir assistente em nova janela do navegador (_blank).
- RF798: Abertura Automática: O sistema deve abrir assistente automaticamente no ngOnInit.
- RF799: Botão Manual: O sistema deve oferecer botão para reabrir assistente se necessário.

## Interface do Usuário

- RF800: Exibir Card Explicativo: O sistema deve mostrar card com informações sobre a assistente.
- RF801: Título "Assistente Cici": O sistema deve exibir título no header do card.
- RF802: Descrição da Assistente: O sistema deve explicar que Cici é "Regente do Marketing e Cuidadora da Marca".
- RF803: Dividir Visualmente: O sistema deve usar mat-divider entre header e conteúdo.
- RF804: Botão com Ícone: O sistema deve exibir botão "Abrir Assistente" com ícone open_in_new.
- RF805: Feedback Visual: O sistema deve usar mat-stroked-button color="primary" para destaque.

## Acesso ao Módulo

- RF806: Menu "Assistente Cici": O sistema deve exibir item no menu principal com ícone assistant.
- RF807: Rota `/assistente-cici`: O sistema deve configurar rota dedicada para o módulo.
- RF808: Perfis Autorizados: O sistema deve permitir acesso conforme configuração de RBAC.
- RF809: Navegação Direta: O sistema deve permitir acesso direto via URL.

## Funcionalidades da Assistente

- RF810: Especialista em Marketing: A assistente deve ter conhecimento sobre marketing e branding.
- RF811: Contexto Cia Cuidadores: A assistente deve conhecer valores, missão e serviços da Cia Cuidadores.
- RF812: Criar Conteúdo: A assistente deve auxiliar na criação de posts, textos e campanhas.
- RF813: Análise de Estratégias: A assistente deve avaliar e sugerir estratégias de marketing.
- RF814: Orientação de Marca: A assistente deve manter consistência com identidade visual e tom de voz.
- RF815: Ideias Criativas: A assistente deve gerar ideias para campanhas e ações promocionais.
- RF816: Copywriting: A assistente deve criar títulos, slogans e textos publicitários.
- RF817: Análise de Tendências: A assistente deve orientar sobre tendências do mercado de home care.

## Persona da Assistente

- RF818: Nome: Cici - abreviação de Cia Cuidadores.
- RF819: Título: Regente do Marketing e Cuidadora da Marca.
- RF820: Tom de Voz: Profissional, acolhedor e criativo.
- RF821: Expertise: Marketing digital, branding, comunicação institucional.
- RF822: Valores: Cuidado, empatia, profissionalismo, inovação.
- RF823: Conhecimento do Negócio: Serviços de cuidadores, home care, atendimento domiciliar.

## Casos de Uso

- RF824: Criar Posts para Redes Sociais: A assistente deve gerar conteúdo para Instagram, Facebook, LinkedIn.
- RF825: Desenvolver Campanhas: A assistente deve planejar campanhas sazonais e promocionais.
- RF826: Elaborar Emails Marketing: A assistente deve criar textos para newsletters e emails.
- RF827: Criar Material Institucional: A assistente deve auxiliar em folders, apresentações e documentos.
- RF828: Orientar Comunicação com Cliente: A assistente deve sugerir abordagens e scripts de atendimento.
- RF829: Analisar Concorrência: A assistente deve comparar estratégias e posicionamento.
- RF830: Planejar Eventos: A assistente deve auxiliar no planejamento de eventos e ações presenciais.

## Configuração do GPT

- RF831: Instruções Customizadas: O GPT deve ter instruções personalizadas sobre Cia Cuidadores.
- RF832: Base de Conhecimento: O GPT deve ter acesso a arquivos sobre a empresa (se configurado).
- RF833: Capacidades Habilitadas: Web browsing, geração de imagens (DALL-E), análise de dados.
- RF834: Restrições: Não deve criar conteúdo que contradiga valores da marca.
- RF835: Tom e Estilo: Deve manter consistência com comunicação institucional.

## Privacidade e Segurança

- RF836: Conta OpenAI: Usuários devem ter conta ChatGPT para acessar (Plus para GPTs personalizados).
- RF837: Dados Sensíveis: Usuários não devem compartilhar dados confidenciais com a assistente.
- RF838: Termos OpenAI: Uso está sujeito aos termos de serviço da OpenAI.
- RF839: Histórico de Conversas: Conversas ficam armazenadas na conta OpenAI do usuário.
- RF840: LGPD: Orientar usuários sobre não compartilhar dados pessoais de clientes/funcionários.

## Disponibilidade

- RF841: Dependência Externa: Módulo depende de disponibilidade do ChatGPT.
- RF842: Conta Premium: GPTs customizados requerem ChatGPT Plus (pago).
- RF843: Tratamento de Erro: Sistema deve orientar usuário se link não abrir.
- RF844: Disponibilidade 24/7: Assistente disponível conforme disponibilidade da OpenAI.

## Administração

- RF845: Gerenciar GPT: Administradores devem configurar GPT diretamente na plataforma OpenAI.
- RF846: Atualizar Instruções: Administradores devem manter instruções personalizadas atualizadas.
- RF847: Adicionar Conhecimento: Administradores podem fazer upload de documentos sobre a empresa.
- RF848: Monitorar Uso: Administradores devem acompanhar métricas na plataforma OpenAI.
- RF849: Compartilhar Link: GPT deve estar configurado como "Anyone with the link" para acesso.

## Futuras Integrações

- RF850: API OpenAI: Futura integração via API para incorporar diretamente no sistema.
- RF851: Histórico Interno: Armazenar conversas importantes internamente (com consentimento).
- RF852: Analytics: Rastrear uso e tópicos mais consultados.
- RF853: Customização por Perfil: Criar assistentes especializados para diferentes departamentos.
