---
up: [Projeto de IA para Cia Cuidadores]
related:
  - Plano de Implementação
  - Recrutamento Automatizado
  - Memória de Entrevista
  - Dashboard Analítico
  - Chat Analítico com IA
  - Humanização de Relatórios
  - Assistente de Expectativas Inteligente
  - Plataforma de Gestão para o CiaPrime
tags: [dores, problemas, análise, requisitos, negócio]
name: "Dores e Soluções"
description: "Documentação detalhada das principais dores e problemas enfrentados pela Cia Cuidadores, com soluções propostas para cada uma"
created_at: "2025-10-13"
modified_at: "2025-10-13"
---

# Dores e Soluções

> **Sequência de implementação:** Consulte o [[Plano de Implementação]] para ver a ordem lógica por fases.

## Índice de Soluções

* Processo de recrutamento e seleção 100% manual
  * [[Recrutamento Automatizado]]
  * [[Memória de Entrevista]]

* Falta de estatísticas e gestão do processo seletivo
  * [[Dashboard Analítico]]
  * [[Chat Analítico com IA]]

* Relatórios diários repetitivos com erros de português
  * [[Humanização de Relatórios]]

* Controle de ponto e produtividade
  * [[Assistente de Expectativas Inteligente]]

* Subutilização da base de dados do PrimeCare
  * [[Matching Inteligente Candidato-Assistido]]
  * [[Plataforma de Gestão para o CiaPrime]]

---

## Processo de recrutamento e seleção 100% manual

O processo de recrutamento da Cia Cuidadores enfrenta uma pressão crítica: a empresa precisa ter um cuidador operando no cliente em até 48 horas, mas todo o fluxo é gerenciado manualmente pela Raquel e sua equipe. Diariamente, cerca de 35 candidatos se inscrevem (captados via tráfego em Instagram e Facebook), mas grande parte falta às entrevistas por falta de interação proativa no WhatsApp. As entrevistas que deveriam durar 10 minutos se estendem para 20 minutos, e o envio manual de mensagens no WhatsApp consome tempo valioso que poderia ser usado para atividades estratégicas. A triagem, o agendamento de entrevistas, as confirmações e os lembretes são todos manuais, resultando em alta taxa de no-shows e reentrevistas frequentes de candidatos que foram aprovados mas não foram acionados imediatamente. Com 35 candidatos por dia para processar manualmente, a equipe está sobrecarregada e sem tempo para follow-ups adequados, comprometendo a meta crítica de 48 horas e a qualidade do matching entre cuidador e cliente.

* Prazo crítico de 48h para alocar cuidador
* Processo 100% manual (triagem, agendamento, lembretes)
* 35 candidatos/dia vindos de redes sociais
* Falta de interação proativa no WhatsApp → alto no-show
* Entrevistas de 10min viram 20min
* Envio manual de mensagens consome tempo estratégico
* Reentrevistas por falta de acionamento rápido
* Equipe sobrecarregada e sem tempo para follow-ups
* Dificuldade em cumprir a meta e garantir bom matching

**Solução:**
* [[Recrutamento Automatizado]]
* [[Memória de Entrevista]]

---

## Falta de estatísticas e gestão do processo seletivo

A Cia Cuidadores não possui estatísticas ou relatórios sobre seu processo de recrutamento e seleção, impossibilitando qualquer tipo de otimização baseada em dados. Raquel mencionou explicitamente que "não tem estatísticas" e "não tem gestão do processo de seleção", o que significa que decisões críticas sobre contratação, alocação de recursos e estratégias de captação são tomadas com base em intuição, não em evidências. A empresa não tem visibilidade sobre métricas essenciais como taxa de conversão de candidato em entrevista, tempo médio de contratação, custo por contratação, taxa de no-shows, qualidade dos candidatos por canal de captação, ou sucesso dos matches entre cuidador e cliente. Mensalmente, Raquel gostaria de enviar relatórios para o financeiro com insights sobre segurança e performance, mas não consegue extrair essas informações do PrimeCare de forma estruturada. Essa ausência de gestão por dados impede que a empresa identifique gargalos, preveja demandas ou tome decisões estratégicas com confiança, mantendo a operação em modo reativo.

* Ausência total de estatísticas e relatórios do processo seletivo
* Decisões baseadas em intuição, não em dados
* Falta de visibilidade sobre métricas-chave (conversão, tempo, custo, no-show, qualidade por canal, sucesso de match)
* Impossibilidade de gerar relatórios mensais para o financeiro
* Sistema (PrimeCare) não fornece dados estruturados
* Dificuldade em identificar gargalos e otimizar o processo
* Operação permanece reativa e sem gestão estratégica

**Solução:**
* [[Dashboard Analítico]]
* [[Chat Analítico com IA]]

---

## Relatórios diários repetitivos com erros de português

Os 150 cuidadores da Cia Cuidadores registram todas as atividades dos idosos no PrimeCare e diariamente o sistema envia relatórios automáticos para os clientes (familiares dos assistidos). No entanto, esses relatórios sofrem de dois problemas críticos que impactam a percepção de qualidade do serviço: são extremamente repetitivos e contêm erros frequentes de português. Como os cuidadores frequentemente têm dificuldades com redação e gramática, os relatórios chegam às famílias com problemas de concordância, ortografia e coesão textual. Além disso, como as rotinas dos idosos são similares dia após dia, os textos tendem a ser monótonos e mecânicos, sem a humanização e personalização que as famílias esperam de um serviço premium de cuidados. Com um alto volume de relatórios enviados diariamente, essa dor representa não apenas um problema operacional massivo, mas também um risco reputacional significativo, já que esses relatórios são o principal ponto de contato entre a empresa e as famílias clientes, sendo enviados sistematicamente sem revisão humana.

* 150 cuidadores registram atividades no PrimeCare
* Sistema envia relatórios automáticos diariamente
* Textos repetitivos e mecânicos, sem personalização
* Erros frequentes de português (concordância, ortografia, coesão)
* Cuidadores com dificuldade de redação
* Relatórios impactam negativamente a percepção de qualidade
* Risco reputacional elevado por falta de revisão humana

**Solução:**
* [[Humanização de Relatórios]]

---

## Controle de ponto e produtividade

A Cia Cuidadores implementou um sistema de ponto digital para seus 150 funcionários, com uma política clara: quem não preenche o ponto não recebe o prêmio mensal. Apesar dessa regra, uma parte significativa dos funcionários acaba perdendo seus prêmios por falta de registro. O problema não está na falta de vontade dos cuidadores, mas sim na ausência de lembretes e acompanhamento sistemático. Raquel e sua equipe precisam gerir manualmente o preenchimento do ponto, enviando notificações individualmente para funcionários que esquecem de registrar, consumindo tempo precioso da gestão. Há um dilema expresso na conversa: "como gerir o preenchimento do ponto" e "enviar mensagens que motivem o guardião a preencher o ponto". A empresa quer ser justa na distribuição de prêmios, mas não tem capacidade operacional para fazer follow-up preventivo com todos os funcionários. Isso resulta em frustração tanto para os gestores (que não conseguem maximizar a adesão) quanto para os funcionários (que perdem benefícios por esquecimento, não por má fé).

* Sistema de ponto digital com prêmio mensal atrelado ao preenchimento
* Apenas 70% de adesão → cerca de 45 cuidadores sem prêmio por mês
* Falta de lembretes e acompanhamento automatizado
* Gestão manual do ponto pela equipe (mensagens individuais e motivacionais)
* Consumo excessivo de tempo da gestão
* Desejo de justiça na premiação, mas sem capacidade de follow-up em escala
* Frustração de gestores e cuidadores por perdas causadas por esquecimento, não por má fé

**Solução:**
* [[Assistente de Expectativas Inteligente]]

---

## Subutilização da base de dados do PrimeCare

O PrimeCare é descrito por Raquel como "um grande banco de dados de candidatos" que permite "acionagem rápida quando um cliente chega", com funcionalidade de escolher candidatos segundo o perfil desejado em função das necessidades do cliente/idoso. No entanto, essa base de dados robusta contendo anos de histórico operacional da empresa está sendo drasticamente subutilizada. A seleção de candidatos ainda é feita manualmente por Raquel com base em intuição e memória, sem nenhum sistema inteligente de matching ou recomendação. Não há exploração analítica dos dados para identificar padrões de sucesso em matches anteriores, prever necessidades futuras, ou otimizar a alocação de recursos. Raquel expressou o desejo de "ter uma IA em cima da base de dados do PrimeCare", reconhecendo que há um tesouro de informações sendo desperdiçado. A empresa não consegue extrair insights estratégicos, fazer análises preditivas, ou automatizar processos de decisão que poderiam ser apoiados por essa base histórica. Essencialmente, a Cia Cuidadores está sentada sobre uma mina de ouro de dados que poderia transformar sua operação, mas não tem as ferramentas para explorá-la.

* Grande banco de dados com anos de histórico operacional
* Seleção de candidatos feita manualmente por intuição e memória
* Ausência de sistema inteligente de matching ou recomendação
* Dados históricos sem uso analítico ou preditivo
* Falta de exploração para identificar padrões de sucesso ou prever demandas
* Nenhuma automação na alocação ou decisão de recursos
* Desejo expresso de aplicar IA sobre o banco de dados
* Grande potencial de insights e eficiência desperdiçado

**Solução:**
* [[Matching Inteligente Candidato-Assistido]]
* [[Plataforma de Gestão para o CiaPrime]]

