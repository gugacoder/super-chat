---
module: candidatos
type: user_stories
domain: comercial
tags:
  - candidatos
  - comercial
  - onboarding
  - clientes
created_at: 2025-10-24
modified_at: 2025-11-18
---

# User Stories - Módulo Candidatos

> **Documento de Engenharia Reversa**
> **Módulo**: Candidatos
> **Data**: 2025-10-24
> **Sistema**: PrimeCare - Cia Cuidadores

---

## US023: Cadastrar Candidato a Assistido

**Como** profissional de atendimento
**Quero** cadastrar candidatos interessados em receber cuidados
**Para** avaliar e processar solicitações de novos assistidos

### Critérios de Sucesso
- Sistema exige dados pessoais completos do candidato
- Requer associação com candidato contratante (responsável)
- Valida CPF único no sistema
- Coleta informações médicas e necessidades de cuidado
- Registra preferências pessoais e comportamentais
- Permite registro de informações de internação se aplicável
- Aplica multi-tenancy automático

### Campos Identificados

**Dados Pessoais (*obrigatórios)**:
- Nome*
- Sexo*
- Data de Nascimento*
- RG*
- CPF (único)
- Estado Civil*
- Profissão*
- Religião*
- Tipo de Residência*

**Endereço**:
- CEP*
- Logradouro*
- Número*
- Bairro*
- Cidade*
- Estado*
- Complemento

**Informações Médicas**:
- Peso*
- Altura*
- Tipo Sanguíneo*
- Plano de Saúde*
- Tem Alergia* (sim/não)
- Descrição das Alergias
- Diagnóstico
- Rotina*

**Necessidades de Cuidado**:
- Usa Fralda* (sim/não)
- Deambula* (sim/não)
- Tipo de Alimentação*
- Autonomia para Banho*
- Necessidades Atuais

**Internação (se aplicável)**:
- Está Internado (sim/não)
- Hospital
- Apartamento
- Motivo da Internação
- Necessita Procedimento (sim/não)
- Descrição do Procedimento

**Preferências e Comportamento**:
- O que gosta de fazer no lazer
- Habilidades
- Gosta de animais
- Gosta de terapia manual
- Gosta de plantas
- Gosta de música
- Gosta de ler
- Pode incentivar sair de casa
- O que mais irrita
- Tem alteração de comportamento
- Quando ocorre alteração
- Como lidar com alteração
- Informações adicionais

### Rota
`/listar-candidatos-assistido`

---

## US024: Cadastrar Candidato a Contratante

**Como** profissional de atendimento
**Quero** cadastrar candidatos contratantes (responsáveis)
**Para** estabelecer o vínculo legal e financeiro do cuidado

### Critérios de Sucesso
- Sistema exige dados pessoais e endereço completo
- Permite registro de pessoa física (CPF) ou jurídica (CNPJ)
- Valida formato de email
- Registra telefone de contato
- Permite associar múltiplos candidatos assistidos
- Aplica filtro por tenant_id

### Campos Identificados

**Dados Pessoais (*obrigatórios)**:
- Nome*
- Sexo*
- Data de Nascimento*
- Email* (máx 255 caracteres)
- Celular
- RG
- CPF ou CNPJ

**Endereço**:
- CEP*
- Logradouro*
- Número*
- Bairro*
- Cidade*
- Estado*
- Complemento

**Administrativo**:
- Tenant ID* (automático)
- Status (ativo/inativo)
- Tipo de Formulário

### Rota
`/listar-candidatos-contratante`

---

## US025: Converter Candidato em Cliente

**Como** gestor comercial
**Quero** converter candidatos aprovados em clientes oficiais
**Para** formalizar o início do atendimento

### Critérios de Sucesso
- Sistema valida que candidato possui todas informações necessárias
- Converte candidato contratante em contratante oficial
- Converte candidato assistido em assistido oficial
- Mantém histórico da candidatura
- Cria vínculos necessários no sistema
- Notifica equipe de operações sobre novo cliente
- Permite criação de contrato inicial

### Fluxo de Conversão
1. Revisar dados do candidato
2. Verificar documentação completa
3. Aprovar candidatura
4. Converter em cliente oficial
5. Criar contrato de serviço
6. Alocar equipe de cuidadores
7. Iniciar atendimento

### Status da Candidatura
- Pendente de análise
- Em avaliação
- Aprovado
- Convertido em cliente
- Rejeitado
- Arquivado

---

**Total**: 3 user stories (US023-US025)
**Rotas documentadas**: /listar-candidatos-contratante, /listar-candidatos-assistido
**Última atualização**: 2025-10-24