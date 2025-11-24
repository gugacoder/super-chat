---
module: controle-ponto
type: user_stories
domain: gestao_operacional
tags:
  - ponto
  - escalas
  - geolocalizacao
  - justificativas
  - trocas_plantao
  - notificacoes
created_at: 2025-11-18
modified_at: 2025-11-18
---

# User Stories - Módulo Controle de Ponto

## US064: Registrar Ponto de Trabalho

**Como** guardião/cuidador
**Quero** registrar minha entrada, saídas para refeições e saída final
**Para** ter controle correto das minhas horas trabalhadas

### Critérios de Sucesso

- Sistema carrega escala do dia automaticamente
- Exibe dados do assistido e horário do plantão
- Mostra apenas próximo botão na sequência
- Captura geolocalização no momento do registro
- Valida se está no local correto (se configurado)
- Modal de confirmação antes de salvar
- Botões já registrados ficam desabilitados
- Alerta quando plantão está finalizado
- Notifica se não há escala para o dia

### Sequência de Registro

1. **Início do Plantão** - Marca entrada
2. **Início Café Manhã** - Inicia intervalo matinal
3. **Fim Café Manhã** - Retorna do intervalo
4. **Início Almoço** - Inicia pausa de almoço
5. **Fim Almoço** - Retorna do almoço
6. **Início Café Tarde** - Intervalo da tarde
7. **Fim Café Tarde** - Retorna
8. **Início Jantar** - Pausa para jantar
9. **Fim Jantar** - Retorna
10. **Início Lanche Noturno** - Pausa noturna (se aplicável)
11. **Fim Lanche Noturno** - Retorna
12. **Fim do Plantão** - Marca saída

### Validações

- Apenas um registro por tipo de intervalo
- Tempo mínimo entre pontos respeitado
- Registro apenas no dia da escala
- Guardião e assistido devem estar ativos
- Geolocalização obrigatória

---

## US065: Justificar Ausências ou Atrasos

**Como** guardião
**Quero** registrar justificativas para ausências ou atrasos
**Para** manter meu registro regular e evitar descontos

### Critérios de Sucesso

- Formulário de justificativa acessível
- Descrição detalhada do motivo
- Período específico (data/hora início e fim)
- Vinculação automática à escala e assistido
- Envio de notificação ao supervisor
- Status: Pendente, Aprovada, Recusada
- Histórico de justificativas consultável

### Motivos Comuns

- Problema de saúde
- Emergência familiar
- Problema de transporte
- Condições climáticas
- Outros (descrever)

### Fluxo

1. Guardião acessa tela de justificativa
2. Seleciona período a justificar
3. Descreve motivo detalhadamente
4. Envia para análise
5. Supervisor recebe notificação
6. Supervisor aprova ou recusa
7. Guardião é notificado da decisão

---

## US066: Solicitar Troca de Plantão

**Como** guardião
**Quero** trocar meu plantão com outro colega
**Para** resolver imprevistos pessoais mantendo atendimento ao assistido

### Critérios de Sucesso

- Lista de assistidos sob minha responsabilidade
- Lista de outros guardiões elegíveis para troca
- Filtro automático (ativos, com acesso ao assistido)
- Seleção da data específica do plantão
- Notificação automática ao guardião solicitado
- Visualização de solicitações feitas e recebidas
- Aceitar ou recusar solicitações recebidas
- Cancelamento de solicitação pendente
- Atualização automática das escalas após aceitação

### Estados da Solicitação

- **Pendente**: Aguardando resposta
- **Aceita**: Troca confirmada, escalas atualizadas
- **Recusada**: Negada pelo outro guardião
- **Cancelada**: Cancelada pelo solicitante

### Fluxo de Solicitação

1. Guardião A seleciona assistido
2. Sistema carrega outros guardiões daquele assistido
3. Guardião A seleciona data e colega desejado
4. Sistema envia notificação ao Guardião B
5. Guardião B recebe e avalia pedido
6. Guardião B aceita ou recusa
7. Se aceito: sistema troca guardiões nas escalas
8. Ambos recebem confirmação

---

## US067: Gerenciar Solicitações de Troca

**Como** guardião
**Quero** visualizar e responder pedidos de troca de plantão
**Para** ajudar colegas e manter flexibilidade na escala

### Critérios de Sucesso

- Abas separadas: "Solicitações Feitas" e "Solicitações Recebidas"
- Lista com: solicitante, data, assistido, status
- Detalhes completos ao clicar
- Aceitar com um clique
- Recusar com motivo opcional
- Notificação ao solicitante da decisão
- Histórico completo de trocas

### Informações Exibidas

- Nome do guardião solicitante/solicitado
- Assistido envolvido
- Data do plantão
- Horário do plantão
- Status atual
- Data da solicitação
- Motivo (se recusada)

---

## US068: Validar Geolocalização no Ponto

**Como** supervisor
**Quero** que o sistema capture localização ao bater ponto
**Para** garantir que guardião está no local de trabalho

### Critérios de Sucesso

- Captura automática de GPS
- Registro de latitude e longitude
- Comparação com endereço cadastrado (se configurado)
- Alerta se localização divergente
- Permissão do navegador obrigatória
- Registro mesmo offline (sincroniza depois)
- Visualização em mapa nos relatórios

### Configuração

- Por assistido: raio de tolerância
- Por guardião: checar ou não localização
- Flexibilidade para casos especiais
- Log de todas as localizações

---

## US069: Receber Notificações de Ponto

**Como** guardião
**Quero** receber lembretes para registrar meu ponto
**Para** não esquecer e manter meu registro em dia

### Critérios de Sucesso

- Lembrete ao iniciar plantão (horário programado)
- Lembrete ao finalizar plantão
- Push notification no celular
- Notificação no WhatsApp (se configurado)
- Configurável por guardião
- Snooze de lembretes

### Tipos de Notificação

- **Início de Plantão**: X minutos antes do horário
- **Fim de Plantão**: No horário previsto
- **Ponto Pendente**: Se esqueceu de registrar
- **Troca Recebida**: Alerta de nova solicitação
- **Troca Respondida**: Confirmação da decisão
- **Justificativa**: Status da aprovação

---

## US070: Monitorar Pontos da Equipe

**Como** supervisor ou RH
**Quero** acompanhar registro de pontos dos guardiões
**Para** identificar problemas e garantir conformidade

### Critérios de Sucesso

- Dashboard com status de pontos do dia
- Filtros por unidade, assistido, guardião
- Identificação de pontos pendentes
- Relatório de pontos não registrados
- Relatório de justificativas pendentes
- Alertas de irregularidades
- Exportação de dados

### Indicadores

- Guardiões com ponto em dia
- Pontos pendentes de assinatura
- Justificativas aguardando aprovação
- Taxa de pontualidade por guardião
- Trocas de plantão do período
- Horas extras registradas