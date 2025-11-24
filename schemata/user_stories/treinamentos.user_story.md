---
module: treinamentos
type: user_stories
domain: educacao
tags:
  - treinamentos
  - capacitacao
  - cursos
  - educacao
  - certificacao
created_at: 2025-10-24
modified_at: 2025-11-18
---

# User Stories - Módulo Treinamentos

> **Documento de Engenharia Reversa**
> **Módulo**: Treinamentos
> **Data**: 2025-10-24
> **Sistema**: PrimeCare - Cia Cuidadores

---

## US041: Criar e Gerenciar Treinamentos para Franqueados

**Como** coordenador de treinamento ou gestor de franquias
**Quero** criar e gerenciar treinamentos específicos para franqueados
**Para** capacitar franqueados nos processos e padrões da empresa

### Critérios de Sucesso
- Sistema permite criar treinamento com local e endereço
- Associa módulos de conteúdo ao treinamento
- Define cronograma com datas e horários
- Registra franqueados participantes
- Controla presença e participação
- Emite certificado de conclusão
- Aplica multi-tenancy automático

### Campos Identificados

**Dados do Treinamento**:
- Local* (onde será realizado)
- Endereço* (endereço completo)
- Informações Adicionais
- Tenant ID* (automático)

**Configuração**:
- Módulos Associados
- Cronograma (datas/horários)
- Capacidade Máxima
- Instrutor Responsável
- Material Didático

### Rotas
- `/criar-treinamento` (franqueado)
- `/listar-treinamentos-franqueado`

---

## US042: Criar e Gerenciar Treinamentos para Guardiões

**Como** coordenador de treinamento ou supervisor
**Quero** criar e gerenciar treinamentos para guardiões/cuidadores
**Para** garantir capacitação técnica adequada da equipe de cuidados

### Critérios de Sucesso
- Sistema permite criar treinamentos técnicos específicos
- Define pré-requisitos para participação
- Limita número de participantes
- Registra frequência por módulo
- Aplica avaliações práticas e teóricas
- Vincula conclusão à habilitação para trabalho
- Programa reciclagens obrigatórias

### Tipos de Treinamento
- Formação Inicial
- Reciclagem Periódica
- Capacitação Específica
- Treinamento de Emergência
- Atualização de Procedimentos

### Conteúdo Típico
- Técnicas de Cuidado
- Primeiros Socorros
- Medicação e Administração
- Higiene e Segurança
- Comunicação com Pacientes
- Ética Profissional

### Rotas
- `/criar-treinamento` (guardião)
- `/listar-treinamentos-guardiao`

---

## US043: Gerenciar Curso de Formação com Turmas

**Como** coordenador pedagógico
**Quero** gerenciar cursos de formação organizados em turmas
**Para** formar novos profissionais de forma estruturada

### Critérios de Sucesso
- Cria turmas com período definido
- Define número de vagas
- Associa instrutor responsável
- Organiza conteúdo em módulos sequenciais
- Controla progressão dos alunos
- Aplica avaliações por módulo
- Calcula média final
- Emite certificado de formação

### Dados da Turma
- Nome/Código da Turma
- Data de Início*
- Data de Término*
- Número de Vagas*
- Instrutor Principal
- Módulos do Curso
- Carga Horária Total
- Status (inscrições abertas/em andamento/concluída)

### Rotas
- `/criar-turma`
- `/listar-turmas`

---

## US044: Matricular e Gerenciar Alunos

**Como** secretário acadêmico ou coordenador
**Quero** matricular e gerenciar alunos nos cursos
**Para** controlar participação e desempenho acadêmico

### Critérios de Sucesso
- Cadastra dados completos do aluno
- Matricula em turma específica
- Valida vagas disponíveis
- Registra frequência por aula
- Registra notas de avaliações
- Calcula percentual de presença
- Acompanha progressão no curso
- Mantém histórico acadêmico

### Dados do Aluno
**Pessoais**:
- Nome Completo*
- CPF*
- Data de Nascimento
- Telefone
- Email
- Endereço

**Acadêmicos**:
- Número de Matrícula
- Turma*
- Data de Matrícula
- Status (ativo/concluído/desistente/reprovado)
- Percentual de Presença
- Média Final
- Histórico de Turmas

### Rotas
- `/criar-aluno`
- `/listar-alunos`

---

## US045: Gerenciar Módulos de Treinamento

**Como** coordenador pedagógico
**Quero** criar e gerenciar módulos reutilizáveis de treinamento
**Para** padronizar conteúdo e facilitar montagem de novos cursos

### Critérios de Sucesso
- Cria módulos com nome e descrição
- Define carga horária por módulo
- Organiza conteúdo programático
- Anexa material didático
- Define pré-requisitos
- Especifica competências desenvolvidas
- Permite reutilização em múltiplos treinamentos

### Estrutura do Módulo
- Nome* (máx 255 caracteres)
- Descrição Detalhada
- Objetivos de Aprendizagem
- Conteúdo Programático
- Metodologia
- Recursos Necessários
- Carga Horária
- Bibliografia
- Material de Apoio

---

## US046: Controlar Frequência e Avaliações

**Como** instrutor ou coordenador
**Quero** registrar frequência e aplicar avaliações
**Para** acompanhar desempenho e aprovar participantes

### Critérios de Sucesso
- Registra presença por aula/módulo
- Calcula percentual de frequência automático
- Define frequência mínima para aprovação
- Cria avaliações teóricas e práticas
- Define peso de cada avaliação
- Calcula média ponderada
- Registra recuperação quando aplicável
- Gera boletim de desempenho

### Controles
- Lista de Presença Digital
- Registro de Horário (entrada/saída)
- Justificativas de Falta
- Notas por Avaliação
- Média Parcial e Final
- Status de Aprovação
- Necessidade de Recuperação

---

## US047: Configurar Treinamentos Obrigatórios

**Como** gestor de RH
**Quero** configurar treinamentos obrigatórios por função
**Para** garantir conformidade e capacitação mínima

### Critérios de Sucesso
- Define treinamentos obrigatórios por função
- Vincula a processo admissional
- Bloqueia ativação sem treinamentos concluídos
- Programa reciclagens periódicas
- Notifica vencimento de certificações
- Gera relatórios de conformidade
- Integra com ficha funcional

### Configurações
- Função/Cargo
- Treinamentos Obrigatórios
- Prazo para Conclusão
- Validade da Certificação
- Periodicidade de Reciclagem
- Consequências do Não Cumprimento
- Exceções Permitidas

---

## US048: Visualizar Indicadores de Treinamento

**Como** gestor ou diretor
**Quero** visualizar dashboard com indicadores de treinamento
**Para** monitorar investimento em capacitação e resultados

### Critérios de Sucesso
- Exibe total de treinamentos realizados
- Mostra número de participantes capacitados
- Calcula horas de treinamento per capita
- Mede taxa de conclusão
- Avalia satisfação dos participantes
- Calcula ROI de treinamentos
- Compara períodos e metas
- Identifica gaps de capacitação

### Indicadores Principais
- Treinamentos Realizados
- Participantes Treinados
- Taxa de Conclusão
- Média de Satisfação
- Custo por Participante
- Horas de Capacitação
- Certificações Válidas
- Reciclagens Pendentes
- Efetividade (pré vs pós)

---

**Total**: 8 user stories (US041-US048)
**Rotas documentadas**: 6 rotas principais + configurações
**Última atualização**: 2025-10-24