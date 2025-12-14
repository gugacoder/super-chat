---
title: "Parâmetro de Tempo de Validação da Balança no SelfCheckout"
description: "Documentação do parâmetro que permite configurar o tempo de validação da balança em PDVs SelfCheckout, otimizando a experiência do cliente e a precisão da pesagem de itens."
keywords:
  - selfcheckout
  - balança
  - tempo de validação
  - parâmetro
  - concentrador
  - perfil de pdv
  - configuração de peso
  - varejo
  - automação comercial
  - otimização de checkout
  - precisão da balança
  - configuração de sistema
author: "Processa Engenharia"
date: "2024-05-21"
version: "15.4.0"
category: ["SelfCheckout", "Melhoria", "PDV"]
tags: ["selfcheckout", "balança", "parametro", "configuração", "pdv", "documentacao", "iso9001"]
robots: "index, follow"
lang: "pt-br"
---

# Parâmetro de Tempo de Validação da Balança no SelfCheckout

## 1. Objetivo

Este documento descreve a funcionalidade do parâmetro de tempo de validação da balança no módulo SelfCheckout. O objetivo é permitir que o usuário configure o tempo necessário para que a balança estabilize e valide o peso de um item, proporcionando maior flexibilidade e precisão durante o processo de checkout automatizado.

## 2. Escopo

Esta funcionalidade se aplica ao sistema **Concentrador**, especificamente na configuração de **Perfil de Ponto de Venda (PDV)** que utilizam a funcionalidade **SelfCheckout**. A alteração impacta diretamente o comportamento da balança de conferência no terminal de SelfCheckout.

## 3. Documentos de Referência

- Issue #2163 - [Melhoria] Criar parâmetro de tempo de validação da balança.

## 4. Definições e Termos

| Termo | Definição |
|-------|-----------|
| **SelfCheckout** | Sistema de automação de checkout que permite ao cliente realizar o processo de pesagem, leitura e pagamento de seus produtos de forma autônoma. |
| **Concentrador** | Sistema de gestão central utilizado para configurar e administrar parâmetros e perfis de múltiplos PDVs. |
| **Tempo de Validação da Balança** | Período de espera, em segundos, que o sistema aguarda antes de efetuar a leitura e validação do peso na balança. |

## 5. Descrição da Funcionalidade

Foi implementado um novo parâmetro no sistema Concentrador que permite ajustar o tempo de espera para a validação do peso na balança do SelfCheckout. Esta configuração oferece controle sobre a sensibilidade e o tempo de resposta do equipamento, adaptando-se a diferentes modelos de balança e fluxos de operação.

### 5.1. Acesso ao Parâmetro

Para configurar o parâmetro, o usuário deve seguir o caminho abaixo no sistema Concentrador:

1. Acessar o módulo **Concentrador**.
2. Navegar até **Perfil de Ponto de Venda**.
3. Selecionar o perfil desejado e ir para a aba **Cadastro**.
4. Na seção **PDV**, expandir as opções de **SelfCheckout**.
5. Localizar e clicar na opção **Balança: Configurar o tempo de validação do peso do item em segundos**.

### 5.2. Configuração do Parâmetro

Ao selecionar a opção, será aberta uma janela modal para a configuração do tempo de validação.

| Campo | Descrição | Tipo/Validação |
|-------|-----------|----------------|
| **Grupo** | Informa o grupo ao qual o parâmetro está vinculado. | `SELFCHECKOUT` (Somente leitura) |
| **Descrição** | Descreve a função do parâmetro. | `Balança: Configurar o tempo de validação do peso do item em segundos` (Somente leitura) |
| **Valor** | Permite definir o tempo de validação em segundos. | **Inteiro**. **Valor padrão: 3**. **Aceita valores de 1 a 5**. |

**Regra de Validação:**

- Ao tentar salvar um valor fora do intervalo permitido (menor que 1 ou maior que 5), o sistema exibirá a mensagem: `"O valor informado deve ser entre 1 a 5"`.
- O valor anterior será mantido caso a validação falhe.

### 5.3. Comportamento da Validação

O tempo configurado no parâmetro impacta de forma distinta os dois modos de validação de peso do SelfCheckout.

#### 5.3.1. Validação por Produto (`conferir-por-produto = true`)

Neste modo, onde o sistema valida o peso de cada item individualmente, o tempo configurado é utilizado em **todas as etapas de validação**.

- **Aplicação:** O valor definido (ex: 3 segundos) é o tempo de espera antes da primeira leitura e também antes de cada leitura subsequente dentro do loop de verificação de peso do produto.

#### 5.3.2. Validação por Incremento de Peso

Neste modo, onde o sistema apenas verifica se houve acréscimo de peso na balança, o comportamento é otimizado para agilidade.

- **Aplicação:** O tempo configurado é utilizado **apenas na primeira leitura** para dar tempo ao cliente de colocar o item.
- **Após a primeira leitura**, o sistema passa a validar o peso em um intervalo fixo e mais rápido de **500ms** para proporcionar uma resposta mais imediata ao cliente.

## 6. Regras de Negócio

- **RN-001:** O sistema deve permitir a parametrização do tempo de validação da balança do SelfCheckout através do Perfil de Ponto de Venda no Concentrador.
- **RN-002:** O valor do parâmetro deve ser um número inteiro.
- **RN-003:** O intervalo aceitável para o parâmetro é de 1 a 5 segundos.
- **RN-004:** O valor padrão para o parâmetro é 3 segundos.
- **RN-005:** Em validação por produto, o tempo configurado se aplica a todas as leituras. Em validação por incremento, aplica-se apenas à primeira leitura.

## 7. Resultados Esperados

Com a implementação deste parâmetro, espera-se:

- **Redução de Erros de Leitura:** Minimizar falhas na pesagem devido à instabilidade da balança ou à rapidez do cliente.
- **Otimização da Experiência do Cliente:** Permitir que o varejista ajuste o tempo para equilibrar precisão e fluidez no processo de checkout.
- **Maior Flexibilidade de Configuração:** Adaptar o sistema a diferentes modelos e sensibilidades de balanças disponíveis no mercado.
- **Controle Granular:** Oferecer uma configuração específica que impacta diretamente um ponto crítico da operação do SelfCheckout.