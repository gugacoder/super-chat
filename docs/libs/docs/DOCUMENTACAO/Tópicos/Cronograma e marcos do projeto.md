---
up:
  - "[[Visão Geral do NIC]]"
title: Cronograma e marcos do projeto
description: Datas e entregáveis principais do Projeto NIC, detalhando as fases de implantação e os marcos-chave ao longo do ciclo de vida.
status: publicado
tags:
  - NIC
  - Cronograma
  - Marcos
  - Projeto
author:
  - Aline Vieira de Barros
  - Guga Coder
created: 2025-07-31
related: []
---
# Cronograma e marcos do projeto

O cronograma do Projeto NIC está organizado em cinco fases sequenciais — extração, preparação, padronização, configuração e piloto — e complementado por marcos estratégicos que sinalizam o início, os testes piloto, a validação final e a adoção plena. Dessa forma, cada etapa conduz ao próximo estágio com clareza de entregáveis e prazos definidos.

| **Atividade**              | **Jul** | **Ago** | **Set** | **Out** | **Nov** | **Dez** |
| -------------------------- |:-------:|:-------:|:-------:|:-------:|:-------:|:-------:|
| Preparar Infraestrutura    | x       |         |         |         |         |         |
| Preparar ambiente chat NIC | x       | x       |         |         |         |         |
| Teste equipe NIC           |         | x       | x       |         |         |         |
| Piloto                     |         |         | x       |         |         |         |
| Integrar na empresa        |         |         |         | x       | x       | x       |
| Comunicação                |         | x       | x       | x       |         |         |
| Treinamentos               |         | x       | x       | x       |         |         |

## Fases 1 a 5: Extração, preparação, padronização, configuração e piloto

A implementação se desenvolve em cinco fases, cada uma com objetivos e entregáveis específicos que garantem a evolução controlada e o alinhamento com as necessidades organizacionais.

|Fase|Nome|Descrição resumida|Período estimado|
|---|---|---|---|
|1|Extração|Coleta inicial de informações de diversas fontes|Jul 2025|
|2|Preparação|Estruturação da infraestrutura e pipelines de ingestão|Ago 2025|
|3|Padronização|Organização e formatação dos conteúdos em Markdown|Set 2025|
|4|Configuração|Implantação do ambiente Chat NIC e integração com sistemas|Out 2025|
|5|Piloto|Testes em grupo piloto, ajustes e validação prática|Nov–Dez 2025|

```mermaid
gantt
    title Cronograma do Projeto NIC
    dateFormat  YYYY-MM-DD
    section Fases
    Extração          :phase1, 2025-07-01, 30d
    Preparação        :phase2, after phase1, 31d
    Padronização      :phase3, after phase2, 30d
    Configuração      :phase4, after phase3, 31d
    Piloto            :phase5, after phase4, 61d
```

---

## Marcos: Início, testes piloto, validação final e adoção

Os marcos do projeto representam momentos críticos de progresso e decisão, assegurando que cada fase seja concluída com qualidade e pronto para o próximo ciclo.

|Marco|Descrição|Data prevista|
|---|---|---|
|Início|Lançamento oficial do Projeto NIC|2025-07-01|
|Testes piloto|Conclusão dos testes em grupo piloto|2025-11-30|
|Validação final|Aprovação formal de todos os testes|2025-12-15|
|Adoção plena|Integração completa em toda a empresa|2026-01-15|

```mermaid
sequenceDiagram
    autonumber
    participant Equipe
    participant NIC
    Equipe->>NIC: Inicia implantação em Jul 2025
    NIC->>Equipe: Conclui testes piloto em Nov 2025
    Equipe->>NIC: Realiza validação final em Dez 2025
    NIC->>Equipe: Adoção plena em Jan 2026
```

A combinação de cronograma e marcos oferece visibilidade e controle, permitindo ajustes ágeis conforme necessário e garantindo a entrega de valor em cada etapa do Projeto NIC.