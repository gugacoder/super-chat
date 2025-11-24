---
module: contratos
type: user_stories
domain: gestao_contratos
tags:
  - contratos
  - prestacao_servicos
  - assinatura_digital
  - zapsign
  - whatsapp
created_at: 2025-11-18
modified_at: 2025-11-18
---

# User Stories - Módulo Contratos

## US017: Criar Contrato de Prestação de Serviço

**Como** gestor administrativo ou coordenador
**Quero** criar um novo contrato de prestação de serviços entre contratante e assistido
**Para** formalizar o acordo de cuidados, definir condições comerciais e gerar documento legal assinado digitalmente

### Critérios de Sucesso

- Sistema exige preenchimento de todos os campos obrigatórios
- Tipo de contrato (Temporário/Recorrente) altera comportamento do campo renovação
- Campo "Dias Usados" tem validação entre 1 e 31
- Para contratos temporários, campo renovação é desabilitado e label muda para "Prazo do Contrato"
- Apenas contratantes e assistidos ativos aparecem nos dropdowns
- Documento PDF é gerado automaticamente após salvar
- Tipo de documento (Padrão vs Doméstico) é escolhido automaticamente baseado no tipo de serviço
- Sistema diferencia unidades Meta (ID 1 e filhas) de outras unidades para envio via WhatsApp
- Apenas contratos da unidade do usuário são acessíveis (multi-tenancy)
- Administradores podem selecionar qualquer unidade ao criar contrato

### Campos Identificados

**Obrigatórios (*):**
- Tipo de Contrato (radio: "Temporário" | "Recorrente")
- Contratante (dropdown: contratantes ativos)
- Assistido (dropdown: assistidos ativos)
- Data de Início (datepicker)
- Data de Renovação (datepicker, apenas se Recorrente)
- Forma de Pagamento (dropdown: 7 opções)
- Tipo de Serviço (dropdown: 8 opções)
- Valor (numérico com máscara R$ 0.000,00)
- Dias Usados no Mês (numérico 1-31, ou "Prazo do Contrato" se Temporário)
- Turno (dropdown: 6 opções)
- Horas de Trabalho (dropdown: 1-24 horas)

**Opcionais:**
- Particularidades Acordadas (textarea autosize, 5-10 linhas)
- Unidade (apenas para role 1 - Administrador)

**Automáticos:**
- Tenant ID (do usuário logado)
- Arquivo Contrato (link gerado após salvar)
- ID do Contrato (UUID)

**Enums - Tipo de Contrato:**
- temporario: "Temporário"
- recorrente: "Recorrente"

**Enums - Forma de Pagamento:**
1. Cartão de Crédito
2. Boleto Bancário
3. Transferência Bancária
4. Débito Automático
6. Cheque
7. PIX
8. Dinheiro

**Enums - Tipo de Serviço:**
1. Assistência ao Idoso
3. Assistência ao Adulto
4. Assistência à Criança
5. Assistência Hospitalar
6. Assistência ao Lar (gera contrato doméstico)
7. Assistência de Supervisor
8. Assistência ao Banho

**Enums - Turno:**
1. Manhã
2. Tarde
3. Noite
4. Manhã e Tarde
5. Tarde e Noite
6. Integral

**Enums - Horas:**
- 1 a 24 (dropdown com "X Horas")

### Regras de Validação

**Front-End:**
- Todos os campos obrigatórios devem estar preenchidos
- Dias usados: mín 1, máx 31
- Se tipo = "temporário": renovacao desabilitado e sem validação
- Se tipo = "recorrente": renovacao obrigatório
- Mensagem de erro lista todos os campos inválidos

**Back-End:**
- tenant_id obrigatório
- contratante_id e assistido_id obrigatórios e devem existir
- data_inicio obrigatória
- renovacao opcional (apenas para recorrentes)
- valor, tipo_pagamento, turno, horas_trabalho, tipo_servico obrigatórios
- tipo obrigatório ("temporario" | "recorrente")

### Rota
`/criar-contrato` (criação)
`/criar-contrato/:id` (edição)
`/criar-contrato/consulta/:id` (visualização)

### Fluxo Completo

1. Usuário preenche formulário
2. Clica em "SALVAR E GERAR"
3. Sistema valida campos obrigatórios
4. Sistema salva contrato no banco
5. Sistema identifica tipo de contrato (padrão vs doméstico) pelo tipo_servico
6. Sistema gera PDF automaticamente
7. Sistema armazena link do PDF no campo arquivo_contrato
8. Sistema redireciona para modo edição com ID do contrato
9. Usuário pode então:
   - Visualizar o contrato gerado (botão VISUALIZAR)
   - Regenerar o contrato (botão GERAR CONTRATO)
   - Solicitar assinaturas digitais (botão SOLICITAR ASSINATURAS)
   - Enviar boas-vindas ao contratante (botão ENVIAR BOAS-VINDAS)

---

## US018: Solicitar Assinaturas Digitais do Contrato

**Como** gestor administrativo
**Quero** solicitar assinaturas digitais do contrato de prestação de serviços
**Para** formalizar o acordo com validade legal e enviar automaticamente os links de assinatura via WhatsApp

### Critérios de Sucesso

- Botão habilitado apenas quando arquivo_contrato existe
- Sistema cria documento no Zapsign com 2 signatários (Unidade e Contratante)
- Sistema posiciona automaticamente 6 rubricas e 1 assinatura para cada parte
- Contratante deve assinar por "assinaturaTela" com foto do documento e CPF
- Sistema registra tokens do documento para rastreamento
- Unidades ID 1 e 8 têm assinatura automática da empresa
- Links de assinatura são enviados automaticamente via WhatsApp
- Unidades Meta (ID 1 e filhas) usam templates do WhatsApp Business API
- Outras unidades usam instância própria de WhatsApp
- Sistema diferencia ambiente dev/prod para testes

### Campos Necessários

**Dados do Contrato:**
- ID do Contrato
- Arquivo Contrato (PDF já gerado)
- Tipo de Serviço
- Tenant ID

**Dados do Contratante:**
- Nome
- Número de Celular

**Dados da Unidade:**
- Razão Social
- CNPJ Empresa

**Configurações:**
- API Token Zapsign (prod/sandbox)
- API Token User (para auto-sign)
- Phone Number ID do usuário (para templates Meta)

### Rota
`/criar-contrato/:id` → Botão "SOLICITAR ASSINATURAS"

### Fluxo Completo

1. Sistema valida que arquivo_contrato existe
2. Sistema busca dados do contrato, contratante e unidade
3. Sistema converte PDF para base64
4. Sistema cria documento no Zapsign com 2 signatários
5. Sistema posiciona 13 rubricas e 2 assinaturas nas páginas do PDF
6. Sistema registra tokens na tabela zapsign_retorno
7. Se unidade é ID 1 ou 8: sistema assina automaticamente pela empresa
8. Sistema identifica se é unidade Meta (ID 1 ou filha)
9. **Se unidade Meta:**
   - Envia template "contrato_prestacao_servico" para contratante
   - Envia template "contrato_curso_unidade" para admin da unidade
10. **Se outra unidade:**
    - Obtém token da instância de WhatsApp
    - Envia mensagem de texto com link para contratante
    - Envia mensagem de texto com link para owner da instância
11. Sistema exibe mensagem de sucesso

### Integrações

**Zapsign API:**
- POST `/api/v1/docs/` - Criar documento
- POST `/api/v1/docs/{token}/place-signatures/` - Posicionar assinaturas
- POST `/api/v1/sign/` - Auto-assinatura por token de usuário

**WhatsApp (Meta Business API):**
- Template: `contrato_prestacao_servico`
  - Parâmetros: nome do contratante, link de assinatura
- Template: `contrato_curso_unidade`
  - Parâmetros: nome do contratante, link de assinatura

**WhatsApp (Instância Própria):**
- API própria de cada unidade
- Mensagens de texto com links incorporados

---

## US019: Enviar Boas-Vindas ao Contratante

**Como** gestor administrativo
**Quero** enviar arquivo de boas-vindas personalizado ao contratante
**Para** dar boas-vindas formais e fornecer informações de contato dos responsáveis

### Critérios de Sucesso

- PDF gerado dinamicamente com dados da configuração de contatos
- PDF inclui imagem de boas-vindas da unidade
- PDF contém nomes e números do comercial e supervisor
- Enviado via template Meta para unidades ID 1 e filhas
- Enviado via instância própria para outras unidades
- Sistema valida existência de configuração antes de enviar
- Sistema valida existência do arquivo de imagem

### Campos Necessários

**Configuração de Boas-Vindas (ConfigContatosBoasVindas):**
- Nome Comercial
- Nome Supervisor
- Número Comercial
- Número Supervisor
- Tenant ID

**Dados do Contratante:**
- ID
- Nome
- Número de Celular

**Arquivo:**
- Imagem de Boas-Vindas (storage/public/boasVindas/boasVindas.*)

### Rota
`/criar-contrato/:id` → Botão "ENVIAR BOAS-VINDAS"

### Fluxo Completo

1. Sistema busca configuração de boas-vindas da unidade
2. Sistema valida que configuração existe
3. Sistema localiza arquivo de imagem de boas-vindas
4. Sistema converte imagem para base64
5. Sistema gera PDF usando view "boas-vindas" com:
   - Imagem da unidade
   - Nome e número do comercial
   - Nome e número do supervisor
6. Sistema identifica se unidade é ID 1 ou filha
7. **Se unidade Meta (ID 1 ou filha):**
   - Salva PDF em storage/public/boasVindas/
   - Envia template "boas_vindas_contratante" via Meta API
   - Parâmetros: nome do contratante, link do documento
8. **Se outra unidade:**
   - Envia PDF via instância de WhatsApp da unidade
   - Mensagem: "Olá {nome}, seja muito bem-vindo(a) à Cia Cuidadores."
9. Sistema exibe mensagem de sucesso

### Template WhatsApp (Meta)

**Nome:** `boas_vindas_contratante`
**Tipo:** Document
**Componentes:**
- Header: documento PDF
- Body: nome do contratante

---

## US020: Listar e Gerenciar Contratos

**Como** gestor administrativo ou coordenador
**Quero** visualizar lista de todos os contratos cadastrados
**Para** consultar, editar ou excluir contratos existentes

### Critérios de Sucesso

- Lista exibe todos os contratos da unidade do usuário (multi-tenancy)
- Colunas exibidas: Nome Contratante, Nome Assistido, Data Início, Valor, Ações
- Pesquisa de texto livre funciona em todas as colunas
- Ordenação crescente/decrescente em qualquer coluna
- Paginação com controle de itens por página
- Botões de ação: Visualizar, Editar, Excluir
- Modo visualização: todos os campos somente leitura
- Modo edição: permite alterar todos os campos do contrato
- Exclusão exige confirmação e faz soft delete
- Contador exibe total de registros encontrados

### Colunas da Listagem

- Nome do Contratante (relacionamento)
- Nome do Assistido (relacionamento)
- Data de Início (formato dd/mm/yyyy)
- Valor (formato monetário)
- Ações (ícones de visualizar, editar, excluir)

### Rota
`/listar-contratos`

### Ações Disponíveis

**Visualizar (ícone olho):**
- Rota: `/criar-contrato/consulta/:id`
- Campos desabilitados (viewMode=true)
- Botão "FECHAR" para retornar

**Editar (ícone lápis):**
- Rota: `/criar-contrato/:id`
- Campos habilitados (editMode=true)
- Pode regenerar contrato, solicitar assinaturas, enviar boas-vindas
- Botão "SALVAR E GERAR" atualiza e regenera PDF

**Excluir (ícone lixeira):**
- Exibe modal de confirmação
- Ao confirmar: soft delete no banco
- Atualiza listagem automaticamente

### Funcionalidades de Tabela

- Pesquisa: filtro instantâneo em todas as colunas
- Ordenação: clique no cabeçalho da coluna
- Paginação: navegação entre páginas
- Contador: "Mostrando X de Y registros"

---

## US021: Editar Contrato Existente

**Como** gestor administrativo
**Quero** editar dados de um contrato existente
**Para** corrigir informações ou atualizar condições do acordo

### Critérios de Sucesso

- Sistema carrega todos os dados do contrato no formulário
- Datas são convertidas do formato backend (YYYY-MM-DD) para frontend (Date)
- Tipo de serviço é convertido para string para compatibilidade com select
- Campos podem ser alterados seguindo mesmas validações da criação
- Botão "SALVAR E GERAR" atualiza dados e regenera PDF
- Sistema mantém histórico de alterações via logs
- Após salvar, permanece na mesma tela em modo edição
- Permite executar todas as ações: gerar contrato, solicitar assinaturas, enviar boas-vindas

### Campos Editáveis

- Todos os campos obrigatórios e opcionais da criação
- Exceto: Tenant ID (apenas admin), ID do Contrato (UUID fixo)

### Rota
`/criar-contrato/:id`

### Comportamentos Especiais

**Conversão de Datas:**
- Backend retorna: "dd/mm/yyyy" (string)
- Frontend precisa: Date object
- Sistema converte split('/') e new Date()

**Tipo de Serviço:**
- Backend retorna: number
- Frontend precisa: string
- Sistema converte toString()

**Campo Renovação:**
- Se tipo = "temporario": null e campo desabilitado
- Se tipo = "recorrente": data válida e campo habilitado

**Arquivo Contrato:**
- Se null no backend: string vazia no frontend
- Se existente: link completo do storage

---

**Total**: 5 user stories (US017-US021)
**Rotas documentadas**: `/criar-contrato`, `/listar-contratos`
