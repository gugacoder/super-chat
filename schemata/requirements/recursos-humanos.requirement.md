---
module: recursos-humanos
type: requirements
category: recursos-humanos
domain: rh
tags:
  - recursos-humanos
  - curriculos
  - recrutamento
  - selecao
  - admissao
  - teste-pratico
  - entrevista
created_at: 2025-10-24
modified_at: 2025-11-18
---

# Requisitos - Módulo Recursos Humanos

> **Documento de Engenharia Reversa - Padrão OSD (O Sistema Deve)**
> **Módulo**: Recursos Humanos
> **Data**: 2025-10-24
> **Sistema**: PrimeCare - Cia Cuidadores

---

## Estoque de Talentos - Currículos

### Cadastro de Currículos

- RF270: Validar Campos Obrigatórios do Currículo: O sistema deve exigir preenchimento dos campos: tenant_id, nome, data_nascimento, tem_filhos, estado_civil, telefone, CEP, endereço, cidade, bairro, estado, esta_trabalhando, disponibilidade_horario, disponibilidade_inicio, tem_curso, tem_curso_cia, ler_escrever, aptidao_prontuario, tem_experiencia_cuidando, vinculo_clt e CPF.

- RF271: Validar CPF e RG Únicos: O sistema deve validar que CPF e RG sejam únicos no banco de candidatos.

- RF272: Upload de Foto do Candidato: O sistema deve permitir upload de foto do candidato (formatos: jpeg, png, jpg, webp, máximo 5MB).

- RF273: Registrar Dados Familiares: O sistema deve permitir registro de nome da mãe, nome do pai, quantidade e idade dos filhos.

- RF274: Registrar Situação de Trabalho: O sistema deve registrar se está trabalhando, onde trabalha e horário de trabalho atual.

- RF275: Registrar Disponibilidade: O sistema deve registrar disponibilidade de horário e disponibilidade para início imediato.

### Competências Técnicas em Saúde

- RF276: Registrar Habilidades Técnicas: O sistema deve permitir registro de habilidades específicas: sonda de alimentação, traqueostomia, cuidados com acamado, banho no leito, aferição de pressão, aplicação de insulina, glicemia capilar, cuidados com Alzheimer.

- RF277: Registrar Formação em Saúde: O sistema deve registrar se possui curso de enfermagem ou outros cursos na área de saúde (sim/não/estudando).

- RF278: Registrar Experiência: O sistema deve registrar se tem experiência cuidando de pessoas.

- RF279: Validar Aptidão para Prontuário: O sistema deve registrar se o candidato tem aptidão para preencher prontuários.

### Gestão de Candidatos

- RF280: Convocar para Teste: O sistema deve permitir convocar candidatos para teste prático, registrando data e hora.

- RF281: Registrar Resultado: O sistema deve permitir registrar se foi aprovado ou reprovado, com tipo e motivo da reprovação.

- RF282: Listar Currículos: O sistema deve exibir lista de todos os currículos cadastrados com filtros e pesquisa.

- RF283: Visualizar Currículo Completo: O sistema deve permitir visualizar todos os detalhes do currículo do candidato.

## Teste Prático

### Aplicação de Teste

- RF284: Registrar Teste Prático: O sistema deve permitir registrar resultado de teste prático vinculado ao currículo do candidato.

- RF285: Validar Permissões para Teste: O sistema deve permitir apenas usuários com perfis autorizados (1, 7, 8, 10, 12) a registrar testes.

- RF286: Avaliar Competências Práticas: O sistema deve permitir avaliação de três competências principais: posicionamento de paciente, troca de fralda e aferição de pressão arterial.

- RF287: Sistema de Pontuação: O sistema deve registrar pontuação de 0 a 5 para cada questão do teste, com 6 questões por competência.

- RF288: Registrar Observações: O sistema deve permitir registro de observações sobre o desempenho do candidato (máximo 5000 caracteres).

- RF289: Versionar Testes: O sistema deve permitir versionamento de testes aplicados ao mesmo candidato.

### Gestão de Testes

- RF290: Listar Candidatos para Teste: O sistema deve exibir lista de candidatos convocados para teste prático.

- RF291: Reprovar Candidato: O sistema deve permitir reprovar candidato no teste prático com justificativa.

- RF292: Histórico de Testes: O sistema deve manter histórico de todos os testes realizados por candidato.

## Entrevista

### Processo de Entrevista

- RF293: Agendar Entrevista: O sistema deve permitir agendamento de entrevistas com candidatos aprovados no teste.

- RF294: Registrar Resultado da Entrevista: O sistema deve permitir registro do resultado da entrevista (aprovado/reprovado).

- RF295: Registrar Observações da Entrevista: O sistema deve permitir registro de observações e feedback da entrevista.

- RF296: Listar Candidatos para Entrevista: O sistema deve exibir lista de candidatos agendados para entrevista.

- RF297: Histórico de Entrevistas: O sistema deve manter histórico de todas as entrevistas realizadas.

## Processo de Admissão

### Gestão Admissional

- RF298: Iniciar Processo Admissional: O sistema deve permitir iniciar processo de admissão para candidatos aprovados.

- RF299: Listar Candidatos em Admissão: O sistema deve exibir lista de candidatos em processo admissional.

- RF300: Rastrear Status Admissional: O sistema deve permitir rastreamento do status de cada etapa do processo admissional.

- RF301: Converter em Funcionário: O sistema deve permitir converter candidato aprovado em funcionário ativo.

## Documentação Admissional

### Documentos de Admissão

- RF302: Criar Tipo de Documento: O sistema deve permitir criar tipos de documentos necessários para admissão.

- RF303: Associar Documentos ao Processo: O sistema deve permitir associar documentos obrigatórios ao processo admissional.

- RF304: Upload de Documentos: O sistema deve permitir upload de documentos do candidato durante admissão.

- RF305: Validar Documentação Completa: O sistema deve validar se todos os documentos obrigatórios foram apresentados.

### Grupos de Documentos

- RF306: Criar Grupos de Documentos: O sistema deve permitir criar grupos de documentos por função ou tipo de contratação.

- RF307: Gerenciar Templates: O sistema deve permitir gerenciar templates de documentos admissionais.

## Configurações RH

### Dupla Checagem

- RF308: Configurar Dupla Checagem: O sistema deve permitir configurar processo de dupla checagem para validações críticas.

- RF309: Registrar Checagens: O sistema deve registrar quem realizou cada checagem e quando.

### Agendamentos

- RF310: Configurar Agendamento de Exames: O sistema deve permitir configurar agendamento automático de exames admissionais.

- RF311: Configurar Agendamento de Treinamento: O sistema deve permitir configurar agendamento de treinamentos obrigatórios.

- RF312: Notificar Agendamentos: O sistema deve notificar candidatos e responsáveis sobre agendamentos.

### WhatsApp RH

- RF313: Integração WhatsApp para RH: O sistema deve permitir comunicação via WhatsApp para processos de RH.

- RF314: Templates de Mensagens RH: O sistema deve permitir criar templates de mensagens para diferentes etapas do processo.

### Alertas e Notificações

- RF315: Configurar Destinatários de Alertas: O sistema deve permitir configurar destinatários para alertas de contratos e admissões.

- RF316: Notificar Eventos Críticos: O sistema deve notificar automaticamente eventos críticos do processo de RH.

## Ponto Digital

### Relatório de Ponto

- RF317: Gerar Relatório de Ponto Digital: O sistema deve gerar relatórios de ponto digital dos funcionários.

- RF318: Validar Marcações: O sistema deve validar marcações de ponto conforme regras configuradas.

- RF319: Exportar Relatórios: O sistema deve permitir exportação de relatórios em diferentes formatos.

### Gerenciamento de Intervalos

- RF320: Configurar Intervalos: O sistema deve permitir configurar regras de intervalos por função ou escala.

- RF321: Gerenciar Exceções: O sistema deve permitir gerenciar exceções de intervalo.

- RF322: Calcular Horas Trabalhadas: O sistema deve calcular automaticamente horas trabalhadas considerando intervalos.

## Indicadores e Dashboards

### Dashboard de Performance e Conduta

- RF323: Exibir Indicadores de Performance: O sistema deve exibir indicadores de performance individual e por equipe.

- RF324: Analisar Conduta: O sistema deve apresentar análises de conduta baseadas em ocorrências e feedbacks.

- RF325: Gerar Rankings: O sistema deve gerar rankings de desempenho por período.

- RF326: Identificar Tendências: O sistema deve identificar tendências de performance ao longo do tempo.

### Dashboard de Recrutamento, Seleção e Retenção

- RF327: Métricas de Recrutamento: O sistema deve exibir métricas do funil de recrutamento (candidatos, testes, entrevistas, admissões).

- RF328: Taxa de Conversão: O sistema deve calcular taxas de conversão entre cada etapa do processo seletivo.

- RF329: Tempo Médio de Contratação: O sistema deve calcular tempo médio desde candidatura até admissão.

- RF330: Taxa de Retenção: O sistema deve calcular e exibir taxa de retenção de funcionários por período.

- RF331: Análise de Turnover: O sistema deve apresentar análise de turnover com causas e tendências.

## Segurança e Auditoria

- RF332: Aplicar Multi-tenancy RH: O sistema deve aplicar isolamento por tenant_id em todos os processos de RH.

- RF333: Auditoria de Processos: O sistema deve registrar log completo de todas as ações em processos de RH.

- RF334: Validar Permissões por Perfil: O sistema deve validar permissões específicas para cada funcionalidade de RH.

---

**Total**: 65 requisitos (RF270-RF334)
**Rotas documentadas**: 17 rotas do módulo RH
**Última atualização**: 2025-10-24