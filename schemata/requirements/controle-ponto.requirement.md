---
module: controle-ponto
type: requirements
category: operacional
domain: recursos-humanos
tags:
  - ponto
  - geolocalizacao
  - trocas
  - justificativas
  - guardioes
created_at: 2025-10-24
modified_at: 2025-11-18
---

# Requisitos - Módulo Controle de Ponto

## Bater Ponto do Guardião

- RF608: Carregar Escala do Dia: O sistema deve buscar escala ativa do guardião para o dia atual.
- RF609: Validar Escala Ativa: O sistema deve verificar se existe escala programada antes de permitir registro.
- RF610: Exibir Dados da Escala: O sistema deve mostrar assistido, horário e tipo de plantão.
- RF611: Identificar Intervalos: O sistema deve determinar qual ponto deve ser registrado (início/fim plantão, refeições).
- RF612: Registrar Início de Plantão: O sistema deve permitir marcar entrada no plantão.
- RF613: Registrar Intervalos de Refeição: O sistema deve registrar início e fim de café, almoço, jantar e lanche noturno.
- RF614: Registrar Fim de Plantão: O sistema deve permitir marcar saída do plantão.
- RF615: Capturar Geolocalização: O sistema deve capturar latitude e longitude no momento do registro.
- RF616: Validar Localização: O sistema deve verificar se guardião está no local correto (se configurado).
- RF617: Exibir Botões Progressivos: O sistema deve mostrar apenas o próximo botão disponível na sequência.
- RF618: Desabilitar Botões Anteriores: O sistema deve desabilitar botões de intervalos já registrados.
- RF619: Confirmar Registro: O sistema deve exibir modal de confirmação antes de salvar.
- RF620: Registrar Timestamp: O sistema deve salvar data e hora exata do registro.
- RF621: Atualizar Interface: O sistema deve atualizar botões após cada registro.
- RF622: Alertar Plantão Finalizado: O sistema deve notificar quando todos os pontos foram registrados.
- RF623: Alertar Sem Escala: O sistema deve informar guardião quando não há escala para o dia.

## Justificativas de Ponto

- RF624: Solicitar Justificativa: O sistema deve permitir guardião justificar ausência ou atraso.
- RF625: Registrar Motivo: O sistema deve exigir descrição detalhada da justificativa.
- RF626: Vincular a Escala: O sistema deve associar justificativa à escala e assistido específicos.
- RF627: Registrar Período: O sistema deve capturar data/hora início e fim do período justificado.
- RF628: Enviar para Aprovação: O sistema deve notificar supervisor sobre justificativa pendente.
- RF629: Aprovar/Reprovar: O sistema deve permitir que supervisor avalie a justificativa.
- RF630: Histórico de Justificativas: O sistema deve manter log de todas as justificativas.

## Troca de Plantão

- RF631: Listar Assistidos do Guardião: O sistema deve carregar assistidos sob responsabilidade do guardião.
- RF632: Carregar Guardiões Elegíveis: O sistema deve buscar outros guardiões ativos do mesmo assistido.
- RF633: Filtrar Guardiões: O sistema deve excluir o próprio solicitante e guardiões inativos.
- RF634: Solicitar Troca: O sistema deve permitir guardião solicitar troca de plantão específico.
- RF635: Definir Data: O sistema deve exigir seleção da data do plantão a ser trocado.
- RF636: Enviar Notificação: O sistema deve notificar guardião solicitado via WhatsApp/Push.
- RF637: Visualizar Solicitações Feitas: O sistema deve listar trocas solicitadas pelo usuário.
- RF638: Visualizar Solicitações Recebidas: O sistema deve listar pedidos de troca recebidos.
- RF639: Aceitar Troca: O sistema deve permitir guardião aceitar pedido de troca.
- RF640: Recusar Troca: O sistema deve permitir recusar com motivo opcional.
- RF641: Atualizar Escala: O sistema deve trocar guardiões nas escalas após aprovação.
- RF642: Cancelar Solicitação: O sistema deve permitir cancelar troca antes da aceitação.
- RF643: Histórico de Trocas: O sistema deve manter registro de todas as trocas realizadas.
- RF644: Status de Solicitação: O sistema deve controlar status: Pendente, Aceita, Recusada, Cancelada.

## Tipos de Intervalo

- RF645: Início de Plantão: O sistema deve registrar entrada do guardião no local.
- RF646: Café da Manhã: O sistema deve registrar início e fim do intervalo matinal.
- RF647: Almoço: O sistema deve registrar início e fim da pausa de almoço.
- RF648: Café da Tarde: O sistema deve registrar intervalo da tarde.
- RF649: Jantar: O sistema deve registrar início e fim do intervalo de jantar.
- RF650: Lanche Noturno: O sistema deve registrar pausa noturna.
- RF651: Fim de Plantão: O sistema deve registrar saída do guardião.
- RF652: Sequência Obrigatória: O sistema deve respeitar ordem lógica dos intervalos.

## Validações de Negócio

- RF653: Validar Um Ponto por Intervalo: O sistema deve permitir apenas um registro por tipo de intervalo.
- RF654: Validar Horário Mínimo: O sistema deve verificar se passou tempo mínimo desde último ponto.
- RF655: Validar Horário Máximo: O sistema deve alertar se passou muito tempo sem registrar ponto.
- RF656: Validar Dia da Escala: O sistema deve permitir registro apenas no dia programado.
- RF657: Validar Guardião Ativo: O sistema deve bloquear registro de guardiões inativos.
- RF658: Validar Assistido Ativo: O sistema deve verificar se assistido continua ativo.

## Controle de Acesso

- RF659: Acesso de Guardião: O sistema deve permitir acesso ao controle de ponto apenas para perfil 3 (Guardião).
- RF660: Filtrar Por Funcionário: O sistema deve exibir apenas escalas do guardião logado.
- RF661: Restringir Edição: O sistema deve impedir edição manual de pontos pelo guardião.
- RF662: Auditoria de Registros: O sistema deve registrar IP, device e geolocalização de cada ponto.

## Notificações

- RF663: Notificar Início de Plantão: O sistema deve lembrar guardião de bater ponto ao iniciar.
- RF664: Notificar Fim de Plantão: O sistema deve alertar para registrar saída.
- RF665: Notificar Ponto Pendente: O sistema deve alertar supervisor sobre pontos não registrados.
- RF666: Notificar Troca Pendente: O sistema deve notificar sobre solicitações de troca.
- RF667: Notificar Troca Aceita: O sistema deve confirmar aceitação da troca para ambos.
- RF668: Notificar Justificativa: O sistema deve alertar supervisor sobre justificativas pendentes.

## Relatórios

- RF669: Espelho de Ponto: O sistema deve gerar relatório completo de registros (já documentado em Guardiões).
- RF670: Pontos Não Assinados: O sistema deve identificar folhas pendentes (já documentado em Guardiões).
- RF671: Relatório de Trocas: O sistema deve listar todas as trocas por período.
- RF672: Relatório de Justificativas: O sistema deve consolidar justificativas por guardião/período.