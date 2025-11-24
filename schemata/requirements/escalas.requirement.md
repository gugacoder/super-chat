---
module: escalas
type: requirements
category: operacional
domain: recursos-humanos
tags:
  - escalas
  - plantoes
  - calendario
  - supervisao
  - relatorios
created_at: 2025-10-24
modified_at: 2025-11-18
---

# Requisitos - Módulo Escalas

> **Documento de Engenharia Reversa - Padrão OSD (O Sistema Deve)**
> **Módulo**: Escalas
> **Data**: 2025-10-24
> **Sistema**: PrimeCare - Cia Cuidadores

---

## Gerenciamento de Escalas

- RF157: Criar Escala de Trabalho: O sistema deve permitir criar escalas de trabalho associando funcionário, assistido, data/hora de início e fim.

- RF158: Validar Campos Obrigatórios da Escala: O sistema deve exigir preenchimento dos campos: assistido_id, startDate, endDate, title e tenant_id.

- RF159: Definir Turno da Escala: O sistema deve permitir associar a escala a um turno específico (matutino, vespertino, noturno).

- RF160: Adicionar Descrição à Escala: O sistema deve permitir adicionar descrição opcional com detalhes sobre a escala.

- RF161: Configurar Recorrência: O sistema deve permitir configurar recorrência para escalas repetitivas com exceções específicas.

- RF162: Registrar Ocorrências na Escala: O sistema deve permitir registrar ocorrências especiais através do campo ocorrenciaId.

- RF163: Referenciar Escala Original: O sistema deve permitir referenciar uma escala original através do campo escala_id_referente para substituições ou trocas.

## Escala de Supervisão

- RF164: Criar Escala de Supervisão: O sistema deve permitir criar escalas específicas para supervisores com validações próprias.

- RF165: Validar Supervisor na Escala: O sistema deve validar que o funcionário associado possui perfil de supervisor.

- RF166: Imprimir Escala de Supervisão: O sistema deve permitir gerar versão para impressão da escala de supervisão com formatação apropriada.

## Visualização e Listagem

- RF167: Listar Escalas por Período: O sistema deve exibir lista de escalas filtrada por período (data inicial e final).

- RF168: Filtrar Escalas por Assistido: O sistema deve permitir filtrar escalas por assistido específico.

- RF169: Filtrar Escalas por Funcionário: O sistema deve permitir filtrar escalas por funcionário/guardião específico.

- RF170: Visualizar Escala em Calendário: O sistema deve exibir escalas em formato de calendário visual.

- RF171: Exibir Indicadores de Status: O sistema deve exibir indicadores visuais de status da escala (confirmada, pendente, cancelada).

## Relatórios e Impressão

- RF172: Gerar Relatório de Escalas: O sistema deve gerar relatórios consolidados de escalas por período.

- RF173: Imprimir Escala Individual: O sistema deve permitir imprimir escala individual com todos os detalhes.

- RF174: Gerar Recibo de Extra: O sistema deve gerar recibo de horas extras realizadas na escala.

- RF175: Exportar Escalas: O sistema deve permitir exportar escalas em formato PDF ou Excel.

## Ocorrências e Exceções

- RF176: Registrar Ocorrências na Escala: O sistema deve permitir registrar ocorrências durante a execução da escala.

- RF177: Categorizar Ocorrências: O sistema deve permitir categorizar ocorrências (atraso, falta, substituição, emergência).

- RF178: Justificar Alterações: O sistema deve exigir justificativa para alterações ou cancelamentos de escala.

- RF179: Histórico de Ocorrências: O sistema deve manter histórico completo de todas as ocorrências da escala.

## Segurança e Multi-tenancy

- RF180: Aplicar Multi-tenancy nas Escalas: O sistema deve filtrar automaticamente escalas pelo tenant_id do usuário logado.

- RF181: Validar Permissões de Edição: O sistema deve validar permissões do usuário antes de permitir edição de escalas.

- RF182: Auditoria de Alterações: O sistema deve registrar log de todas as alterações realizadas nas escalas.

---

**Total**: 26 requisitos (RF157-RF182)
**Rotas documentadas**: /escalas, /escala-supervisao, /recibo-extra, /relatorios, /escala, /imprimir-escala-supervisao
**Última atualização**: 2025-10-24