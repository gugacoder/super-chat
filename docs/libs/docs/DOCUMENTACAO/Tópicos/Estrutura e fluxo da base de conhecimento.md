---
up:
  - "[[Visão Geral do NIC]]"
title: Estrutura e fluxo da base de conhecimento
description: Mapeamento das etapas pelas quais o conhecimento percorre no NIC, desde a interação inicial até a publicação final, garantindo organização, validação e acessibilidade.
status: publicado
tags:
  - NIC
  - Conhecimento
  - Base
  - Fluxo
  - GitLab
  - Processa
author:
  - Aline Vieira de Barros
  - Guga Coder
created: 2025-07-31
related: []
---
# Estrutura e fluxo da base de conhecimento

A base de conhecimento do NIC é concebida como um ciclo integrado: inicia no ponto de interação, passa pela geração e formalização de conteúdo, e conclui-se com um rigoroso fluxo de validação e publicação. Assim, garante-se que cada informação seja capturada, enriquecida, versionada e verificada antes de se tornar parte da base real.

## Ponto de entrada pelo chat

O ponto de entrada é a interface conversacional do NIC, onde dúvidas, solicitações e interações externas geram a demanda por conhecimento. Esse momento inicial identifica tanto os recursos já disponíveis quanto as lacunas a serem preenchidas.

---

## Geração ou complementação da informação

A partir da interação, o NIC sugere conteúdos já existentes ou gera novos trechos informativos. Caso detecte ausência de dados, orienta o usuário a complementar o conteúdo manualmente, mantendo a base sempre atualizada.

---

## Registro via tarefa no GitLab

As informações validadas informalmente são registradas como tarefas no GitLab para garantir versionamento e histórico. Cada tarefa inclui metadados de autoria, data e contexto, promovendo rastreabilidade total.

---

## Fluxo de validação

O fluxo de validação consolida a qualidade do conhecimento por meio de três níveis sequenciais: revisão, aprovação e publicação.

|Etapa|Objetivo|Responsável|
|---|---|---|
|Revisão do conteúdo|Verificar coerência, completude e padronização textual|Curadoria de Conteúdo|
|Aprovação formal|Validar alinhamento técnico e estratégico|Gestor de Área|
|Publicação final|Incorporar na base real e replicar em canais internos|Equipe de Infraestrutura|

```mermaid
flowchart TD
  D1[Revisão do conteúdo] --> D2[Aprovação formal]
  D2 --> D3[Publicação final]
  D3 --> D4[Replicação em portais internos]
```

### Revisão do conteúdo

Neste estágio, especialistas validam a clareza, completude e aderência às diretrizes de estilo, assegurando que o documento esteja tecnicamente correto e compreensível.

### Aprovação formal

Aprovação técnica e estratégica é concedida pelo gestor responsável, que confirma o valor e a relevância do conteúdo antes da publicação.

### Publicação final

Após aprovação, o documento é publicado na base real do NIC e replicado em portais e intranet.

#### Publicação na base real e canais institucionais

Em seguida, o conteúdo validado torna-se acessível diretamente ao Chat NIC e em outros canais corporativos, garantindo ampla disseminação e utilização.