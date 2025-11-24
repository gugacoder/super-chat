---
module: guardioes
type: user_stories
domain: gestao_operacional
tags:
  - guardioes
  - cuidadores
  - cadastro_completo
  - documentos
  - ocorrencias
  - relatorios
  - contrato_digital
created_at: 2025-11-18
modified_at: 2025-11-18
---

# User Stories - Módulo Guardiões (Funcionários)

## US030: Cadastrar Novo Guardião

**Como** coordenador ou supervisor
**Quero** cadastrar um novo guardião/cuidador no sistema
**Para** ter o profissional disponível para alocação em escalas e atendimento aos assistidos

### Critérios de Sucesso

- Sistema permite cadastro completo com 13 abas de informações
- Importação automática de dados de currículos ou teste prático via CPF
- Upload de foto do funcionário
- Validação de CPF único no sistema
- Cálculo automático de idade baseado na data de nascimento
- Consulta automática de CEP para preenchimento de endereço
- Múltiplas referências pessoais podem ser adicionadas
- Documentos e recibos podem ser anexados
- Contrato pode ser gerado e assinado digitalmente via Zapsign
- Opção de criar usuário do sistema junto com cadastro
- Apenas funções com "Guardião" no nome aparecem no dropdown

### Fluxo Principal

1. Usuário acessa tela de criar guardião
2. Sistema exibe formulário com múltiplas abas
3. Usuário pode importar dados via CPF de currículo ou teste prático
4. Usuário preenche dados pessoais obrigatórios
5. Usuário navega pelas abas preenchendo informações
6. Sistema valida CEP e preenche endereço automaticamente
7. Usuário seleciona função de guardião
8. Usuário configura dados de remuneração
9. Usuário define data de admissão
10. Usuário anexa documentos necessários
11. Usuário pode gerar contrato e solicitar assinatura
12. Usuário salva o cadastro
13. Sistema cria registro do guardião
14. Opcionalmente cria usuário de acesso ao sistema

---

## US031: Gerenciar Documentação do Guardião

**Como** profissional de RH
**Quero** gerenciar toda documentação do guardião em um só lugar
**Para** manter arquivo digital organizado e acessível de documentos do funcionário

### Critérios de Sucesso

- Upload de múltiplos documentos em PDF, JPG, PNG
- Cada documento pode ter nome personalizado
- Documentos organizados em pasta por CPF
- Upload de recibos e comprovantes separadamente
- Visualização e download de documentos
- Exclusão de documentos antes de salvar
- Histórico de documentos mantido

### Tipos de Documentos

**Documentos Pessoais:**
- RG, CPF, CNH
- Comprovante de residência
- Certidões (nascimento, casamento)
- Título de eleitor
- Carteira de trabalho

**Documentos Profissionais:**
- Diplomas e certificados
- Carteira profissional (COREN, etc)
- Atestados de antecedentes
- Exame admissional

**Recibos:**
- Vale transporte
- Vale alimentação
- Adiantamentos
- Pagamentos extras
- Recibos de uniforme

---

## US032: Registrar Ocorrências e Feedbacks

**Como** supervisor ou coordenador
**Quero** registrar feedbacks, reclamações e avaliações sobre o guardião
**Para** manter histórico de desempenho e ocorrências para gestão de pessoas

### Critérios de Sucesso

- Múltiplos feedbacks podem ser adicionados com data e tipo (positivo/negativo)
- Reclamações de assistidos podem ser registradas
- Reclamações de colegas podem ser registradas
- Avaliações da supervisão com nota de 0 a 10
- Cada registro mantém autor e data
- Histórico completo disponível para consulta
- Abas só aparecem se há assistidos/funcionários cadastrados

### Tipos de Registros

**Feedbacks:**
- Data do feedback
- Tipo (positivo/negativo)
- Descrição detalhada
- Autor registrado automaticamente

**Reclamações de Assistidos:**
- Assistido reclamante (dropdown)
- Data da ocorrência
- Descrição da reclamação
- Providências tomadas

**Reclamações de Colegas:**
- Colega reclamante (dropdown)
- Data da ocorrência
- Descrição da situação
- Medidas adotadas

**Avaliações da Supervisão:**
- Data da avaliação
- Nota (0-10)
- Observações detalhadas
- Supervisor avaliador

---

## US033: Listar e Filtrar Guardiões

**Como** coordenador ou supervisor
**Quero** visualizar lista de todos os guardiões cadastrados
**Para** gerenciar equipe, consultar informações e tomar decisões de alocação

### Critérios de Sucesso

- Lista exibe apenas funcionários com função de guardião
- Pesquisa por nome, CPF ou qualquer campo visível
- Filtro por status: ativo, inativo, INSS
- Ordenação em qualquer coluna
- Foto em miniatura na listagem
- Informações resumidas: nome, CPF, função, telefone, status
- Ações rápidas: visualizar, editar
- Exportação para Excel ou PDF
- Paginação para grandes volumes

### Informações na Lista

- Foto (miniatura)
- Nome completo
- CPF formatado
- Função
- Telefone celular
- Status (ícone e cor):
  - Verde: Ativo
  - Vermelho: Inativo
  - Amarelo: INSS
- Botões de ação

---

## US034: Processar Demissão de Guardião

**Como** profissional de RH ou administrador
**Quero** registrar a demissão de um guardião
**Para** formalizar o desligamento e manter histórico trabalhista

### Critérios de Sucesso

- Botão de demissão disponível apenas na edição
- Apenas perfis autorizados podem demitir (Admin e RH)
- Modal de confirmação antes de processar
- Registro de data, motivo e observações
- Status automaticamente alterado para inativo
- Guardião não aparece mais em escalas futuras
- Histórico de demissão mantido
- Botão desabilitado se já está inativo

### Campos da Demissão

- Data da demissão
- Tipo de demissão (dropdown)
- Motivo detalhado
- Observações adicionais
- Usuário que processou
- Timestamp do registro

---

## US035: Importar Dados de Candidato

**Como** profissional de RH
**Quero** importar dados de candidatos aprovados
**Para** agilizar o cadastro sem redigitar informações já coletadas

### Critérios de Sucesso

- Importação via CPF do candidato
- Busca em currículos cadastrados
- Busca em testes práticos aprovados
- Preenchimento automático de campos disponíveis
- Dados podem ser editados após importação
- Sistema avisa se CPF não encontrado
- Mantém vínculo com processo seletivo original

### Fontes de Importação

**De Currículos:**
- Dados pessoais completos
- Endereço
- Contatos
- Formação
- Experiências

**De Teste Prático:**
- Dados básicos
- Resultado da avaliação
- Observações do avaliador
- Data de aprovação

---

## US036: Gerar e Assinar Contrato Digital

**Como** profissional de RH
**Quero** gerar contrato de trabalho e coletar assinatura digital
**Para** formalizar a contratação de forma rápida e sem papel

### Critérios de Sucesso

- Geração de contrato em PDF com dados do guardião
- Template configurável por unidade
- Integração com Zapsign para assinatura
- Envio automático para email do guardião
- Acompanhamento do status de assinatura
- Download do contrato assinado
- Armazenamento vinculado ao cadastro

### Fluxo de Assinatura

1. Usuário clica em "Gerar Contrato"
2. Sistema gera PDF com dados preenchidos
3. Usuário revisa e clica em "Solicitar Assinaturas"
4. Sistema envia para Zapsign
5. Guardião recebe email/SMS com link
6. Guardião assina digitalmente
7. Sistema recebe webhook de conclusão
8. Contrato assinado fica disponível no cadastro

---

## US037: Controlar Status INSS

**Como** supervisor ou RH
**Quero** que o sistema identifique automaticamente guardiões afastados por INSS
**Para** não alocar profissionais afastados em escalas

### Critérios de Sucesso

- Status atualizado automaticamente para INSS (2)
- Baseado em ocorrências tipo INSS com data ativa
- Guardião não aparece disponível para escalas
- Identificação visual diferenciada (cor amarela)
- Retorno automático ao status ativo após fim do afastamento
- Histórico de afastamentos mantido

### Regras de Status

- **Ativo (1)**: Disponível para trabalho
- **INSS (2)**: Afastado temporariamente
- **Inativo (0)**: Demitido ou desligado

A mudança é automática baseada em:
- Ocorrência tipo 13 (INSS)
- Data atual entre data_realizacao e data_retorno
- Volta a ativo quando data_retorno é ultrapassada

---

## US038: Relatório de Evoluções do Guardião

**Como** supervisor ou coordenador
**Quero** gerar relatório de evoluções registradas pelos guardiões
**Para** acompanhar a qualidade do atendimento e registros dos cuidados prestados

### Critérios de Sucesso

- Seleção obrigatória de período (data inicial e final)
- Filtro opcional por guardião específico
- Filtro opcional por assistido
- Carrega apenas assistidos da unidade e relacionadas
- Relatório gerado em PDF
- Link de download aberto automaticamente
- Mensagem de sucesso exibida

### Filtros Disponíveis

- **Período**: Data inicial e final (obrigatório)
- **Funcionário**: Dropdown com todos guardiões ativos
- **Assistido**: Dropdown com assistidos da unidade
- **Unidade**: Automática baseada no usuário

---

## US039: Relatório de Pontos Não Assinados

**Como** profissional de RH
**Quero** identificar folhas de ponto pendentes de assinatura
**Para** cobrar assinatura digital e garantir conformidade trabalhista

### Critérios de Sucesso

- Seleção de mês/ano no formato MM/YYYY
- Data atual como padrão
- Identifica todos os pontos não assinados do período
- Lista guardiões com pendências
- Relatório em PDF
- Download automático ao gerar

### Informações no Relatório

- Mês/Ano de referência
- Lista de guardiões com ponto pendente
- Quantidade de dias sem assinatura
- Data limite para assinatura

---

## US040: Relatório de Guardiões por Status

**Como** gestor ou RH
**Quero** listar guardiões por status (ativo/inativo/INSS)
**Para** ter visão geral do quadro de funcionários e disponibilidade

### Critérios de Sucesso

- Filtro por status: Ativo (1), Inativo (0), INSS (2)
- Filtro opcional por bairro
- Status ativo como padrão
- Possibilidade de buscar até 4 nomes (feature futura)
- Lista completa com dados dos guardiões
- Exportação em PDF

### Dados no Relatório

- Nome completo
- CPF
- Função
- Telefone
- Bairro
- Status atual
- Data de admissão
- Data de demissão (se aplicável)

---

## US041: Espelho de Ponto Detalhado

**Como** RH ou supervisor
**Quero** visualizar espelho de ponto completo dos guardiões
**Para** conferir registros de entrada/saída e calcular horas trabalhadas

### Critérios de Sucesso

- Seleção de mês/ano obrigatória
- Seleção múltipla de funcionários
- Opção "Selecionar Todos"
- Filtro opcional por assistido
- Dois tipos: analítico (detalhado) ou sintético (resumido)
- Filtro prévio por status do funcionário
- Apenas guardiões (eh_guardiao = 1) aparecem
- PDF com registros detalhados

### Tipos de Relatório

**Analítico:**
- Todos os registros de ponto
- Horários de entrada e saída
- Intervalos
- Horas extras
- Faltas e atrasos
- Observações

**Sintético:**
- Resumo de horas trabalhadas
- Total de horas extras
- Total de faltas
- Resumo por funcionário