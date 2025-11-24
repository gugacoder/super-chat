---
module: treinamentos
type: requirements
category: educacao
domain: treinamentos
tags:
  - treinamentos
  - cursos
  - formacao
  - capacitacao
  - guardioes
  - franqueados
created_at: 2025-10-24
modified_at: 2025-11-18
---

# Requisitos - Módulo Treinamentos

> **Documento de Engenharia Reversa - Padrão OSD (O Sistema Deve)**
> **Módulo**: Treinamentos
> **Data**: 2025-10-24
> **Sistema**: PrimeCare - Cia Cuidadores

---

## Gestão de Treinamentos

### Cadastro de Treinamentos

- RF335: Validar Campos Obrigatórios do Treinamento: O sistema deve exigir preenchimento dos campos: tenant_id, local e endereço.

- RF336: Registrar Local do Treinamento: O sistema deve permitir registro do local onde será realizado o treinamento.

- RF337: Registrar Endereço Completo: O sistema deve exigir registro do endereço completo do local de treinamento.

- RF338: Adicionar Informações Complementares: O sistema deve permitir adicionar informações adicionais sobre o treinamento.

- RF339: Aplicar Multi-tenancy: O sistema deve associar automaticamente o treinamento ao tenant_id do usuário.

## Módulos de Treinamento

### Gestão de Módulos

- RF340: Criar Módulo de Treinamento: O sistema deve permitir criar módulos de treinamento com nome e descrição.

- RF341: Validar Nome do Módulo: O sistema deve exigir nome do módulo com máximo de 255 caracteres.

- RF342: Adicionar Descrição do Módulo: O sistema deve permitir adicionar descrição detalhada do conteúdo do módulo.

- RF343: Listar Módulos Disponíveis: O sistema deve exibir lista de todos os módulos de treinamento cadastrados.

- RF344: Editar Módulo: O sistema deve permitir edição de módulos existentes.

- RF345: Excluir Módulo: O sistema deve permitir exclusão de módulos não vinculados a treinamentos ativos.

## Treinamentos para Franqueados

### Gestão Específica

- RF346: Criar Treinamento para Franqueado: O sistema deve permitir criar treinamentos específicos para franqueados.

- RF347: Listar Treinamentos de Franqueados: O sistema deve exibir lista de treinamentos disponíveis para franqueados.

- RF348: Associar Módulos ao Treinamento: O sistema deve permitir associar múltiplos módulos a um treinamento de franqueado.

- RF349: Definir Cronograma: O sistema deve permitir definir cronograma com datas e horários para cada módulo.

- RF350: Registrar Participantes: O sistema deve permitir registro de franqueados participantes.

## Treinamentos para Guardiões

### Gestão Específica

- RF351: Criar Treinamento para Guardião: O sistema deve permitir criar treinamentos específicos para guardiões/cuidadores.

- RF352: Listar Treinamentos de Guardiões: O sistema deve exibir lista de treinamentos disponíveis para guardiões.

- RF353: Definir Pré-requisitos: O sistema deve permitir definir pré-requisitos para participação no treinamento.

- RF354: Controlar Capacidade: O sistema deve permitir definir número máximo de participantes por treinamento.

- RF355: Registrar Presença: O sistema deve permitir registro de presença dos participantes.

## Curso de Formação

### Gestão de Turmas

- RF356: Criar Turma: O sistema deve permitir criar turmas para cursos de formação.

- RF357: Definir Período da Turma: O sistema deve permitir definir data de início e fim da turma.

- RF358: Limitar Vagas: O sistema deve permitir definir número de vagas disponíveis na turma.

- RF359: Listar Turmas: O sistema deve exibir lista de todas as turmas com status (abertas, em andamento, concluídas).

- RF360: Associar Instrutor: O sistema deve permitir associar instrutor responsável pela turma.

### Gestão de Alunos

- RF361: Criar Cadastro de Aluno: O sistema deve permitir cadastrar alunos para os cursos de formação.

- RF362: Matricular Aluno em Turma: O sistema deve permitir matricular alunos em turmas específicas.

- RF363: Listar Alunos: O sistema deve exibir lista de todos os alunos cadastrados com status de matrícula.

- RF364: Registrar Histórico Acadêmico: O sistema deve manter histórico de participação em turmas e cursos.

- RF365: Controlar Status do Aluno: O sistema deve permitir controlar status (ativo, concluído, desistente, reprovado).

## Agendamento de Treinamentos

### Configurações de Agendamento

- RF366: Configurar Agendamento Automático: O sistema deve permitir configurar agendamento automático de treinamentos obrigatórios.

- RF367: Definir Periodicidade: O sistema deve permitir definir periodicidade de treinamentos recorrentes.

- RF368: Notificar Participantes: O sistema deve notificar automaticamente participantes sobre treinamentos agendados.

- RF369: Enviar Lembretes: O sistema deve enviar lembretes antes da data do treinamento.

- RF370: Reagendar Treinamentos: O sistema deve permitir reagendamento com notificação aos participantes.

## Controle de Participação

### Registro e Acompanhamento

- RF371: Registrar Frequência: O sistema deve permitir registro de frequência por módulo/aula.

- RF372: Calcular Percentual de Presença: O sistema deve calcular automaticamente percentual de presença.

- RF373: Registrar Avaliações: O sistema deve permitir registro de notas de avaliações aplicadas.

- RF374: Calcular Média Final: O sistema deve calcular média final considerando pesos configurados.

- RF375: Emitir Certificado: O sistema deve permitir emissão de certificado para alunos aprovados.

## Material Didático

### Gestão de Conteúdo

- RF376: Anexar Material Didático: O sistema deve permitir anexar materiais didáticos aos módulos.

- RF377: Categorizar Materiais: O sistema deve permitir categorizar materiais (apostilas, vídeos, apresentações, exercícios).

- RF378: Controlar Acesso: O sistema deve controlar acesso aos materiais conforme matrícula e progressão.

- RF379: Registrar Downloads: O sistema deve registrar histórico de downloads de materiais pelos alunos.

## Avaliação e Feedback

### Sistema de Avaliação

- RF380: Criar Avaliações: O sistema deve permitir criar avaliações para módulos específicos.

- RF381: Definir Critérios de Aprovação: O sistema deve permitir definir nota mínima para aprovação.

- RF382: Coletar Feedback: O sistema deve permitir coleta de feedback dos participantes sobre o treinamento.

- RF383: Avaliar Instrutores: O sistema deve permitir avaliação dos instrutores pelos alunos.

- RF384: Gerar Relatórios de Desempenho: O sistema deve gerar relatórios de desempenho individual e por turma.

## Integração com RH

### Vinculação com Processos

- RF385: Vincular a Admissão: O sistema deve permitir vincular treinamentos obrigatórios ao processo admissional.

- RF386: Registrar em Ficha Funcional: O sistema deve registrar conclusão de treinamentos na ficha do funcionário.

- RF387: Bloquear Ativação: O sistema deve bloquear ativação de funcionário sem treinamentos obrigatórios concluídos.

- RF388: Programar Reciclagem: O sistema deve programar automaticamente treinamentos de reciclagem conforme política.

## Relatórios e Indicadores

### Analytics de Treinamento

- RF389: Gerar Relatório de Participação: O sistema deve gerar relatórios de participação por período e unidade.

- RF390: Calcular Taxa de Conclusão: O sistema deve calcular taxa de conclusão de treinamentos.

- RF391: Medir Efetividade: O sistema deve medir efetividade através de avaliações pré e pós treinamento.

- RF392: Analisar Custos: O sistema deve permitir análise de custos por treinamento e por participante.

- RF393: Dashboard de Treinamentos: O sistema deve exibir dashboard com indicadores chave de treinamentos.

## Segurança e Auditoria

- RF394: Validar Permissões por Perfil: O sistema deve validar permissões específicas para gestão de treinamentos.

- RF395: Registrar Alterações: O sistema deve manter log de todas as alterações em treinamentos e participações.

- RF396: Arquivar Histórico: O sistema deve arquivar histórico completo de treinamentos realizados.

---

**Total**: 62 requisitos (RF335-RF396)
**Rotas documentadas**: /listar-treinamentos-franqueado, /listar-treinamentos-guardiao, /criar-turma, /listar-turmas, /criar-aluno, /listar-alunos
**Última atualização**: 2025-10-24