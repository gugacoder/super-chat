---
module: funcionarios
type: user_stories
domain: gestao_pessoas
tags:
  - funcionarios
  - rh
  - cadastro_completo
  - dependentes
  - documentos
  - avaliacao_desempenho
  - ferias
  - folha_ponto
created_at: 2025-10-24
modified_at: 2025-11-18
---

# User Stories - Módulo Funcionários

> **Documento de Engenharia Reversa**
> **Módulo**: Funcionários
> **Data**: 2025-10-24
> **Sistema**: PrimeCare - Cia Cuidadores

---

## US026: Cadastrar Funcionário Completo

**Como** profissional de RH
**Quero** cadastrar um novo funcionário com todas as informações necessárias
**Para** ter registro completo para gestão de pessoas e folha de pagamento

### Critérios de Sucesso
- Sistema exige dados pessoais obrigatórios completos
- Valida CPF com formato específico (14 caracteres)
- Permite upload de foto do funcionário
- Calcula idade automaticamente
- Registra informações financeiras e bancárias
- Permite cadastro de múltiplos dependentes
- Anexa documentos necessários
- Associa a função e escala de trabalho
- Aplica multi-tenancy automático

### Campos Identificados

**Dados Pessoais (*obrigatórios)**:
- Nome* (máx 60 caracteres)
- Email* (máx 60 caracteres)
- CPF* (14 caracteres com formatação)
- RG*
- Data de Nascimento*
- Idade (calculada)
- Sexo*
- Estado Civil*
- Foto (upload)
- Telefone Celular (máx 15 caracteres)

**Endereço**:
- CEP*
- Logradouro* (máx 100 caracteres)
- Número
- Bairro* (máx 30 caracteres)
- Cidade* (máx 35 caracteres)
- Estado* (2 caracteres)
- Complemento (máx 45 caracteres)

**Formação e Competências**:
- Formação* (nível acadêmico)
- Outros Cursos (máx 60 caracteres)
- Competências Técnicas (máx 60 caracteres)
- Tem Curso Cia (sim/não)

**Dados Financeiros**:
- Salário*
- Forma de Pagamento
- Agência
- Número da Conta
- Dia de Pagamento
- Tipo de Chave PIX
- Chave PIX
- Prêmio/Bonificação

**Dados Administrativos**:
- Função* (dropdown)
- Data de Admissão*
- Matrícula
- Escala de Trabalho* (máx 60 caracteres)
- Indicação (máx 50 caracteres)
- Contrato
- Contrato Assinado (sim/não)
- Checar Localização (sim/não)
- Status (ativo/inativo)
- Tenant ID* (automático)

### Rotas
- `/criar-funcionario` - Cadastro
- `/listar-funcionarios` - Listagem

---

## US027: Gerenciar Dependentes do Funcionário

**Como** profissional de RH
**Quero** cadastrar e gerenciar dependentes dos funcionários
**Para** controle de benefícios e informações para emergências

### Critérios de Sucesso
- Permite adicionar múltiplos dependentes
- Registra nome, telefone e grau de parentesco
- Valida campos obrigatórios para cada dependente
- Associa automaticamente ao funcionário
- Permite editar e remover dependentes
- Mantém histórico de dependentes

### Campos do Dependente
- Nome*
- Número de Celular*
- Grau de Parentesco* (dropdown)
- Funcionário ID (automático)
- Tenant ID (automático)

---

## US028: Anexar Documentos do Funcionário

**Como** profissional de RH
**Quero** anexar e gerenciar documentos do funcionário
**Para** manter arquivo digital completo e organizado

### Critérios de Sucesso
- Permite upload de múltiplos documentos
- Categoriza documentos por tipo
- Armazena caminho e nome do arquivo
- Permite visualizar documentos anexados
- Permite download de documentos
- Registra data de upload
- Mantém versionamento de documentos

### Tipos de Documentos
- RG e CPF
- Comprovante de Residência
- Carteira de Trabalho
- Certificados e Diplomas
- Exames Admissionais
- Contrato de Trabalho
- Folha de Ponto
- Outros documentos

---

## US029: Registrar Ocorrências e Feedbacks

**Como** gestor ou supervisor
**Quero** registrar ocorrências e feedbacks sobre funcionários
**Para** documentar desempenho e situações relevantes

### Critérios de Sucesso
- Permite registrar diferentes tipos de ocorrências
- Registra feedbacks positivos e negativos
- Mantém histórico cronológico completo
- Associa data e responsável pelo registro
- Permite categorização de ocorrências
- Suporta anexo de documentos comprobatórios
- Visível apenas para perfis autorizados

### Tipos de Registros
**Ocorrências**:
- Advertências
- Suspensões
- Atrasos
- Faltas
- Acidentes
- Incidentes

**Feedbacks**:
- Avaliação de desempenho
- Elogios
- Pontos de melhoria
- Metas alcançadas
- Desenvolvimento profissional

---

## US030: Gerenciar Férias e Folha de Ponto

**Como** profissional de RH ou financeiro
**Quero** gerenciar férias e folhas de ponto dos funcionários
**Para** controle de ausências e processamento de pagamento

### Critérios de Sucesso
- Registra períodos de férias programadas e realizadas
- Gera folha de ponto mensal automaticamente
- Permite assinatura digital da folha de ponto
- Armazena arquivo PDF da folha assinada
- Mantém histórico de todas as folhas
- Integra com sistema de pagamento
- Calcula dias trabalhados e ausências

### Informações da Folha de Ponto
- Mês de referência
- Nome do arquivo
- Caminho do arquivo
- Status de assinatura (assinada/pendente)
- Token de acesso
- Data de geração
- Link para documento

---

## US031: Registrar Processo de Demissão

**Como** profissional de RH
**Quero** registrar informações de demissão de funcionários
**Para** documentar desligamentos e manter histórico

### Critérios de Sucesso
- Registra data e motivo da demissão
- Documenta tipo de demissão (com/sem justa causa)
- Anexa documentos de rescisão
- Calcula verbas rescisórias
- Muda status para inativo automaticamente
- Mantém histórico para possível recontratação
- Bloqueia acesso aos sistemas
- Notifica departamentos relevantes

### Informações de Demissão
- Data da demissão
- Tipo de demissão
- Motivo
- Aviso prévio
- Documentos de rescisão
- Cálculos rescisórios
- Devoluções pendentes
- Observações

---

## US032: Avaliar Desempenho do Funcionário

**Como** supervisor ou coordenador
**Quero** registrar avaliações de desempenho dos funcionários
**Para** acompanhar evolução e tomar decisões de gestão

### Critérios de Sucesso
- Permite avaliações periódicas estruturadas
- Registra avaliações de supervisão
- Documenta reclamações de assistidos
- Documenta reclamações de colegas
- Mantém histórico completo de avaliações
- Gera relatórios de desempenho
- Suporta planos de ação

### Componentes da Avaliação
- Competências técnicas
- Competências comportamentais
- Assiduidade e pontualidade
- Relacionamento interpessoal
- Qualidade do trabalho
- Cumprimento de metas
- Pontos fortes
- Pontos de melhoria
- Plano de desenvolvimento

---

**Total**: 7 user stories (US026-US032)
**Rotas documentadas**: /criar-funcionario, /listar-funcionarios, /visualizar-funcionario/:id
**Última atualização**: 2025-10-24