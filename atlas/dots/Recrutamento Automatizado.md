---
up: [Dores e Soluções]
related: [Memória de Entrevista, Plataforma de Gestão para o CiaPrime]
tags: [solução, recrutamento, automação, whatsapp, ia, n8n]
name: "Recrutamento Automatizado"
description: "Sistema de automação do processo seletivo que reduz trabalho manual e garante meta de 48h para alocar cuidador"
created_at: "2025-10-13"
modified_at: "2025-10-13"
---

# Recrutamento Automatizado

Detalhamento de [[Dores e Soluções]].

## Visão Geral

Sistema de automação do processo seletivo que reduz o trabalho manual da equipe, aumenta a taxa de conversão de candidatos e garante que a meta crítica de **48 horas para alocar um cuidador** seja cumprida. Funciona através da integração entre o formulário de cadastro do PrimeCare, WhatsApp Business e inteligência artificial para agendamento e acompanhamento automatizado.

---

## Processo Otimizado

```
1. Candidato registra-se pelo formulário
    ↓
2. IA notifica candidato (<5min): "Recebemos seu cadastro"
    ↓
3. IA valida dados (telefone, CEP, campos obrigatórios)
    └─ Se erro → solicita correção via WhatsApp
    ↓
4. Agente analisa currículo e afere SCORE DE CONFIANÇA (0-100%)
    ├─ ≥80%: Convoca automaticamente
    └─ <80%: Aciona time para revisão manual
        └─ Se time rejeitar → notifica candidato da decisão
    ↓
5. IA negocia com o candidato a entrevista com base nas vagas na agenda definidas pelo time
    └─ Oferece horários disponíveis (A/B/C)
    ↓
6. Candidato escolhe horário
    ↓
7. IA envia confirmação COM INSTRUÇÕES DETALHADAS
    ├─ Presencial: endereço, documentos, duração
    └─ Remoto: link Google Meet, dicas técnicas
    ↓
8. Lembretes automáticos:
    ├─ 24h antes: "Você vem? SIM/NÃO" (confirmação obrigatória)
    ├─ 1h antes: lembrete
    ├─ 15min antes: lembrete
    └─ Hora exata: "Sua entrevista é AGORA"
    ↓
9. Se recusa confirmação OU não comparece:
    └─ IA inicia reagendamento (3 tentativas: 1h, 24h, 72h depois)
        ├─ Sucesso: volta ao passo 5
        └─ Falha: retira da fila + arquiva
    ↓
10. Entrevista realizada → Time registra resultado
    ├─ Aprovado: mensagem de congratulações
    ├─ Reprovado: notifica candidato + arquiva
    └─ No-show: vai para passo 9
```

---

## Fluxo de Recrutamento

### 1. Formulário de Candidato (PrimeCare)

O candidato preenche o **formulário completo de cadastro** em `ciaprimecare.com.br/#/curriculo` (cerca de 30 campos com dados pessoais, experiência e habilidades técnicas).

Assim que o cadastro é concluído, o currículo entra **automaticamente no sistema PrimeCare** e aciona o **gatilho do processo** de automação.

**Ação imediata:**

O orquestrador detecta o novo currículo cadastrado (via polling ou webhook) e envia uma **mensagem automática no WhatsApp** em menos de 5 minutos:

> "Olá, [nome]! Recebemos seu cadastro no Cia Cuidadores. Obrigada!
> Vou analisar seu perfil e te retorno em até 48h.
> Qualquer dúvida, responde aqui!"

Essa etapa marca o **início do acompanhamento do candidato**.

---

### 2. Validação de Dados

Se a IA detectar problemas no currículo cadastrado, envia mensagens para correção imediata:

- Email inválido: "Vi que o email ficou estranho. Pode confirmar: é [email]?"
- Endereço incompleto: "Faltou o número da sua casa. Qual é?"
- CEP de outra cidade: "Vi que você mora em [cidade]. Consegue trabalhar em Juiz de Fora?"
- Habilidades não preenchidas: "Não vi nenhuma habilidade marcada. Quais você tem?"

O bot coleta a correção e **atualiza o currículo no PrimeCare automaticamente**.

---

### 3. Análise de Confiança por IA

Após a validação de dados, o agente analisa automaticamente o currículo e calcula um **score de confiança de 0 a 100%** baseado em:

- **Experiência em cuidados** (30%): Anos de trabalho na área, cursos, certificações
- **Completude do currículo** (25%): Quantidade de campos preenchidos corretamente
- **Habilidades técnicas** (20%): Habilidades marcadas relevantes para o cargo
- **Localização viável** (15%): Residência em Juiz de Fora ou região de atuação
- **Coerência de dados** (10%): Consistência entre informações fornecidas

**Decisão automática:**

- **Score ≥ 80%**: Candidato é **convocado automaticamente** (campo `convocado: 1` no PrimeCare)
- **Score < 80%**: Sistema **aciona o time** para revisão manual do currículo
  - Se aprovado pelo time → campo `convocado: 1` é marcado manualmente
  - Se rejeitado pelo time → sistema notifica o candidato da decisão e arquiva o currículo

> "Olá [nome], agradecemos seu interesse na Cia Cuidadores. Infelizmente, no momento não temos vagas que correspondam ao seu perfil. Caso surjam novas oportunidades, entraremos em contato. Obrigada!"

---

### 4. Agendamento de Entrevista

Candidatos convocados (campo `convocado: 1` no PrimeCare) acionam o **agendamento automático**.

**Fluxo de agendamento:**

1. Sistema detecta que o candidato foi marcado como `convocado: 1` no PrimeCare
2. **IA consulta vagas disponíveis na agenda** (horários definidos previamente pelo time)
3. Bot negocia com o candidato enviando opções de horário disponíveis:
   > "Oi [nome]! Você foi convocado(a) para entrevista!
   > Escolha um horário:
   > A) Segunda, 15/10 às 14h
   > B) Terça, 16/10 às 10h
   > C) Terça, 16/10 às 16h"
4. Candidato responde com a letra escolhida
5. Sistema confirma e registra no calendário vinculado ao PrimeCare

**Notas**
- A IA não é flexível dentro dos horários vagos definidos na agenda e negocia com o candidato usando linguagem humana.
- A **equipe mantém controle total** sobre a disponibilidade de horários pré-configurado-os no sistema e pode visualizar e ajustar a agenda segundo disponibilidade.

---

### 4. Confirmação e Instruções

Após o agendamento, o candidato recebe **mensagem de confirmação detalhada**:

**Se entrevista presencial:**
> "Oi [nome]! Confirmada sua entrevista:
> Data: Segunda, 15/10 às 14h
> Local: Rua Dr. Constantino Paleta, 229 - Centro
> Trazer: RG, CPF e comprovante de residência
> Duração: 10 minutos
>
> Você vem? Responde CONFIRMAR para garantir sua vaga."

**Se entrevista remota:**
> "Oi [nome]! Confirmada sua entrevista:
> Data: Segunda, 15/10 às 14h
> Link: [Google Meet]
> Duração: 10 minutos
> Dica: Entre 5min antes para testar câmera/microfone
>
> Você vem? Responde CONFIRMAR para garantir sua vaga."

Quando o candidato confirma, o status no PrimeCare é atualizado para **Confirmado**.

---

### 5. Lembretes Automáticos

São enviados **quatro lembretes** antes da entrevista para reduzir drasticamente o não-comparecimento:

**24 horas antes (confirmação obrigatória):**
> "Oi [nome]! Sua entrevista é AMANHÃ às 14h.
> Local: Rua Dr. Constantino Paleta, 229
> Você vem? Responde SIM ou NÃO"

**1 hora antes:**
> "Oi [nome]! Entrevista daqui 1h (14h).
> Local: Rua Dr. Constantino Paleta, 229
> Nos vemos já!"

**15 minutos antes:**
> "Oi [nome]! Sua entrevista é daqui 15 minutos (14h).
> Local: Rua Dr. Constantino Paleta, 229
> Estamos te esperando!"

**Hora exata:**
> "Oi [nome]! Sua entrevista é AGORA (14h).
> Local: Rua Dr. Constantino Paleta, 229"

Se o candidato responde que **não pode comparecer**, o bot oferece **reagendamento imediato** com novos horários disponíveis.

---

### 6. Entrevista e Registro

A entrevista é conduzida **normalmente pela equipe**.

Ao final, o resultado é registrado no PrimeCare com um dos seguintes status:
- **Aprovado** → Currículo vai para `/admitidos`
- **Reprovado** → Candidato é arquivado
- **No-show** → Ativa sequência de follow-up automático (campo `nao_compareceu_entrevista_counter` é incrementado)

O sistema monitora essas atualizações e age automaticamente conforme o status.

---

### 7. Pós-Entrevista / No-show

**Se o candidato foi APROVADO:**
> "Parabéns [nome]! Você foi aprovado(a)!
> Próximos passos: [instruções sobre documentação e admissão]"

**Se o candidato foi REPROVADO:**
> "Olá [nome], agradecemos sua participação no processo seletivo. Infelizmente, no momento não seguiremos com sua candidatura. Desejamos sucesso em sua jornada profissional!"

**Se o candidato NÃO COMPARECEU**, o orquestrador inicia uma sequência empática de reagendamento:

1. **1 hora depois:**
   > "Oi [nome], vi que você não veio hoje. Aconteceu algo? Ainda tem interesse?
   > Posso te ajudar a reagendar."

2. **24 horas depois:**
   > "Oi [nome]! Temos novos horários disponíveis amanhã. Quer tentar novamente?
   > Responde SIM e te mando as opções."

3. **72 horas depois (última tentativa):**
   > "Oi [nome]! Caso ainda tenha interesse, basta responder SIM para voltar ao processo.
   > Caso contrário, vamos arquivar seu cadastro (você pode se inscrever de novo quando quiser)."

Se não houver resposta após três tentativas, o status é atualizado automaticamente para **"No-show / Arquivado"** no PrimeCare.

---

## Sequência Completa (Resumo)

```
Candidato preenche formulário
    ↓
Currículo entra no PrimeCare automaticamente
    ↓
Mensagem automática de confirmação no WhatsApp (<5min)
    ↓
Validação de dados e correção de erros (se necessário)
    ↓
IA analisa currículo e calcula score de confiança (0-100%)
    ├─ ≥80%: Convoca automaticamente
    └─ <80%: Time revisa manualmente
        └─ Se rejeitado: notifica candidato
    ↓
IA negocia entrevista com base nas vagas da agenda do time
    ↓
Candidato escolhe horário
    ↓
Mensagem de confirmação com instruções detalhadas
    ↓
Lembretes automáticos (24h, 1h, 15min, hora exata)
    ↓
Entrevista realizada pelo time
    ↓
Resultado registrado no PrimeCare
    ├─ Aprovado: mensagem de congratulações
    ├─ Reprovado: notifica candidato
    └─ No-show: inicia reagendamento (3 tentativas)
```

---

## Diferenciais da Solução

### Elimina Gargalos Críticos

**Antes:**
- 35 candidatos/dia se inscrevem e ficam "no limbo" sem retorno
- Grande parte falta às entrevistas por falta de interação proativa
- Equipe gasta horas fazendo contato manual e enviando mensagens
- Entrevistas de 10min viram 20min por falta de preparo do candidato
- Reentrevistas frequentes por falta de acionamento rápido

**Depois:**
- Candidato recebe confirmação em menos de 5 minutos (nunca fica sem resposta)
- Lembretes automáticos reduzem no-show em até 70%
- Equipe economiza 8-10h/semana em triagem e follow-ups
- Candidatos chegam preparados (sabem o que trazer e quanto tempo dura)
- Sistema registra histórico completo de interações automaticamente

### Garante Cumprimento da Meta de 48h

Com o processo automatizado:
- Candidatos são triados em poucas horas (não dias)
- Entrevistas são agendadas imediatamente após aprovação
- Lembretes garantem comparecimento
- Follow-up automático reativa candidatos que faltaram
- Equipe tem mais tempo para focar no matching cuidador-cliente

### Melhora Taxa de Conversão

**Dados atuais:** 4.487 currículos → 1.047 entrevistas → 74 admitidos (taxa de 23,3% no funil de triagem)

**Meta com automação:** Aumentar taxa de conversão para 35%+ através de:
- Interação imediata (candidato não "esfria")
- Validação de dados em tempo real (currículos 95% completos)
- Redução de 70% no não-comparecimento
- Reativação inteligente de candidatos no-show

