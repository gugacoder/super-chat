# Assistente de Ponto Inteligente

## O que é

Assistente virtual que monitora automaticamente as escalas de trabalho, interage com os guardiões via WhatsApp para facilitar o registro de ponto, envia lembretes preventivos e corretivos, e gamifica o processo de assiduidade para aumentar adesão e reduzir trabalho manual de gestão.

## Como funciona

### 1. Monitoramento Automático das Escalas

Sistema integrado com PrimeCare monitora escalas em tempo real:

**Sincronização contínua:**
- Busca escalas de todos os 167 guardiões ativos via `/api/escala/show-guardiao/{id}`
- Processa regras de recorrência (iCal RFC 5545): diário, 12x36, semanal
- Identifica exceções (folgas, trocas de plantão)
- Antecipa próximos plantões com 24h de antecedência

**Informações extraídas:**
- Guardião: nome, telefone, matrícula
- Assistido: nome, apelido, endereço completo, coordenadas GPS
- Horários: início e término do plantão
- Tipo de turno: diurno, noturno, 24h, diarista
- Intervalos esperados: refeições (café manhã, almoço, café tarde, janta)

**Exemplo de dados processados:**
```json
{
  "guardiao": "João Silva",
  "telefone": "(32) 99999-9999",
  "assistido": "Dona Maria",
  "apelido": "Vó Maria",
  "inicio": "2025-10-12 07:00:00",
  "fim": "2025-10-12 19:00:00",
  "endereco": "Rua Exemplo, 48 - Centro",
  "coordenadas": {"lat": -21.756590, "lng": -43.341140},
  "como_chegar": "Ônibus 422, descer em frente ao mercado",
  "recorrencia": "FREQ=DAILY;INTERVAL=2"
}
```

### 2. Lembretes Preventivos (Proativos)

Bot envia mensagens ANTES do horário para lembrar e facilitar o registro:

#### 2.1. Lembrete noturno (1 dia antes, às 20h)
Para plantões que começam antes das 9h da manhã:

**Bot:** "Boa noite, João! 🌙"
- "Amanhã você tem plantão com a Vó Maria:"
- "⏰ 7h às 19h (12 horas)"
- "📍 Rua Exemplo, 48 - Centro"
- "🚌 Como chegar: Ônibus 422, descer em frente ao mercado"
- "☀️ Amanhã de manhã eu te lembro de bater ponto!"

#### 2.2. Lembrete pré-plantão (15 minutos antes)

**Bot:** "Bom dia, João! ☀️"
- "Seu plantão com a Vó Maria começa às **7h** (em 15 minutos)."
- "📍 Rua Exemplo, 48 - Centro"
- "Quando chegar, é só me avisar! Pode responder:"
- "✅ **SIM** (se já estiver lá)"
- "✅ **CHEGANDO** (se estiver a caminho)"
- "✅ **CHEGUEI** (quando chegar)"

#### 2.3. Lembrete no horário exato

Se guardião não respondeu após 5 minutos do horário de início:

**Bot:** "João, são **7h05**. Você já chegou na casa da Vó Maria?"
- "Responda **SIM** para eu registrar sua entrada."
- "Ou me avise se teve algum imprevisto."

### 3. Registro Facilitado via WhatsApp

Guardiões podem registrar ponto com comandos naturais, sem precisar abrir app:

#### 3.1. Comandos aceitos (qualquer variação)

**Para ENTRADA:**
- "Cheguei" / "Entrei" / "Sim" / "Estou aqui" / "Já tô aqui"
- Bot registra tipo `entrada`, tipo_intervalo `plantao`

**Para SAÍDA:**
- "Saí" / "Terminei" / "Acabei" / "Tô indo embora"
- Bot registra tipo `saida`, tipo_intervalo `plantao`

**Para INTERVALOS (refeições):**
- "Almoço" → Bot pergunta: "Saindo ou voltando do almoço?"
- "Saindo almoço" → Registra saída para almoço
- "Voltei almoço" → Registra entrada (retorno do almoço)
- Mesmo fluxo para: café manhã, café tarde, janta

#### 3.2. Confirmação imediata

**Cenário: Entrada no horário**
- João (7h02): "Cheguei"
- Bot: "✅ **Entrada registrada às 7h02!** Bom trabalho, João! 💪"
- "Lembre de me avisar quando sair para o almoço e quando voltar."

**Cenário: Saída no horário**
- João (19h05): "Terminei"
- Bot: "✅ **Saída registrada às 19h05!** Plantão concluído!"
- "Você trabalhou **12h03min** hoje. Descanse bem! 😊"

**Cenário: Intervalos**
- João (12h30): "Almoço"
- Bot: "Saindo ou voltando do almoço?"
- João: "Saindo"
- Bot: "✅ Saída para almoço registrada às 12h30. Bom apetite! 🍽️"
- [1h15min depois]
- João (13h45): "Voltei"
- Bot: "✅ Retorno do almoço registrado às 13h45. Bem-vindo de volta!"

#### 3.3. Registro com geolocalização (opcional, futuro)

Sistema pode solicitar localização para validar presença:

**Bot:** "João, para registrar sua entrada, pode compartilhar sua localização?"
- "É só clicar no 📎 e selecionar 'Localização' → 'Localização atual'"
- Guardião compartilha localização
- Bot valida se está num raio de 100m do endereço do assistido
- Se sim: "✅ Localização confirmada! Entrada registrada às 7h02."
- Se não: "⚠️ Hmm, parece que você está longe da casa da Vó Maria. Tudo certo?"

### 4. Alertas Corretivos (Reativos)

Quando guardião esquece ou atrasa, bot age automaticamente:

#### 4.1. Alerta de esquecimento (15 min após início)

**Bot:** "João, já são **7h15** e não vi seu registro de entrada. 🤔"
- "Você já chegou na casa da Vó Maria?"
- "Responda **SIM** para eu registrar agora."
- "Ou me conte se teve algum imprevisto."

**Se guardião responder "SIM":**
- Bot: "✅ Entrada registrada às 7h15 (15min de atraso)."
- "Pode me contar o motivo do atraso? Vou registrar no sistema."
- Guardião: "Ônibus atrasou"
- Bot: "Entendi. Anotado: 'Transporte público atrasou'. Obrigado!"

#### 4.2. Alerta de atraso (30+ min após início)

**Bot:** "⚠️ João, são **7h35**. Você está bem?"
- "Ainda não registrei sua entrada no plantão com a Vó Maria."
- "Se tiver algum problema, me avisa para eu alertar a supervisão."

**Se não responder em 15 min:**
- Sistema envia alerta para Raquel: "🚨 João Silva não registrou entrada no plantão das 7h. Último contato: WhatsApp às 7h35 sem resposta."

#### 4.3. Alerta de ausência completa

Se após 1h do início não há registro nem resposta:

**Notificação para Raquel:**
- "🚨 **AUSÊNCIA NÃO JUSTIFICADA** - João Silva"
- "Plantão: Vó Maria (7h-19h)"
- "Status: Sem registro de entrada e sem resposta no WhatsApp"
- "Última visualização: Hoje, 6h42"
- "Ações sugeridas:"
  - "📞 Ligar para o guardião"
  - "👤 Acionar guardião substituto"
  - "👨‍👩‍👧 Avisar família da Vó Maria"

### 5. Lembretes de Fim de Plantão

Bot também lembra de registrar saída:

#### 5.1. Lembrete 15 min antes do fim

**Bot:** "João, faltam **15 minutos** para o fim do seu plantão (19h)."
- "Não esqueça de registrar sua saída quando terminar!"
- "É só me mandar: **SAÍ** ou **TERMINEI**"

#### 5.2. Alerta de plantão não encerrado

Se 30 min após o fim não há registro de saída:

**Bot:** "João, são **19h30**. Você ainda está na casa da Vó Maria?"
- "Seu plantão deveria ter terminado às 19h."
- "Responda:"
- "✅ **SIM, AINDA AQUI** (se estendeu o plantão)"
- "✅ **JÁ SAÍ** (se esqueceu de registrar)"

**Se responder "JÁ SAÍ":**
- Bot: "Que horas você saiu?"
- Guardião: "19h05"
- Bot: "✅ Saída registrada às 19h05. Obrigado!"

**Se responder "SIM, AINDA AQUI":**
- Bot: "Ok! Vou registrar hora extra. Me avisa quando terminar."
- Sistema envia notificação para Raquel: "ℹ️ João Silva estendeu plantão com Vó Maria. Previsto: 19h, ainda em andamento às 19h30."

### 6. Gamificação e Reconhecimento

Sistema cria engajamento positivo através de conquistas e reconhecimento:

#### 6.1. Streaks (Sequências sem faltas)

**Após 3 dias consecutivos sem faltar:**
- Bot: "João, você está há **3 dias** sem faltar! 🔥 Continue assim!"

**Após 7 dias:**
- Bot: "🔥🔥🔥 **Sequência de 7 dias!** Você tá mandando muito, João!"

**Após 15 dias:**
- Bot: "🌟 **INCRÍVEL!** 15 dias seguidos de presença perfeita!"
- "Você está no caminho do prêmio de assiduidade! 💰"

**Após 30 dias (mês completo):**
- Bot: "🏆🎉 **PARABÉNS, JOÃO!** 🎉🏆"
- "Você completou **30 dias** sem faltar!"
- "Você ganhou o **PRÊMIO DE ASSIDUIDADE** deste mês! 💰"
- "A Cia Cuidadores reconhece sua dedicação. Continue assim! 👏"

#### 6.2. Badges (Conquistas)

Sistema concede badges visuais no dashboard:

**🎯 Pontual** - 30 dias sem atraso
**⚡ Flash** - Sempre chega antes do horário
**🍽️ Organizado** - Sempre registra intervalos corretamente
**📍 Preciso** - Sempre compartilha localização
**🏅 Veterano** - 6 meses de presença perfeita
**💎 Elite** - 1 ano sem faltar

Mensagem quando conquista badge:
- Bot: "🎖️ **NOVA CONQUISTA DESBLOQUEADA!**"
- "Você ganhou o badge **🎯 Pontual**"
- "Motivo: 30 dias consecutivos sem atraso!"

#### 6.3. Rankings (competição saudável)

**Ranking mensal enviado no início de cada mês:**

Bot envia para TODOS os guardiões:
- "📊 **RANKING DE ASSIDUIDADE - SETEMBRO 2025**"
- "🥇 Maria Santos - 100% presença, 0 atrasos"
- "🥈 João Silva - 100% presença, 2 atrasos"
- "🥉 Pedro Oliveira - 96% presença"
- "..."
- "🔝 Você ficou em **2º lugar**, João! Continue assim!"

#### 6.4. Mensagens de reconhecimento por marcos

**Aniversário de empresa:**
- Bot: "🎂 Parabéns, João! Hoje você completa **1 ano** na Cia Cuidadores!"
- "Obrigado por fazer parte do nosso time! 💙"

**Chegada aos 100 plantões:**
- Bot: "🎉 Este foi seu **plantão número 100** na Cia Cuidadores!"
- "Você já cuidou de centenas de famílias. Isso é incrível! 🌟"

### 7. Justificativas Simplificadas

Quando há atraso, falta ou saída antecipada, bot coleta justificativa:

#### 7.1. Atraso

**Bot:** "⚠️ Entrada registrada às 7h25 (25min de atraso)."
- "Pode me contar o que aconteceu? Selecione ou escreva:"
- "1️⃣ Trânsito/Transporte"
- "2️⃣ Problema de saúde"
- "3️⃣ Emergência familiar"
- "4️⃣ Outro motivo (escreva)"

**Guardião seleciona opção 1:**
- Bot: "Entendi. Registrado: 'Atraso por problema de transporte'. Obrigado!"

**Guardião escreve livremente:**
- "Pneu do ônibus furou"
- Bot: "Entendi. Registrado: 'Pneu do ônibus furou'. Obrigado pela explicação!"

Sistema salva no PrimeCare:
```json
{
  "ponto_id": "uuid",
  "tipo_ocorrencia": "atraso",
  "minutos_atraso": 25,
  "justificativa": "Pneu do ônibus furou",
  "categoria": "transporte"
}
```

#### 7.2. Falta

Se guardião não compareceu e não avisou previamente:

**No dia seguinte:**
- Bot: "João, percebi que você não veio no plantão de ontem (12/10, 7h-19h) com a Vó Maria."
- "Aconteceu algum problema?"
- "Me conte o que houve para eu registrar no sistema."

**Guardião responde:**
- "Tive febre alta e fui no médico"
- Bot: "Sinto muito! Espero que esteja melhor. 🙏"
- "Você tem atestado médico?"
- "Responda SIM ou NÃO"

**Se SIM:**
- Bot: "Por favor, tire uma foto do atestado e me envie aqui."
- Guardião envia foto
- Bot: "✅ Atestado recebido e arquivado. Sua falta foi justificada."
- Sistema anexa imagem ao registro no PrimeCare

**Se NÃO:**
- Bot: "Entendi. Registrei sua justificativa. A supervisão vai avaliar."

### 8. Dashboard de Gestão para Raquel

Interface web em tempo real para monitorar TODOS os guardiões:

#### 8.1. Visão Geral (Home)

**Card de resumo do dia:**
```
📊 RESUMO - 12 OUT 2025 - 08:30

🟢 No plantão: 142 guardiões (85%)
⏰ Ainda não entraram: 18 guardiões (11%) [LISTA EXPANSÍVEL]
🚨 Atrasados: 4 guardiões (2%) [LISTA EXPANSÍVEL]
⚠️ Sem resposta: 3 guardiões (2%) [ALERTA VERMELHO]

📈 Adesão ao ponto hoje: 96%
🔥 Sequências ativas: 89 guardiões
🏆 Elegíveis ao prêmio este mês: 134 (80%)
```

**Lista de guardiões com problema (visível imediatamente):**
```
🚨 ATRASADOS (4)
❌ João Silva - Vó Maria (7h-19h) - Atraso: 35min - Justificativa: "Ônibus atrasou" ✅
❌ Pedro Costa - Sr. José (8h-20h) - Atraso: 12min - Sem justificativa ⚠️

⚠️ SEM RESPOSTA (3)
❌ Ana Souza - Dona Clara (7h-19h) - Sem registro, sem resposta há 45min [LIGAR AGORA]
```

#### 8.2. Mapa de Presença (Visual)

**Calendário mensal por guardião:**
```
JOÃO SILVA - SETEMBRO 2025
D  S  T  Q  Q  S  S
         1  2  3  4
✅ ✅ ⚠️ ✅ ✅ ✅ ✅  Semana 1 (1 atraso)
✅ ✅ ✅ ✅ ✅ ✅ ✅  Semana 2 (perfeito)
✅ ✅ ✅ ✅ ❌ ✅ ✅  Semana 3 (1 falta)
✅ ✅ ✅ ✅ ✅ ✅ ✅  Semana 4 (perfeito)

Legenda:
✅ Presente no horário
⚠️ Presente com atraso
❌ Falta
⬜ Folga/Sem escala
```

#### 8.3. Ranking de Performance

```
🏆 TOP 10 - ASSIDUIDADE SETEMBRO 2025

1. 🥇 Maria Santos     - 100% | 0 atrasos | Sequência: 45 dias 🔥
2. 🥈 João Silva       - 100% | 2 atrasos | Sequência: 28 dias 🔥
3. 🥉 Pedro Oliveira   - 96%  | 1 falta   | Sequência: quebrada
4. 🏅 Ana Costa        - 96%  | 0 atrasos | Sequência: 23 dias 🔥
...

⚠️ ATENÇÃO - BAIXA ASSIDUIDADE
142. Carlos Mendes     - 67%  | 5 faltas  | Sequência: 0 dias
143. Júlio Pereira     - 58%  | 7 faltas  | Sequência: 0 dias
```

#### 8.4. Análise de Justificativas

```
📊 MOTIVOS DE ATRASO - SETEMBRO 2025

🚌 Transporte/Trânsito:     45% (23 ocorrências)
🏥 Problema de saúde:       30% (15 ocorrências)
👨‍👩‍👧 Emergência familiar:    15% (8 ocorrências)
❓ Sem justificativa:        10% (5 ocorrências)
```

Raquel pode clicar em qualquer categoria e ver detalhes:
```
🚌 TRANSPORTE - DETALHES

🔴 Linha 422 (João Silva, Pedro Costa) - 5 ocorrências
   → Sugestão: Conversar sobre horário de saída antecipado
🔴 "Carro quebrado" (Carlos Mendes) - 3 ocorrências em 2 semanas
   → Sugestão: Avaliar se precisa de auxílio transporte
```

#### 8.5. Alertas Automáticos

Sistema sugere ações para Raquel:

```
💡 INSIGHTS AUTOMÁTICOS

⚠️ João Silva está com 2 atrasos consecutivos (11 e 12/OUT).
   Ação sugerida: Conversar sobre pontualidade.

⚠️ Linha de ônibus 422 causou 5 atrasos este mês.
   Ação sugerida: Orientar guardiões a saírem 15min mais cedo.

✅ 89 guardiões estão em sequências ativas (vs. 72 mês passado).
   Parabéns! A gamificação está funcionando! 🎉

⚠️ Taxa de falta na segunda-feira (4%) é 2x maior que outros dias.
   Sugestão: Enviar lembrete extra nos domingos à noite.
```

### 9. Integração com PrimeCare

Sistema sincroniza bidirecionalmente com PrimeCare:

#### 9.1. Leitura de dados (GET)

**Escalas** (a cada 15 minutos):
- Busca escalas de todos os guardiões via `/api/escala/show-guardiao/{id}`
- Identifica novos plantões, alterações, trocas
- Atualiza cache local para envio de lembretes

**Registros de ponto** (a cada 5 minutos):
- Busca registros via `/api/ponto/show` para validar sincronização
- Detecta registros feitos manualmente no sistema
- Evita duplicação de lembretes

#### 9.2. Escrita de dados (POST/PUT)

**Registro de ponto via WhatsApp:**
```json
POST /api/ponto
{
  "funcionario_id": "uuid-joao-silva",
  "assistido_id": "uuid-dona-maria",
  "data_hora": "2025-10-12 07:02:15",
  "tipo": "entrada",
  "tipo_intervalo": "plantao",
  "latitude": -21.756590,  // se compartilhada
  "longitude": -43.341140, // se compartilhada
  "origem": "whatsapp_bot", // identificar fonte
  "dispositivo": "bot_v1.0"
}
```

**Registro de justificativa:**
```json
PUT /api/ponto/{ponto_id}/justificativa
{
  "justificativa": "Ônibus atrasou (Linha 422)",
  "categoria": "transporte",
  "atestado_url": "https://s3.../atestado_joao_12out.jpg" // se houver
}
```

#### 9.3. Webhooks (eventos em tempo real)

PrimeCare pode enviar webhooks para o bot quando:
- Nova escala criada → Bot envia confirmação ao guardião
- Escala alterada/cancelada → Bot notifica guardião
- Troca de plantão aprovada → Bot atualiza ambos os guardiões
- Guardião demitido/desligado → Bot para de enviar mensagens

### 10. Configurações e Personalização

Raquel pode configurar comportamento do sistema:

#### 10.1. Horários de lembretes

```
⏰ CONFIGURAR LEMBRETES

Lembrete pré-plantão:
○ Não enviar
○ 15 minutos antes ✓
○ 30 minutos antes
○ 1 hora antes

Lembrete noturno (dia anterior):
○ Não enviar
○ 18h
○ 20h ✓
○ 21h

Alerta de esquecimento:
○ 10 minutos após início
○ 15 minutos após início ✓
○ 30 minutos após início
```

#### 10.2. Tolerâncias

```
⚙️ TOLERÂNCIAS

Atraso considerado:
○ Qualquer atraso
○ Atraso > 5 minutos
○ Atraso > 10 minutos ✓
○ Atraso > 15 minutos

Escalar para supervisão:
○ 30 minutos sem resposta
○ 45 minutos sem resposta
○ 1 hora sem resposta ✓
```

#### 10.3. Gamificação

```
🎮 GAMIFICAÇÃO

Ativar sequências (streaks):          ✅ Ativo
Ativar badges:                        ✅ Ativo
Enviar ranking mensal:                ✅ Ativo
Mostrar posição no ranking:           ❌ Desativado (privacidade)

Critério de prêmio:
○ 100% de presença
○ 95% de presença e 0 atrasos ✓
○ 90% de presença
```

## Problema que resolve

**Situação atual:**

**Baixa adesão ao ponto digital:**
- Adesão estimada: ~70% dos guardiões
- 30% não registram ou registram incorretamente
- Gestão manual de controle é impossível com 167 guardiões
- Raquel gasta ~8h/semana conferindo ponto e cobrando registros

**Impacto na premiação:**
- Funcionários que não preenchem não recebem prêmios de assiduidade
- Injustiça percebida: guardiões que trabalham mas esquecem de registrar
- Desmotivação da equipe
- Perda de benefício por esquecimento (não por falta real)

**Impossibilidade de controle operacional:**
- Sem registro, impossível saber se guardião chegou no plantão
- Famílias ligam reclamando que guardião não chegou
- Raquel descobre só quando recebe reclamação
- Ausências não justificadas não são detectadas em tempo real

**Dados críticos perdidos:**
- Horas trabalhadas incorretas → erro na folha de pagamento
- Horas extras não registradas → prejuízo para guardião ou empresa
- Intervalos não computados → problemas trabalhistas
- Impossível gerar relatórios mensais confiáveis

**Dados de referência:**
- 167 guardiões ativos
- ~120 plantões simultâneos/dia
- 70% de adesão = 50 guardiões/dia sem registro correto
- 1.500 registros incorretos/mês
- 8h/semana de Raquel em controle manual = 32h/mês

## Resultado esperado

**Eficiência operacional:**

- **Adesão ao ponto:** De 70% para 95%+ (aumento de 25 pontos percentuais)
- **Guardiões com registro correto:** De 117 para 159 (+36% de cobertura)
- **Tempo liberado Raquel:** 7h/semana (redução de 87% no controle manual)
- **Tempo de registro por guardião:** De 2-3min (abrir app) para 10 segundos (WhatsApp)

**Qualidade do controle:**

- **Detecção de problemas:** Em tempo real (15min vs. horas/dias depois)
- **Justificativas documentadas:** 100% das ocorrências (vs. 20% atualmente)
- **Alertas proativos:** Redução de 80% em "guardiões que não chegaram"
- **Confiabilidade dos dados:** 95%+ precisão (vs. 70% atualmente)

**Impacto na premiação e motivação:**

- **Guardiões elegíveis ao prêmio:** De 50 para 134 (+168% de aumento)
- **Justiça percebida:** Aumento de 60% na satisfação com critérios
- **Engajamento com gamificação:** 80%+ dos guardiões com sequências ativas
- **Retenção de talentos:** Redução de 30% no turnover (hipótese)

**ROI financeiro:**

**Economia direta:**
- 7h/semana Raquel × R$ 50/h × 4 semanas = R$ 1.400/mês
- Redução de erros na folha de pagamento: R$ 800/mês (estimado)
- Redução de problemas trabalhistas: R$ 500/mês (estimado)
- **Total economizado: R$ 2.700/mês**

**Aumento de receita:**
- Prêmios pagos com justiça = maior motivação = menor turnover
- Turnover atual: ~15%/ano = custo de recontratação R$ 3.000/vaga
- Redução de 30% no turnover = economia de R$ 13.500/ano
- **Economia anual com retenção: R$ 13.500**

**Investimento estimado:**
- Setup: R$ 900 (desenvolvimento do bot e integração)
- Mensalidade: R$ 150 (servidor, WhatsApp Business API, manutenção)

**Payback: 1 mês** (R$ 900 ÷ R$ 2.700/mês)

**ROI 12 meses:**
- Investimento: R$ 900 + (R$ 150 × 12) = R$ 2.700
- Retorno: (R$ 2.700 × 12) + R$ 13.500 = R$ 45.900
- **ROI: 1.600%** (retorno de 16x o investimento)

**Intangíveis (não monetizados):**

- **Satisfação dos guardiões:** Processo mais justo e gamificado
- **Tranquilidade das famílias:** Confirmação automática de chegada do cuidador
- **Paz de espírito para Raquel:** Alertas automáticos de problemas
- **Profissionalização:** Imagem de empresa tecnológica e organizada
- **Dados para decisões:** Histórico completo para análises e melhorias

---

**Nota técnica:** Esta automação é classificada como **Quick Win** (Impacto Médio, Esforço Baixo) e é a **3ª prioridade** na Fase 1 do roadmap, após Recrutamento WhatsApp e Humanização de Relatórios.

**Dependências técnicas:**
- WhatsApp Business API (já necessário para outras automações)
- Integração PrimeCare via `/api/escala/show-guardiao/{id}` e `/api/ponto/show` (GET já mapeados)
- **CRÍTICO:** Endpoint POST `/api/ponto` (criar registro) ainda não documentado → solicitar à PrimeCare
