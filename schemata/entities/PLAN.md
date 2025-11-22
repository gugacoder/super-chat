# Refatoracao das Entidades

Precisamos aplicar estas melhorias:

1. Mesclar a seção `RN` (Regras de Negócio) na seção `DS` (Descrição Semântica).
  Hoje elas concorrem. Somente `DS` é necessario

2. A primeira linha de `DS` DEVE SEMPRE indicar os nomes dos campos da tabela de forma simples e direta
  - {PREFIXO}: A tabela NOME tem os campos CAMPO1, CAMPO2, CAMPO3...

3. Toda linha DEVE mencionar o nome da tabela:
  - Toda linha de descrição semântica deve mencionar explicitamente "A tabela NOME"
  - Toda linha de sinônimos sobre a tabela deve mencionar "A tabela NOME é sinônimo de"
  - Toda linha de sinônimos sobre campos deve mencionar "O campo CAMPO da tabela NOME é sinônimo de"
  - Toda linha de campos deve mencionar "O campo CAMPO da tabela NOME é"
  - Toda linha de relacionamentos deve mencionar "A tabela NOME se relaciona" ou "A tabela NOME possui"
  - Toda linha de valores possíveis deve mencionar "O campo CAMPO da tabela NOME pode" ou "O campo CAMPO da tabela NOME aceita"
  - Toda linha de regras de negócio deve mencionar "A tabela NOME" no início ou no corpo da frase

4. Tota linha deve começar com "Definição de TIPO:"

  - Para `DS` que define campo deve ser: "Definição de Campo: "
  - Para as demais `DS` deve ser: "Definição de Tabela: "
  - Para `SN` deve ser: "Definição de Sinônimos: "
  - Para `CP` deve ser: "Definição de Campo: "
  - Para `RL` deve ser: "Definição de Relacionamento: "
  - Para `VP` deve ser: "Definição de Valores Possível: "

5. Tabela e campo precisam ser identificados explicitamente como "o campo" e "a tabela"

Exemplo de frase ruim:
- FRS-RL-001: Definição de Relacionamento: A tabela ferias se relaciona com funcionarios através do campo funcionario_id identificando o funcionário em férias

Exemplo de frase ok:
- FRS-RL-001: Definição de Relacionamento: A tabela ferias se relaciona com a tabela funcionarios através do campo funcionario_id identificando o funcionário em férias



## FASE 1

- [x] alimentacaos.entity.md
- [x] alunos.entity.md
- [x] api_logs.entity.md
- [x] assistido_comunicacao.entity.md
- [x] assistidos.entity.md
- [x] avaliacoes_supervisao.entity.md
- [x] caixa_bancos.entity.md
- [x] calendario_escalas.entity.md

## FASE 2

- [x] calendario_escalas_supervisao.entity.md
- [x] candidato_assistido_comunicacaos.entity.md
- [x] candidato_assistido_contatos_emergenciais.entity.md
- [x] candidato_assistidos.entity.md
- [x] candidato_contratantes.entity.md
- [x] centro_de_custo_conta_gerencial.entity.md
- [x] centros_de_custos.entity.md
- [x] centros_de_custos_unidades.entity.md

## FASE 3

- [x] config_conta_gerencial_cobrancas.entity.md
- [x] config_conta_gerencial_extras.entity.md
- [x] config_conta_gerencial_transferencia_unidades.entity.md
- [x] config_conta_gerencial_transferencias.entity.md
- [x] config_conta_salarios.entity.md
- [x] config_contatos_boas_vindas.entity.md
- [x] config_contratos.entity.md
- [x] config_dupla_checagem.entity.md

## FASE 4

- [x] config_exame_admissional.entity.md
- [x] config_treinamento.entity.md
- [x] config_vencimento_extras.entity.md
- [x] configs_dre.entity.md
- [x] configuracoes_mensagens_propostas.entity.md
- [x] contacts.entity.md
- [x] contas_dre.entity.md
- [x] contas_gerenciais.entity.md

## FASE 5

- [x] contas_pagar.entity.md
- [x] contas_receber.entity.md
- [x] contatos_emergenciais_assistidos.entity.md
- [x] contatos_notificacao_contrato.entity.md
- [x] contratantes.entity.md
- [x] contratos.entity.md
- [x] control_whatsapp.entity.md
- [x] counter_whatsapp_messages.entity.md

## FASE 6

- [x] curriculo_candidato.entity.md
- [x] dados_familias.entity.md
- [x] dependentes.entity.md
- [x] diagnosticos.entity.md
- [x] documento_assistidos.entity.md
- [x] documentos_admissao.entity.md
- [x] documentos_candidato_assistidos.entity.md
- [x] documentos_funcionario.entity.md

## FASE 7

- [x] documentos_funcionario_solicitado.entity.md
- [x] entrevista_candidato.entity.md
- [x] error_logs.entity.md
- [x] evolucao_guardiao_assistidos.entity.md
- [x] evolucao_supervisor_assistidos.entity.md
- [x] failed_jobs.entity.md
- [x] feedbacks.entity.md
- [x] feriados.entity.md

## FASE 8

- [x] ferias.entity.md
- [x] folders.entity.md
- [x] folha_importacao_itens.entity.md
- [x] folha_importacoes.entity.md
- [x] folha_pontos.entity.md
- [x] fornecedores.entity.md
- [x] fornecedores_unidades.entity.md
- [x] funcionarios.entity.md

## FASE 9

- [x] funcionarios_unidades.entity.md
- [x] funcoes.entity.md
- [x] grupos_dre.entity.md
- [x] guardioes_assistidos.entity.md
- [x] guias.entity.md
- [x] higienes.entity.md
- [x] historico_ocorrencias_escala.entity.md
- [x] historico_proposta_servicos.entity.md

## FASE 10

- [x] historico_propostas.entity.md
- [x] imagem_evolucao_assistidos.entity.md
- [x] informacoes_admissionais.entity.md
- [x] insumos.entity.md
- [x] interval_configs.entity.md
- [x] jobs.entity.md
- [x] justificativas.entity.md
- [x] lista_produtos.entity.md

## FASE 11

- [x] medicamentos.entity.md
- [x] mensagens_enviadas_propostas.entity.md
- [x] messages.entity.md
- [x] metodo_pagamentos.entity.md
- [x] migrations.entity.md
- [x] movimentacao_caixa_banco_entre_contas.entity.md
- [x] movimentacaos_caixa_bancos.entity.md
- [x] observacoes.entity.md

## FASE 12

- [x] ocorrencias.entity.md
- [x] ocorrencias_escala.entity.md
- [x] password_resets.entity.md
- [x] permissoes.entity.md
- [x] personal_access_tokens.entity.md
- [x] phone_numbers.entity.md
- [x] pontos.entity.md
- [x] prescricao_dietas.entity.md

## FASE 13

- [x] prescricao_enfermagems.entity.md
- [x] prescricao_medico_horarios.entity.md
- [x] prescricao_medicos.entity.md
- [x] prescrioes_realizadas.entity.md
- [x] processo_admissional.entity.md
- [x] proposta_acoes.entity.md
- [x] proposta_servicos.entity.md
- [x] propostas.entity.md

## FASE 14

- [x] pulse_aggregates.entity.md
- [x] pulse_entries.entity.md
- [x] pulse_values.entity.md
- [x] push_subscriptions.entity.md
- [x] reclamacoes_assistidos.entity.md
- [x] reclamacoes_colegas.entity.md
- [x] recorrencia_contas.entity.md
- [x] residentes.entity.md

## FASE 15

- [x] rotinas.entity.md
- [x] saudes.entity.md
- [x] servicos.entity.md
- [x] sinal_vitals.entity.md
- [x] subgrupos_dre.entity.md
- [x] templates_mensagens_propostas.entity.md
- [x] testes_praticos.entity.md
- [x] tipo_documento_admissao.entity.md

## FASE 16

- [x] tipodocumento_documento.entity.md
- [x] treinamento_modulos.entity.md
- [x] troca_plantaos.entity.md
- [x] turma.entity.md
- [x] turma_aluno.entity.md
- [x] unidades.entity.md
- [x] unidades_users.entity.md
- [x] users.entity.md

## FASE 17

- [x] websockets_statistics_entries.entity.md
- [x] whatsapp_contacts.entity.md
- [x] whatsapp_conversations.entity.md
- [x] whatsapp_messages.entity.md
- [x] whatsapp_webhooks.entity.md
- [x] zapsign_retorno.entity.md