# Automação WhatsApp Recrutamento

## O que é

Sistema de triagem e follow-up automatizado via WhatsApp Business que atende candidatos 24/7, valida currículos cadastrados e gerencia todo o acompanhamento até a entrevista.

## Processo atual (antes da automação)

1. Candidato preenche **formulário completo** em **ciaprimecare.com.br/#/curriculo** (~30 campos com dados pessoais, experiência e habilidades técnicas)
2. Currículo entra **automaticamente no PrimeCare**
3. Raquel vê no sistema e faz **triagem manual**
4. Raquel tenta contato via WhatsApp/telefone **manualmente**
5. Se aprovado, agenda entrevista
6. **Problema crítico**: "Grande parte faltam por falta de interação no WhatsApp" - candidatos desistem esperando retorno (35/dia se inscrevem)

## Como funciona

### Fluxo 1: Primeiro Contato via WhatsApp

**Gatilho:** Candidato manda qualquer mensagem no WhatsApp da Cia Cuidadores

**Conversa:**
- **Bot:** "Olá! Com quem eu falo?"
- **Candidato:** [nome]
- **Bot:** "Prazer, [nome]! Você quer trabalhar como cuidador, contratar cuidador ou é outro assunto?"

**Se candidato:**
- Bot envia link do formulário: https://ciaprimecare.com.br/#/curriculo
- "Leva 5 minutos. Quando terminar, te confirmo aqui. Qualquer dúvida, é só perguntar!"
- Sistema registra: contato iniciado, aguardando cadastro

**Se cliente ou outro assunto:**
- Bot coleta informação e registra recado para equipe
- "Alguém vai te retornar em até 24h"

---

### Fluxo 2: Confirmação de Cadastro

**Gatilho:** Novo currículo aparece no PrimeCare (polling ou webhook)

**Ação:** Menos de 5 minutos depois do cadastro

**Mensagem:**
- "Oi [nome]! Recebi seu cadastro agora. Obrigada! 🎉"
- "Vou analisar seu perfil e te retorno em até 48h."
- "Qualquer dúvida, responde aqui!"

---

### Fluxo 3: Validação de Dados

**Gatilho:** IA detecta problema no currículo cadastrado

**Ação:** Logo após confirmação de cadastro

**Exemplos de validação:**
- **Telefone inválido:** "Vi que o telefone ficou estranho. Pode confirmar: é [telefone]?"
- **Endereço incompleto:** "Faltou o número da sua casa. Qual é?"
- **CEP outra cidade:** "Vi que você mora em [cidade]. Consegue trabalhar em Juiz de Fora?"
- **Habilidades zeradas:** "Não vi nenhuma habilidade marcada (alzheimer, banho leito, etc). Quais você tem?"

**Ação:** Bot coleta correção e atualiza currículo no PrimeCare

---

### Fluxo 4: Cadastro Abandonado

**Gatilho:** Candidato iniciou contato mas currículo não apareceu no PrimeCare após 1 hora

**Mensagem:**
- "Oi [nome]! Vi que você não finalizou o cadastro. Tudo bem?"
- "Teve dificuldade? Posso ajudar!"
- Reenvia link: https://ciaprimecare.com.br/#/curriculo

---

### Fluxo 5: Entrevista Agendada

**Gatilho:** Raquel (ou sistema) define data/hora de entrevista no PrimeCare (`convocado: 1`)

**Mensagem:**
- "Oi [nome]! Você foi convocado(a)! 🎉"
- "📅 Segunda, 15/10 às 14h"
- "📍 Rua Dr. Constantino Paleta, 229 - Centro"
- "📄 Trazer: RG, CPF e comprovante"

**Se entrevista remota:**
- Adiciona link do Google Meet
- Instruções de teste de câmera/microfone
- "Entre 5min antes"

---

### Fluxo 6: Lembrete 24h Antes

**Gatilho:** 24 horas antes da data/hora da entrevista

**Mensagem:**
- "Oi [nome]! Sua entrevista é AMANHÃ às 14h."
- "📍 Rua Dr. Constantino Paleta, 229"
- "Você vem? Responde SIM ou NÃO"

**Se confirmar:**
- "Ótimo! Te espero amanhã! 😊"

**Se pedir remarcar:**
- Bot consulta agenda e sugere novos horários

---

### Fluxo 7: Lembrete 2-3h Antes

**Gatilho:** 2-3 horas antes da entrevista

**Mensagem:**
- "Oi [nome]! Entrevista daqui 2h (14h)."
- "📍 Rua Dr. Constantino Paleta, 229"
- "Nos vemos já!"

**Se remota:**
- Reenvia link do Google Meet
- "Entre 5min antes para testar áudio/vídeo"

---

### Fluxo 8: Não Compareceu

**Gatilho:** Sistema detecta `nao_compareceu_entrevista_counter` incrementado

**Mensagem:**
- "Oi [nome], vi que você não veio hoje."
- "Aconteceu algo? Ainda tem interesse?"
- Oferece reagendamento

---

### Fluxo 9: Aprovado

**Gatilho:** Currículo passa para `/admitidos`

**Mensagem:**
- "Parabéns [nome]! Você foi aprovado(a)! 🎉"
- "Próximos passos: [documentação necessária]"

## Problema que resolve

**Situação atual:**
- 4.487 currículos cadastrados → 1.047 entrevistas agendadas → apenas 74 admitidos
- Taxa de conversão triagem: 23,3% (muitos desistem esperando retorno)
- 35 candidatos/dia preenchem formulário mas **"grande parte faltam por falta de interação no WhatsApp"**
- Raquel faz triagem e contato manual (horas ou dias depois)
- Candidatos ficam "no limbo" sem saber se foram aprovados
- Alta taxa de não-comparecimento em entrevistas (sem lembretes)
- Currículos com dados incompletos ou errados (sem validação)

**Gargalos operacionais:**
- Candidato preenche formulário e **não recebe confirmação imediata**
- Raquel demora para revisar e entrar em contato
- Sem validação: telefones errados, endereços incompletos, habilidades não preenchidas
- Candidatos esquecem data da entrevista ou não sabem como acessar (se remota)
- Retrabalho: reentrevistar candidatos que desistiram por falta de comunicação

## Resultado esperado

**Interação imediata (candidato nunca fica sem resposta):**
- Atendimento 24/7 via WhatsApp para triagem inicial
- Confirmação automática em menos de 5min após cadastro no formulário
- Validação inteligente de currículo e correção de erros via WhatsApp
- Lembrete 24h e 2h antes da entrevista (com confirmação)

**Redução de desistências:**
- Taxa de conversão: de 23,3% para 35%+ (candidatos não "somem" mais)
- Redução de 70% no não-comparecimento (via lembretes)
- Currículos 95% completos e validados (IA corrige via WhatsApp)

**Eficiência operacional:**
- Raquel não precisa fazer contato manual inicial (bot faz)
- Tempo liberado: 8-10h/semana (triagem e follow-up automáticos)
- Menos reentrevistas: candidatos já vêm preparados e informados
- Sistema registra todo histórico de interações automaticamente
