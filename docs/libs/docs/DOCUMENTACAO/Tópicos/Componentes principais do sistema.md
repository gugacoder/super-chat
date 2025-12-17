---
up:
  - "[[Visão Geral do NIC]]"
title: Componentes principais do sistema
description: Descrição dos quatro componentes essenciais do NIC — Chat NIC, base de conhecimento, documentação estruturada e infraestrutura técnica — detalhando suas funções e interações.
status: publicado
tags:
  - NIC
  - Inteligência
  - Conhecimento
  - Chat
  - Base
  - Documentação
  - Infraestrutura
  - Sistemas
  - Processa
author:
  - Aline Vieira de Barros
  - Guga Coder
created: 2025-07-31
related:
  - "[[Função do Chat NIC]]"
  - "[[Padrões de Documentação do NIC]]"
---
# Componentes principais do sistema

O NIC integra quatro componentes essenciais — Chat NIC, base de conhecimento, documentação estruturada e infraestrutura técnica — que, em conjunto, asseguram interação eficiente, recuperação semântica, versionamento padronizado e suporte operacional completo.

## Chat NIC

O Chat NIC funciona como ponto de contato direto com o conhecimento, permitindo consultar informações existentes, gerar novos conteúdos, orientar sobre lacunas e registrar interações relevantes para posterior formalização.

[[Função do Chat NIC]]

### Acesso ao conhecimento existente

O usuário pode buscar conteúdos validados e receber respostas contextualizadas, pois o Chat NIC conecta consultas a informações já presentes na base.

### Geração de novos conteúdos

Além disso, o chat estimula a criação de conhecimento a partir das interações, favorecendo o enriquecimento contínuo da base.

### Orientação sobre lacunas

Quando determinado assunto não está disponível, o Chat NIC informa o usuário sobre a ausência de conteúdo e orienta sobre como registrá-lo adequadamente.

### Registro de interações relevantes

As conversas mais significativas são transformadas em documentação formal, assegurando que insights práticos sejam preservados.

---

## Base de conhecimento

A base de conhecimento consolida informações organizacionais validadas em estrutura vetorial, de modo que o acesso semântico seja rápido e preciso.

### Validação do conteúdo

Apenas informações revisadas e aprovadas são incorporadas à base, garantindo confiabilidade e consistência.

### Organização vetorial

O conhecimento é armazenado como vetores, permitindo buscas por similaridade semântica e não apenas por correspondência textual.

### Acesso semântico

Consequentemente, as consultas retornam resultados alinhados ao significado da pergunta, melhorando a relevância das respostas.

---

## Documentação estruturada

A documentação estruturada assegura versionamento em Markdown, vinculação a tarefas no GitLab e fluxo de validação, integrando qualidade e rastreabilidade.

### Versionamento em Markdown

Os documentos são redigidos e mantidos em Markdown, padronizando formato e facilitando edições.

### Vinculação a tarefas no GitLab

Cada arquivo é associado a uma issue ou merge request, o que facilita controle de alterações e auditoria.

### Fluxo de validação

Antes de integrar a base oficial, o conteúdo passa por revisão, aprovação e publicação, assegurando qualidade e confiabilidade.

---

## Infraestrutura técnica

A infraestrutura técnica sustenta ingestão, vetorização, armazenamento e serviço de chat, oferecendo escalabilidade e manutenção contínua.

### Ingestão de dados

Os conteúdos são capturados automaticamente de fontes internas, como repositórios GitLab e sistemas legados.

### Vetorização

Em seguida, textos são convertidos em representações vetoriais para habilitar buscas semânticas.

### Armazenamento

Os vetores e metadados são salvos em uma base especializada, garantindo performance e segurança.

### Versionamento

Controle de versões e histórico permitem rastrear mudanças em documentos e vetores ao longo do tempo.

### Serviço de chat

A plataforma de chat atua como a camada de interface que conecta usuários à base de conhecimento e orquestra todas as interações em tempo real. Para isso, ela se vale de um conjunto integrado de ferramentas e serviços que garantem desde a ingestão de dados até a entrega de respostas precisas e rápidas:

| Ferramenta/Serviço | Função principal                                  |
| ------------------ | ------------------------------------------------- |
| n8n                | Orquestração de workflows e automação de fluxos   |
| Qdrant             | Armazenamento vetorial e busca semântica          |
| GitLab             | Versionamento de documentos e controle de tarefas |
| vector-ETL         | Extração, transformação e carregamento de vetores |
| Airbyte            | Conexão e sincronização de fontes de dados        |
| Docker             | Contêinerização dos serviços                      |
| Traefik            | Proxy reverso e roteamento de tráfego seguro      |
| Proxies            | Encaminhamento e balanceamento de requisições     |

## Protótipo de interface e artefatos de saída

Os protótipos de interface aliam wireframes refinados aos formatos de saída do NIC, garantindo que cada esboço visualize o fluxo de interação do chat enquanto define padrões claros para os artefatos gerados.

### Wireframe do chat

O wireframe do chat apresenta um layout intuitivo em que cada elemento de interface — área de digitação, histórico de conversas e sugestões contextuais — está posicionado de forma a facilitar a navegação e o foco nas respostas.

### Artefatos suportados

O NIC produz documentos em Markdown para indexação semântica, além de exportar versões formais em DOCX e PDF e incluir imagens para ilustrações e gráficos, atendendo a diferentes necessidades de distribuição.

## Padrões de documentação

Os padrões de documentação do NIC estabelecem um frontmatter em YAML padronizado para metadados essenciais (hierarquia, título, descrição, status, tags, autores, datas e referências), complementado por campos estruturados opcionais; definem critérios textuais de qualidade — uso de conectivos para coesão, hierarquia clara de headers e parágrafos de alto nível que sintetizam subitens — e seguem um fluxo de validação ilustrado em Mermaid (Frontmatter → Conteúdo → Revisão → Aprovação → Publicação), garantindo assim consistência, rastreabilidade e eficácia na indexação e recuperação do conhecimento.

[[Padrões de Documentação do NIC]]
