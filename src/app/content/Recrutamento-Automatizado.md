# Recrutamento Automatizado

## O Problema

35 candidatos se cadastram por dia no sistema. Nenhum recebe resposta imediata. A equipe precisa revisar manualmente cada currículo e enviar mensagens individuais. A taxa de falta em entrevistas agendadas é alta. A meta de ter um cuidador alocado em 48 horas frequentemente não é cumprida.

---

## Como a Solução Funciona

O sistema automatiza toda a jornada do candidato desde o cadastro até o resultado da entrevista. Usa WhatsApp para comunicação e inteligência artificial para triagem e agendamento.

### Visão Geral do Fluxo

```
Candidato preenche formulário
    ↓
Sistema envia mensagem de confirmação (menos de 5 minutos)
    ↓
IA valida os dados e solicita correções se necessário
    ↓
IA analisa o currículo e calcula score de confiança
    ↓
Score alto: convoca automaticamente
Score baixo: equipe revisa manualmente
    ↓
IA negocia horário de entrevista com o candidato
    ↓
Candidato escolhe entre 3 opções disponíveis
    ↓
Sistema envia confirmação com instruções detalhadas
    ↓
Envia 4 lembretes automáticos antes da entrevista
    ↓
Equipe conduz a entrevista e registra o resultado
    ↓
Sistema notifica o candidato do resultado
```

---

## Etapa 1: Cadastro e Confirmação Imediata

O candidato preenche o formulário de cadastro com cerca de 30 campos. Dados pessoais, experiência profissional e habilidades técnicas.

Assim que o cadastro é concluído, o sistema detecta o novo currículo e envia uma mensagem automática no WhatsApp em menos de 5 minutos:

```
Olá, Maria! Recebemos seu cadastro no Cia Cuidadores. Obrigada!
Vou analisar seu perfil e te retorno em até 48h.
Qualquer dúvida, responde aqui!
```

---

## Etapa 2: Validação de Dados

A IA verifica se há problemas no currículo cadastrado. Se encontrar erros ou campos incompletos, envia mensagens solicitando correção:

**Email inválido:**
```
Vi que o email ficou estranho. Pode confirmar: é maria@gmial.com?
```

**Endereço incompleto:**
```
Faltou o número da sua casa. Qual é?
```

**Localização fora da área:**
```
Vi que você mora em Barbacena. Consegue trabalhar em Juiz de Fora?
```

**Habilidades não preenchidas:**
```
Não vi nenhuma habilidade marcada. Quais você tem?
```

O candidato responde pelo próprio WhatsApp e o sistema atualiza o currículo automaticamente.

---

## Etapa 3: Análise de Confiança por IA

A IA analisa o currículo e calcula um score de confiança de 0 a 100% baseado em cinco critérios:

| Critério | Peso | O que avalia |
|----------|------|--------------|
| Experiência em cuidados | 30% | Anos de trabalho na área, cursos, certificações |
| Completude do currículo | 25% | Quantidade de campos preenchidos corretamente |
| Habilidades técnicas | 20% | Habilidades marcadas relevantes para o cargo |
| Localização viável | 15% | Residência em Juiz de Fora ou região de atuação |
| Coerência de dados | 10% | Consistência entre informações fornecidas |

**Decisão automática baseada no score:**

**Score ≥ 80%:** Sistema convoca o candidato automaticamente.

**Score < 80%:** Sistema aciona a equipe para revisão manual.
- Se a equipe aprovar: candidato é convocado
- Se a equipe rejeitar: sistema envia mensagem de agradecimento

```
Olá Maria, agradecemos seu interesse na Cia Cuidadores.
Infelizmente, no momento não temos vagas que correspondam
ao seu perfil. Caso surjam novas oportunidades, entraremos
em contato. Obrigada!
```

---

## Etapa 4: Agendamento de Entrevista

Quando o candidato é convocado, a IA consulta os horários disponíveis na agenda e oferece três opções:

```
Oi Maria! Você foi convocada para entrevista!
Escolha um horário:

A) Segunda, 15/10 às 14h
B) Terça, 16/10 às 10h
C) Terça, 16/10 às 16h
```

O candidato responde com a letra escolhida. O sistema confirma e registra no calendário.

A equipe mantém controle total sobre os horários disponíveis. A IA não cria horários novos, apenas oferece os que foram previamente configurados pela equipe.

---

## Etapa 5: Confirmação com Instruções Detalhadas

Após o agendamento, o sistema envia uma mensagem com todas as informações necessárias.

**Para entrevista presencial:**
```
Oi Maria! Confirmada sua entrevista:

Data: Segunda, 15/10 às 14h
Local: Rua Dr. Constantino Paleta, 229 - Centro
Trazer: RG, CPF e comprovante de residência
Duração: 10 minutos

Você vem? Responde CONFIRMAR para garantir sua vaga.
```

**Para entrevista remota:**
```
Oi Maria! Confirmada sua entrevista:

Data: Segunda, 15/10 às 14h
Link: [Google Meet]
Duração: 10 minutos
Dica: Entre 5min antes para testar câmera/microfone

Você vem? Responde CONFIRMAR para garantir sua vaga.
```

Quando o candidato confirma, o status é atualizado no sistema.

---

## Etapa 6: Lembretes Automáticos

O sistema envia quatro lembretes antes da entrevista.

**24 horas antes:**
```
Oi Maria! Sua entrevista é AMANHÃ às 14h.
Local: Rua Dr. Constantino Paleta, 229
Você vem? Responde SIM ou NÃO
```

Este lembrete exige confirmação obrigatória do candidato.

**1 hora antes:**
```
Oi Maria! Entrevista daqui 1h (14h).
Local: Rua Dr. Constantino Paleta, 229
Nos vemos já!
```

**15 minutos antes:**
```
Oi Maria! Sua entrevista é daqui 15 minutos (14h).
Local: Rua Dr. Constantino Paleta, 229
Estamos te esperando!
```

**Na hora exata:**
```
Oi Maria! Sua entrevista é AGORA (14h).
Local: Rua Dr. Constantino Paleta, 229
```

Se o candidato responde que não pode comparecer, o sistema oferece reagendamento imediato com novos horários disponíveis.

---

## Etapa 7: Entrevista e Registro do Resultado

A entrevista é conduzida normalmente pela equipe.

Ao final, a equipe registra no sistema um dos três resultados possíveis:
- **Aprovado:** currículo vai para a lista de admitidos
- **Reprovado:** candidato é arquivado
- **Não compareceu:** ativa sequência de follow-up automático

---

## Etapa 8: Notificações Pós-Entrevista

**Se aprovado:**
```
Parabéns Maria! Você foi aprovada!
Próximos passos: [instruções sobre documentação e admissão]
```

**Se reprovado:**
```
Olá Maria, agradecemos sua participação no processo seletivo.
Infelizmente, no momento não seguiremos com sua candidatura.
Desejamos sucesso em sua jornada profissional!
```

---

## Etapa 9: Reagendamento Automático para No-show

Quando o candidato não comparece à entrevista, o sistema inicia uma sequência empática de três tentativas de reagendamento.

**1 hora depois da entrevista:**
```
Oi Maria, vi que você não veio hoje. Aconteceu algo?
Ainda tem interesse? Posso te ajudar a reagendar.
```

**24 horas depois:**
```
Oi Maria! Temos novos horários disponíveis amanhã.
Quer tentar novamente? Responde SIM e te mando as opções.
```

**72 horas depois (última tentativa):**
```
Oi Maria! Caso ainda tenha interesse, basta responder SIM
para voltar ao processo. Caso contrário, vamos arquivar seu
cadastro. Você pode se inscrever de novo quando quiser.
```

Se não houver resposta após as três tentativas, o sistema arquiva automaticamente o cadastro.

---

## Controle da Equipe

A equipe mantém controle sobre pontos críticos do processo:

**Agenda de entrevistas:**
- Define quais horários ficam disponíveis
- Pode ajustar a agenda conforme disponibilidade
- Sistema só oferece horários que foram configurados

**Candidatos com score baixo:**
- Revisa manualmente currículos com score abaixo de 80%
- Decide se convoca ou rejeita
- Tem acesso ao score calculado pela IA para auxiliar na decisão

**Resultado das entrevistas:**
- Conduz a entrevista presencialmente ou remotamente
- Registra se aprovou, reprovou ou se houve falta
- Sistema age automaticamente após o registro

**Configuração de mensagens:**
- Pode personalizar os textos enviados aos candidatos
- Define instruções específicas para entrevistas presenciais ou remotas
- Ajusta tom e conteúdo das comunicações

---

## Fluxo Completo Resumido

```
1. Candidato preenche formulário no site
2. Sistema confirma recebimento via WhatsApp (menos de 5min)
3. IA valida dados e solicita correções se necessário
4. IA calcula score de confiança (0-100%)
5. Score ≥80%: convoca automaticamente
   Score <80%: equipe revisa e decide
6. IA oferece 3 horários disponíveis
7. Candidato escolhe horário
8. Sistema envia confirmação com instruções
9. Sistema envia 4 lembretes automáticos
10. Equipe conduz entrevista e registra resultado
11. Sistema notifica candidato do resultado
12. Se não compareceu: 3 tentativas de reagendamento
```
