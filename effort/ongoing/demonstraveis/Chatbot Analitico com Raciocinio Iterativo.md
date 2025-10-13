# Chatbot Analítico com Raciocínio Iterativo

**Status**: ✅ Implementado (usando HTTP Request Tool - forma oficial do n8n)
**Data**: 2025-10-13
**Workflow**: `src/workflows/ciacuidadores.com.br.json`
**Webhook**: `https://{n8n-instance}/webhook/523c3be5-a875-4b6b-bdbc-549d12b334d5`

> **Nota técnica**: Este workflow usa `@n8n/n8n-nodes-langchain.toolHttpRequest` (HTTP Request Tool), que é o método oficial e recomendado pelo n8n para criar tools HTTP em AI Agents. ✅

---

## Visão Geral

Sistema de chatbot inteligente que utiliza **raciocínio iterativo (ReAct Pattern)** para responder perguntas complexas sobre dados da Cia Cuidadores. Diferente de sistemas lineares, este chatbot pode:

- 🧠 **Planejar** múltiplas consultas antes de executar
- 🔄 **Iterar** fazendo perguntas subsequentes baseadas em resultados intermediários
- 📊 **Analisar** dados cruzados de diferentes fontes
- 💡 **Concluir** com insights acionáveis e recomendações práticas

---

## Arquitetura

```
┌─────────────────────────────────────────────────────────────┐
│                      Chat Trigger (Webhook)                 │
│                  Streaming habilitado para UX               │
└────────────────────────────┬────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────┐
│                  AI Agent Reasoning                         │
│                                                             │
│  • Model: Claude Sonnet 4 (temperature 0.3)                │
│  • Max Iterations: 7                                        │
│  • Pattern: ReAct (Reason + Act)                           │
│  • Memory: Redis (10 mensagens de contexto)                │
└────────────────────────────┬────────────────────────────────┘
                             │
                ┌────────────┴────────────┐
                │   10 Tools Disponíveis   │
                └────────────┬────────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
        ▼                    ▼                    ▼
    Funcionários         Pontos/Escalas      Financeiro
    (ativos/todos)    (rastreamento)      (contas a pagar/receber)
        │                    │                    │
        ▼                    ▼                    ▼
    Assistidos           Propostas           Contratos
    (clientes)         (pipeline comercial)
```

---

## Tools Implementadas

Cada tool é um nó `toolCode` que executa código JavaScript com `fetch()` para chamar a API PrimeCare.

### 1. **buscar_funcionarios_ativos**
- **Endpoint**: `GET /funcionario/acessar/ativos`
- **Retorna**: 167 funcionários ativos
- **Campos**: nome, email, CPF, função (eh_guardiao), salário, escala, dependentes
- **Uso**: Análises de RH, aniversariantes, guardiões ativos

### 2. **buscar_funcionarios_todos**
- **Endpoint**: `GET /funcionario/acessar/todos`
- **Retorna**: 720 funcionários (ativos + inativos)
- **Campos**: nome, email, CPF, função, status ativo
- **Uso**: Histórico completo, análise de turnover

### 3. **buscar_pontos_funcionario**
- **Endpoint**: `GET /ponto/show?funcionario_id={id}&startDate={date}&endDate={date}`
- **Parâmetros obrigatórios**: `funcionario_id`, `startDate` (YYYY-MM-DD), `endDate` (YYYY-MM-DD)
- **Retorna**: Array de registros de ponto (entrada/saída, tipo_intervalo, geolocalização)
- **Uso**: Análise de frequência, atrasos, esquecimentos de ponto

### 4. **buscar_escala_funcionario**
- **Endpoint**: `GET /escala/show-guardiao/{funcionario_id}`
- **Parâmetros obrigatórios**: `funcionario_id`
- **Retorna**: Escala do dia, horário do plantão, assistido designado, recorrência iCal
- **Uso**: Validar plantões, analisar carga de trabalho, cruzar com pontos

### 5. **buscar_assistidos_ativos**
- **Endpoint**: `GET /assistido/listar/ativos`
- **Retorna**: 81 assistidos ativos
- **Campos**: nome, CPF, diagnósticos médicos detalhados, rotina de cuidados, localização
- **Uso**: Análise de perfil de clientes, demandas de cuidado

### 6. **buscar_propostas**
- **Endpoint**: `GET /proposta/acessar/todos`
- **Retorna**: 1.276 propostas comerciais
- **Campos**: nome, whatsapp, status aprovado, valor, serviço, origem
- **Uso**: Pipeline comercial, taxa de conversão, fontes de lead

### 7. **buscar_contratos**
- **Endpoint**: `GET /contrato`
- **Retorna**: 202 contratos ativos
- **Campos**: contratante, assistido, valor mensal, tipo de serviço, datas
- **Uso**: Análise de receita, serviços mais contratados

### 8. **buscar_contas_pagar**
- **Endpoint**: `GET /financeiro/contas-pagar`
- **Retorna**: 570 contas a pagar
- **Campos**: vencimento, pagamento, valor, status, multas, juros, categoria
- **Uso**: Fluxo de caixa, despesas por categoria, contas em atraso

### 9. **buscar_contas_receber**
- **Endpoint**: `GET /financeiro/contas-receber`
- **Retorna**: 140 contas a receber
- **Campos**: vencimento, recebimento, valor, status, cliente
- **Uso**: Inadimplência, previsão de receita

---

## System Prompt (ReAct Pattern)

O agente segue este processo iterativo:

### 1. PLANEJAR
- Decompor pergunta em sub-tarefas
- Identificar dados necessários
- Determinar ordem das consultas
- Definir métricas/análises

### 2. EXECUTAR
- Chamar ferramentas necessárias
- Começar com dados base
- Fazer consultas específicas
- Capturar dados relacionados

### 3. ANALISAR
- Calcular métricas (contagens, médias, rankings)
- Identificar padrões e outliers
- Cruzar informações de diferentes fontes

### 4. DECIDIR
- Determinar se precisa de mais dados
- Se sim: voltar ao passo 2 (máximo 7 iterações)
- Se não: prosseguir para conclusão

### 5. CONCLUIR
- Responder pergunta original
- Fornecer contexto e recomendações
- Usar dados concretos para embasar

---

## Exemplos de Uso

### Exemplo 1: Análise Simples (1 iteração)

**Pergunta**: "Quantos funcionários ativos temos?"

**Raciocínio da IA**:
1. Chama: `buscar_funcionarios_ativos()`
2. Conta registros retornados
3. Responde: "Temos 167 funcionários ativos no sistema."

### Exemplo 2: Análise Complexa (5-7 iterações)

**Pergunta**: "Top 10 funcionários que esquecem pontos e o que fazer a respeito?"

**Raciocínio da IA**:

**Iteração 1**: Buscar funcionários ativos
```javascript
buscar_funcionarios_ativos()
// Retorna: 167 funcionários
```

**Iteração 2-4**: Para cada funcionário, buscar pontos dos últimos 30 dias
```javascript
buscar_pontos_funcionario({
  funcionario_id: "af43...",
  startDate: "2025-09-13",
  endDate: "2025-10-13"
})
// Repete para funcionários suspeitos
```

**Iteração 5**: Buscar escalas dos top suspeitos
```javascript
buscar_escala_funcionario({ funcionario_id: "af43..." })
// Valida se tinha plantão no período
```

**Iteração 6**: Cruza dados e calcula taxa de esquecimento
```javascript
// Processamento interno:
// total_escalas vs. total_registros_ponto
// taxa_esquecimento = 1 - (pontos / escalas)
```

**Iteração 7**: Responde com ranking e recomendações

**Resposta esperada**:
```
📊 **Top 10 Funcionários com Maior Taxa de Esquecimento de Ponto**

| # | Nome | Função | Esquecimentos | Taxa | Padrão Identificado |
|---|------|--------|---------------|------|---------------------|
| 1 | João Silva | Guardião | 12/30 dias | 40% | Plantões noturnos |
| 2 | Maria Santos | Guardião | 10/30 dias | 33% | Finais de semana |
| ... | ... | ... | ... | ... | ... |

💡 **Insights**:
- 70% dos esquecimentos ocorrem em plantões noturnos (22h-6h)
- 40% concentram-se em finais de semana
- Funcionários com >3 dependentes têm 2x mais esquecimentos

⚠️ **Recomendações**:
1. **Lembretes Automáticos**: Enviar WhatsApp 15min antes/depois do horário
2. **Gamificação**: Sistema de pontos para quem não esquece (recompensas mensais)
3. **Treinamento**: Sessão específica sobre importância do registro de ponto
4. **Assistência**: Oferecer suporte extra para funcionários com muitos dependentes
5. **App Mobile**: Notificação push geolocalizada ao entrar/sair do local
```

---

## Características Técnicas

### Autenticação
Todas as tools usam HTTP Request Tool com autenticação por header:
- **Type**: `@n8n/n8n-nodes-langchain.toolHttpRequest`
- **Authentication**: Direct headers (no genericCredentialType)
- **Headers obrigatórios** (implementação Laravel da PrimeCare):
  - `Authorization: Bearer {JWT_TOKEN}`
  - `token: {JWT_TOKEN}` (sem "Bearer")

⚠️ **Importante**: A API PrimeCare requer AMBOS os headers. Apenas `Authorization` não é suficiente e resultará em erro 401/403.

Cada tool é um nó nativo do n8n configurado para fazer requisições GET à API PrimeCare.

### Tratamento de Erros
- Tools com parâmetros obrigatórios validam entrada antes de fazer requisição
- Erros de API são repassados ao agent que tenta alternativas
- Limite de 7 iterações evita loops infinitos

### Performance
- **Streaming**: Respostas em tempo real para melhor UX
- **Temperatura baixa (0.3)**: Respostas mais determinísticas e precisas
- **Redis Memory**: Contexto de 10 mensagens para conversas contínuas
- **Rate Limiting**: PrimeCare API limita em 60 req/min

### Custos Estimados
- **Pergunta simples** (1-2 tools): ~$0.01 USD
- **Pergunta complexa** (5-7 tools): ~$0.03-0.05 USD
- Claude Sonnet 4 é mais caro mas tem melhor raciocínio que GPT-4 mini

---

## Testes Sugeridos

### Teste 1: Pergunta Simples
```
Usuário: "Quantos assistidos ativos temos?"
Esperado: 1 chamada (buscar_assistidos_ativos), resposta direta
```

### Teste 2: Agregação de Dados
```
Usuário: "Qual o valor médio dos contratos ativos?"
Esperado: 1 chamada (buscar_contratos), cálculo de média
```

### Teste 3: Cruzamento de Dados
```
Usuário: "Quais funcionários cuidam de assistidos diabéticos?"
Esperado:
- buscar_assistidos_ativos() → filtrar diabéticos
- buscar_funcionarios_ativos() → pegar IDs
- buscar_escala_funcionario(id) → cruzar com assistidos diabéticos
```

### Teste 4: Análise Temporal
```
Usuário: "Quantas contas vencidas temos este mês?"
Esperado:
- buscar_contas_pagar() ou buscar_contas_receber()
- Filtrar por data_vencimento < hoje && status == "Vencida"
```

### Teste 5: Ranking Complexo
```
Usuário: "Top 5 guardiões mais pontuais dos últimos 30 dias"
Esperado:
- buscar_funcionarios_ativos() → filtrar eh_guardiao == 1
- buscar_pontos_funcionario(id, período) → para cada guardião
- buscar_escala_funcionario(id) → validar horários esperados
- Calcular pontualidade e rankear
```

---

## Limitações Conhecidas

1. **Paginação**: API PrimeCare não tem paginação em todos endpoints
   - Funcionários: 15/página (precisa iterar)
   - Outros: retornam array completo (podem ser grandes)

2. **Rate Limiting**: 60 requisições/minuto
   - Perguntas muito complexas podem esbarrar no limite
   - Solução: implementar cache em Redis para dados pouco mutáveis

3. **Dados em Tempo Real**: Algumas análises dependem de dados atualizados
   - Pontos: atualizados em tempo real
   - Escalas: podem mudar durante o dia
   - Solução: usar cache com TTL de 5-15 minutos

4. **Contexto Limitado**: Claude Sonnet 4 tem limite de tokens
   - Arrays muito grandes podem exceder contexto
   - Solução: implementar sumarização/agregação prévia

5. **Custo por Pergunta**: Pode variar de $0.01 a $0.05
   - Uso intenso pode gerar custos significativos
   - Solução: implementar rate limiting por usuário

---

## Próximos Passos

### Curto Prazo (1-2 semanas)
- [ ] Implementar cache Redis para dados pouco mutáveis
- [ ] Adicionar logging de raciocínio para debug
- [ ] Criar dashboard de métricas de uso
- [ ] Testes com usuários reais (Rachel e equipe administrativa)

### Médio Prazo (1 mês)
- [ ] Implementar ferramentas de **escrita** (não apenas leitura)
  - Criar propostas
  - Agendar entrevistas
  - Enviar lembretes via WhatsApp
- [ ] Integrar com Qdrant para busca semântica em rotinas de cuidado
- [ ] Adicionar análise preditiva (ML) para detecção de padrões

### Longo Prazo (3 meses)
- [ ] Interface web dedicada (não apenas webhook)
- [ ] Suporte a voz (transcrição de áudio via Whisper)
- [ ] Integração com WhatsApp Business API (chatbot oficial)
- [ ] Sistema de alertas proativos (ex: "Detectei 3 contas vencidas hoje")

---

## Referências

- **Workflow**: `src/workflows/ciacuidadores.com.br.json`
- **API Docs**: `effort/on/primecare-api/`
- **ReAct Paper**: https://arxiv.org/abs/2210.03629
- **n8n LangChain Docs**: https://docs.n8n.io/integrations/langchain/

---

**Última atualização**: 2025-10-13
**Autor**: CODR Studio + Claude Code
