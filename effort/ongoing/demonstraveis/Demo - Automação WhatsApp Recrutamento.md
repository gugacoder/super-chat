# Demo - Automação WhatsApp Recrutamento

> **Status**: Planejamento
> **Prioridade**: P1 - Alto/Baixo
> **Especificação**: [[Automação WhatsApp Recrutamento]]

## Visão Geral

Demonstrável interativo que simula a automação de recrutamento via WhatsApp sem necessidade de integração real com WhatsApp Business API. Permite que stakeholders visualizem todos os 9 fluxos conversacionais do bot em ação.

**Objetivo**: Validar UX das conversas, textos das mensagens e lógica de fluxos antes da implementação real.

**Público-alvo**:
- Raquel (cliente) - validação de tom e conteúdo
- Equipe CODR Studio - teste de fluxos e edge cases
- Futuros investidores/parceiros - demonstração de capacidades

## Interface do Demo

### Layout Principal (3 seções)

```
┌─────────────────────────────────────────────────────────────┐
│  🤖 Demo: Automação WhatsApp Recrutamento                   │
├─────────────────────────────────────────────────────────────┤
│  [Seletor de Fluxo ▼]  [Estado: Aguardando]  [Reiniciar]   │
│                                                              │
│  Fluxo Atual: ① Primeiro Contato via WhatsApp               │
│  Gatilho: Candidato envia qualquer mensagem                 │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────────────┐  ┌──────────────────────────┐   │
│  │   💬 CHAT SIMULADO   │  │  📋 EXPLICAÇÃO DO FLUXO  │   │
│  │                      │  │                          │   │
│  │  [Histórico msgs]    │  │  Passo atual:            │   │
│  │                      │  │  • Bot aguarda nome      │   │
│  │  Maria Silva (12:30) │  │                          │   │
│  │  olá                 │  │  Próximo passo:          │   │
│  │                      │  │  • Perguntar objetivo    │   │
│  │  Bot (12:30)         │  │                          │   │
│  │  Olá! Com quem       │  │  Possíveis respostas:    │   │
│  │  eu falo?            │  │  • Candidato (→ enviar   │   │
│  │                      │  │    link formulário)      │   │
│  │  [Digite mensagem...] │  │  • Cliente (→ registrar │   │
│  │  [Enviar]  [Ações ▼] │  │    recado)               │   │
│  └──────────────────────┘  │  • Outro (→ coletar info)│   │
│                             │                          │   │
│                             │  ℹ️ CONTEXTO:             │   │
│                             │  Currículo: Não cadastrado│  │
│                             │  Última interação: Agora  │  │
│                             └──────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

### Componentes da Interface

#### 1. Barra Superior
- **Seletor de Fluxo**: Dropdown com os 9 fluxos disponíveis
- **Badge de Estado**: Indica status atual (Aguardando, Processando, Concluído, Erro)
- **Botão Reiniciar**: Limpa conversa e reinicia fluxo selecionado

#### 2. Painel Esquerdo - Chat Simulado
- **Histórico de Mensagens**:
  - Timestamp realista
  - Avatar/nome do candidato simulado
  - Mensagens do bot com indicador de "digitando..."
  - Formatação WhatsApp-like (emojis, quebras de linha, links clicáveis)

- **Input de Mensagem**:
  - Campo de texto para simular respostas do candidato
  - Botão "Enviar"
  - Menu "Ações" com respostas rápidas contextuais

- **Ações Rápidas** (menu dropdown):
  - Respostas comuns do contexto atual
  - Ex: "Sim", "Não", "Tenho dúvida", "Cancelar"
  - Acelera testes sem digitar

#### 3. Painel Direito - Explicação do Fluxo
- **Passo Atual**: Destaca onde estamos no fluxo
- **Próximos Passos**: Mostra ramificações possíveis
- **Possíveis Respostas**: Lista o que o bot faria para cada input
- **Contexto**:
  - Estado do candidato no sistema (dados de currículo, agendamentos)
  - Última interação
  - Flags importantes (ex: "cadastro abandonado detectado")

## Fluxos Simuláveis

### Fluxo 1: Primeiro Contato via WhatsApp

**Gatilho**: Candidato manda qualquer mensagem
**Duração estimada**: 1-2 minutos

**Passos**:
1. Bot pergunta: "Olá! Com quem eu falo?"
2. Candidato informa nome
3. Bot pergunta: "Prazer, [nome]! Você quer trabalhar como cuidador, contratar cuidador ou é outro assunto?"
4. **Branch A - Candidato**:
   - Envia link do formulário: https://ciaprimecare.com.br/#/curriculo
   - "Leva 5 minutos. Quando terminar, te confirmo aqui. Qualquer dúvida, é só perguntar!"
5. **Branch B - Cliente**:
   - Coleta informação básica
   - "Alguém vai te retornar em até 24h"
6. **Branch C - Outro assunto**:
   - Registra recado
   - Notifica equipe

**Dados simulados**:
```json
{
  "candidato": {
    "nome": "Maria Silva",
    "telefone": "+55 32 99999-1234",
    "objetivo": "candidato",
    "cadastro_iniciado": "2025-10-13T12:30:00",
    "cadastro_completo": null
  }
}
```

---

### Fluxo 2: Confirmação de Cadastro

**Gatilho**: Novo currículo detectado no PrimeCare (simulado via botão "Simular cadastro completo")
**Duração estimada**: Instantâneo (<5min após cadastro)

**Passos**:
1. Sistema detecta novo currículo com telefone cadastrado
2. Bot envia: "Oi [nome]! Recebi seu cadastro agora. Obrigada! 🎉"
3. Bot continua: "Vou analisar seu perfil e te retorno em até 48h."
4. Bot finaliza: "Qualquer dúvida, responde aqui!"

**Dados simulados**:
```json
{
  "candidato": {
    "id": "12345",
    "nome": "Maria Silva",
    "telefone": "+55 32 99999-1234",
    "data_cadastro": "2025-10-13T12:35:00",
    "status": "cadastrado"
  }
}
```

**Ação no demo**: Botão "✅ Simular cadastro completo" aparece após envio do link no Fluxo 1

---

### Fluxo 3: Validação de Dados

**Gatilho**: IA detecta problema no currículo (simulado via botão "Simular validação com erros")
**Duração estimada**: 2-3 minutos

**Erros Detectáveis**:
- Telefone inválido/incompleto
- Endereço sem número
- CEP de outra cidade
- Habilidades não preenchidas
- Data de nascimento inválida

**Passos (exemplo - telefone inválido)**:
1. Bot analisa currículo e detecta: `"telefone": "32 9999"`
2. Bot envia: "Vi que o telefone ficou estranho. Pode confirmar: é 32 9999?"
3. Candidato corrige: "32 99999-1234"
4. Bot agradece: "Pronto, corrigi! ✅"
5. Sistema atualiza no PrimeCare

**Passos (exemplo - habilidades zeradas)**:
1. Bot detecta: `"habilidades": []`
2. Bot pergunta: "Não vi nenhuma habilidade marcada (alzheimer, banho leito, etc). Quais você tem?"
3. Candidato lista: "tenho experiência com alzheimer e banho no leito"
4. Bot confirma: "Anotei! Alzheimer e Banho no Leito. ✅"
5. Sistema atualiza

**Dados simulados**:
```json
{
  "validacao": {
    "erros_detectados": [
      {
        "campo": "telefone",
        "valor_atual": "32 9999",
        "tipo_erro": "incompleto"
      },
      {
        "campo": "habilidades",
        "valor_atual": [],
        "tipo_erro": "vazio"
      }
    ]
  }
}
```

---

### Fluxo 4: Cadastro Abandonado

**Gatilho**: 1 hora após primeiro contato sem cadastro completo
**Duração estimada**: 1 minuto

**Passos**:
1. Sistema detecta: `contato_iniciado = True` + `cadastro_completo = False` + `tempo_decorrido > 1h`
2. Bot envia: "Oi [nome]! Vi que você não finalizou o cadastro. Tudo bem?"
3. Bot continua: "Teve dificuldade? Posso ajudar!"
4. Bot reenvia link: https://ciaprimecare.com.br/#/curriculo
5. **Branch A - Candidato completa**: Vai para Fluxo 2
6. **Branch B - Candidato desiste**: Bot agradece e encerra

**Ação no demo**: Slider de "tempo decorrido" permite simular 1h+ instantaneamente

---

### Fluxo 5: Entrevista Agendada

**Gatilho**: Campo `convocado = 1` setado no PrimeCare (simulado via botão)
**Duração estimada**: Instantâneo

**Tipos de Entrevista**:
- **Presencial**
- **Remota** (Google Meet)

**Passos (presencial)**:
1. Sistema detecta agendamento: `data_entrevista = "2025-10-15T14:00:00"`
2. Bot envia: "Oi [nome]! Você foi convocado(a)! 🎉"
3. Bot detalha:
   ```
   📅 Segunda, 15/10 às 14h
   📍 Rua Dr. Constantino Paleta, 229 - Centro
   📄 Trazer: RG, CPF e comprovante
   ```

**Passos (remota)**:
1. Mesma base, mas adiciona:
   ```
   📅 Segunda, 15/10 às 14h
   💻 Link: https://meet.google.com/abc-defg-hij

   ⚠️ Importante:
   • Entre 5min antes
   • Teste câmera e microfone
   • Tenha RG e CPF em mãos
   ```

**Dados simulados**:
```json
{
  "entrevista": {
    "data": "2025-10-15T14:00:00",
    "tipo": "presencial",
    "local": "Rua Dr. Constantino Paleta, 229 - Centro, Juiz de Fora/MG",
    "documentos": ["RG", "CPF", "Comprovante de residência"],
    "link_meet": null
  }
}
```

---

### Fluxo 6: Lembrete 24h Antes

**Gatilho**: 24 horas antes da `data_entrevista`
**Duração estimada**: 30 segundos

**Passos**:
1. Sistema detecta: `data_entrevista - now() = 24h`
2. Bot envia: "Oi [nome]! Sua entrevista é AMANHÃ às 14h."
3. Bot relembra endereço: "📍 Rua Dr. Constantino Paleta, 229"
4. Bot pede confirmação: "Você vem? Responde SIM ou NÃO"
5. **Branch A - SIM**: "Ótimo! Te espero amanhã! 😊"
6. **Branch B - NÃO**: "Entendi. Quer remarcar?" → Fluxo de reagendamento
7. **Branch C - Sem resposta**: Envia Fluxo 7 mesmo assim

**Ação no demo**: Slider de "tempo até entrevista" simula 24h instantaneamente

---

### Fluxo 7: Lembrete 2-3h Antes

**Gatilho**: 2-3 horas antes da `data_entrevista`
**Duração estimada**: Instantâneo

**Passos**:
1. Sistema detecta: `data_entrevista - now() = 2-3h`
2. Bot envia: "Oi [nome]! Entrevista daqui 2h (14h)."
3. Bot relembra endereço: "📍 Rua Dr. Constantino Paleta, 229"
4. Bot finaliza: "Nos vemos já!"

**Se remota**:
- Reenvia link: "💻 Link: https://meet.google.com/abc-defg-hij"
- Adiciona: "Entre 5min antes para testar áudio/vídeo"

---

### Fluxo 8: Não Compareceu

**Gatilho**: Campo `nao_compareceu_entrevista_counter` incrementado no PrimeCare
**Duração estimada**: 1 minuto

**Passos**:
1. Sistema detecta no-show: `nao_compareceu_entrevista_counter > 0`
2. Bot envia (tom empático): "Oi [nome], vi que você não veio hoje."
3. Bot pergunta: "Aconteceu algo? Ainda tem interesse?"
4. **Branch A - Sim, quero reagendar**: Bot consulta agenda e sugere horários
5. **Branch B - Não tenho mais interesse**: Bot agradece e arquiva
6. **Branch C - Sem resposta após 48h**: Sistema marca como "desistente"

**Dados simulados**:
```json
{
  "entrevista": {
    "data": "2025-10-15T14:00:00",
    "status": "nao_compareceu",
    "contador_no_show": 1
  }
}
```

---

### Fluxo 9: Aprovado

**Gatilho**: Currículo movido para `/admitidos` no PrimeCare
**Duração estimada**: Instantâneo

**Passos**:
1. Sistema detecta: `status = "admitido"`
2. Bot envia: "Parabéns [nome]! Você foi aprovado(a)! 🎉"
3. Bot lista próximos passos:
   ```
   📄 Documentação necessária:
   • RG e CPF (cópia)
   • Comprovante de residência
   • Carteira de trabalho
   • Atestado de saúde
   • Certificado de curso (se tiver)

   📅 Trazer na integração: Segunda, 22/10 às 9h
   📍 Mesmo endereço: Rua Dr. Constantino Paleta, 229
   ```
4. Bot finaliza: "Qualquer dúvida, estou aqui! Bem-vindo(a) à equipe! 💙"

---

## Recursos Especiais do Demo

### 1. Modo Timeline
- Visualização gráfica da jornada completa do candidato
- Linha do tempo mostrando:
  - ⚪ Primeiro contato
  - ⚪ Cadastro completo
  - ⚪ Validação de dados
  - ⚪ Convocação
  - ⚪ Lembrete 24h
  - ⚪ Lembrete 2-3h
  - ⚪ Entrevista realizada
  - ⚪ Aprovação
- Clique em cada ponto para pular para aquele fluxo

### 2. Simulador de Tempo
- Slider para acelerar o tempo
- Permite simular:
  - "1 hora depois" (cadastro abandonado)
  - "24 horas antes da entrevista" (lembrete)
  - "2 horas antes da entrevista" (lembrete final)
- Útil para testar fluxos temporizados

### 3. Painel Admin (canto superior direito)
- **Ver Estado Interno**: Modal com JSON do candidato simulado
- **Logs de Sistema**: Histórico de eventos e decisões da IA
- **Forçar Evento**: Dropdown para disparar gatilhos manualmente
  - Ex: "Forçar cadastro completo", "Marcar como não-compareceu"

### 4. Estatísticas em Tempo Real
- Contador de mensagens trocadas
- Tempo médio de resposta do bot (simulado)
- Taxa de conversão (simulada):
  - Contato → Cadastro
  - Cadastro → Entrevista
  - Entrevista → Admitido

### 5. Export e Share
- **Botão "Exportar Conversa"**: Gera PDF ou imagem da conversa
- **Botão "Compartilhar Fluxo"**: URL compartilhável com estado persistido
- Útil para apresentações e validações com cliente

---

## Tecnologia Sugerida

### Stack Principal
- **Frontend**: Streamlit (Python)
  - Componentes reativos
  - Deploy simples
  - Já usado em `src/demo/`

- **Simulação de IA**:
  - **Opção 1 (Recomendada)**: Respostas hardcoded por fluxo (mais rápido, sem custo)
  - **Opção 2**: OpenAI GPT-4 com prompt restrito ao fluxo (mais realista, pequeno custo)

- **Estado**: `st.session_state` do Streamlit
  - Persiste dados do candidato
  - Histórico de mensagens
  - Fluxo atual

### Estrutura de Arquivos

```
src/demo/src/pages/
├── RecruitmentBotDemo.jsx  # Página do demo (se mantiver React)
└── recruitment_bot_demo.py  # Ou versão Streamlit pura

src/demo/src/components/
├── ChatPanel.jsx           # Painel de chat simulado
├── FlowExplanation.jsx     # Painel de explicação
├── TimelineView.jsx        # Visualização de timeline
└── AdminPanel.jsx          # Painel admin com estado interno

src/demo/data/
├── flows.json              # Definição dos 9 fluxos
├── messages.json           # Templates de mensagens do bot
└── candidate_samples.json  # Candidatos de exemplo
```

### Estrutura de Dados

**flows.json** (exemplo):
```json
{
  "flow_1_primeiro_contato": {
    "id": 1,
    "nome": "Primeiro Contato via WhatsApp",
    "gatilho": "Candidato envia qualquer mensagem",
    "duracao_estimada": "1-2 minutos",
    "passos": [
      {
        "id": "step_1",
        "tipo": "bot_message",
        "texto": "Olá! Com quem eu falo?",
        "aguarda_resposta": true,
        "next": "step_2"
      },
      {
        "id": "step_2",
        "tipo": "bot_message",
        "texto": "Prazer, {nome}! Você quer trabalhar como cuidador, contratar cuidador ou é outro assunto?",
        "aguarda_resposta": true,
        "branches": {
          "candidato": "step_3a",
          "cliente": "step_3b",
          "outro": "step_3c"
        }
      },
      {
        "id": "step_3a",
        "tipo": "bot_message",
        "texto": "Ótimo! Vou te enviar o link do formulário:\n\nhttps://ciaprimecare.com.br/#/curriculo\n\nLeva 5 minutos. Quando terminar, te confirmo aqui. Qualquer dúvida, é só perguntar!",
        "acoes": ["registrar_contato_iniciado"],
        "next": null
      }
    ],
    "dados_necessarios": ["nome", "telefone"],
    "contexto_explicacao": {
      "objetivo": "Identificar o tipo de usuário e direcionar candidatos para cadastro",
      "metricas": "Taxa de conversão: 65% dos contatos viram cadastros"
    }
  }
}
```

**candidate_samples.json**:
```json
[
  {
    "id": "sample_1",
    "nome": "Maria Silva",
    "telefone": "+55 32 99999-1234",
    "cenario": "Candidata nova, primeira vez que fala com a Cia",
    "inicio_fluxo": 1
  },
  {
    "id": "sample_2",
    "nome": "João Santos",
    "telefone": "+55 32 98888-5678",
    "cenario": "Candidato que já cadastrou mas abandonou",
    "inicio_fluxo": 4,
    "dados_previos": {
      "cadastro_iniciado": "2025-10-12T15:00:00",
      "cadastro_completo": null
    }
  }
]
```

---

## Implementação - Roadmap

### Fase 1: MVP (2-3 dias)
**Entregável**: Demo funcional com Fluxos 1, 2 e 5

- [ ] Setup base do Streamlit
- [ ] Layout de 2 colunas (chat + explicação)
- [ ] Implementar Fluxo 1 (Primeiro Contato) hardcoded
- [ ] Implementar Fluxo 2 (Confirmação de Cadastro)
- [ ] Implementar Fluxo 5 (Entrevista Agendada - presencial)
- [ ] Seletor de fluxos no topo
- [ ] Estado básico do candidato (`st.session_state`)

**Critério de sucesso**:
- Cliente consegue simular conversa inicial até agendamento
- Painel de explicação mostra contexto de cada passo

---

### Fase 2: Fluxos Completos (2-3 dias)
**Entregável**: Todos os 9 fluxos implementados

- [ ] Implementar Fluxo 3 (Validação de Dados)
  - Detectar 5 tipos de erro comuns
  - Simular correção via chat
- [ ] Implementar Fluxo 4 (Cadastro Abandonado)
  - Adicionar simulador de tempo
- [ ] Implementar Fluxo 6 (Lembrete 24h)
- [ ] Implementar Fluxo 7 (Lembrete 2-3h)
- [ ] Implementar Fluxo 8 (Não Compareceu)
- [ ] Implementar Fluxo 9 (Aprovado)
- [ ] Adicionar entrevista remota (Google Meet) no Fluxo 5

**Critério de sucesso**:
- Todos os fluxos navegáveis
- Branches funcionando corretamente

---

### Fase 3: UX e Recursos Avançados (2 dias)
**Entregável**: Demo pronto para apresentação

- [ ] Modo Timeline (visualização gráfica da jornada)
- [ ] Simulador de Tempo (slider para acelerar eventos)
- [ ] Painel Admin (ver estado interno JSON)
- [ ] Ações Rápidas (respostas pré-definidas)
- [ ] Estatísticas em tempo real
- [ ] Melhorias visuais:
  - Animação de "digitando..."
  - Formatação WhatsApp-like
  - Avatares e timestamps realistas
  - Tema verde do WhatsApp

**Critério de sucesso**:
- Demo visualmente polido
- Navegação intuitiva
- Pronto para apresentar ao cliente

---

### Fase 4: Opcional - Deploy e Share (1 dia)

- [ ] Deploy em Streamlit Cloud ou Heroku
- [ ] URL compartilhável pública
- [ ] Export de conversas (PDF)
- [ ] Persistência de estado (link compartilhável com query params)

---

## Casos de Uso do Demo

### 1. Validação com Cliente (Raquel)
**Objetivo**: Aprovar tom, textos e fluxos antes de implementar

**Como usar**:
1. Agendar sessão de 30min
2. Percorrer cada fluxo mostrando:
   - Mensagens do bot
   - Ramificações
   - Tratamento de erros
3. Cliente sugere ajustes em tempo real
4. Anotar mudanças para implementar

**Saída**: Lista de ajustes aprovados (tom, emojis, sequência de passos)

---

### 2. Teste de Edge Cases (Equipe CODR)
**Objetivo**: Identificar problemas antes de codar

**Como usar**:
1. Simular cenários complexos:
   - Candidato desiste no meio
   - Candidato manda mensagem fora do contexto
   - Erro no cadastro PrimeCare
2. Verificar se fluxo se recupera
3. Documentar bugs/melhorias

**Saída**: Backlog de correções para implementação real

---

### 3. Apresentação para Stakeholders
**Objetivo**: Demonstrar valor da automação

**Como usar**:
1. Modo Timeline para mostrar jornada completa
2. Estatísticas simuladas:
   - "Reduz 8h/semana de trabalho manual"
   - "Aumenta conversão de 23% para 35%"
3. Comparar "antes" (sem bot) vs "depois" (com bot)

**Saída**: Aprovação para prosseguir com implementação

---

## Métricas de Sucesso do Demo

### Validação de UX
- ✅ Cliente aprova 100% dos textos das mensagens
- ✅ Tempo médio de navegação: <10min para percorrer todos os fluxos
- ✅ Zero confusões sobre próximo passo em cada branch

### Qualidade Técnica
- ✅ Todos os 9 fluxos funcionando sem bugs
- ✅ Estado persistente durante toda a sessão
- ✅ Interface responsiva (desktop + mobile)

### Impacto no Projeto
- ✅ Reduz 50%+ de retrabalho na implementação real
- ✅ Cliente confiante para aprovar desenvolvimento
- ✅ Documentação viva para equipe de implementação

---

## Próximos Passos

1. **Aprovar este plano** com cliente/equipe
2. **Criar issues/tarefas** para cada fase
3. **Implementar Fase 1 (MVP)** primeiro
4. **Validar com cliente** após cada fase
5. **Iterar** baseado em feedback

---

## Referências

- [[Automação WhatsApp Recrutamento]] - Especificação completa
- [[Oportunidades]] - Contexto de negócio
- `src/demo/` - Estrutura existente do projeto demo
- [[CiaCuidadores.theme.md]] - Guia de estilo e branding

---

**Criado**: 2025-10-13
**Autor**: CODR Studio
**Status**: 🟡 Aguardando aprovação do cliente
