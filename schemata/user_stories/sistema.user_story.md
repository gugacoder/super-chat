---
module: sistema
type: user_stories
domain: administracao
tags:
  - sistema
  - unidades
  - usuarios
  - permissoes
  - multi-tenancy
  - seguranca
created_at: 2025-10-24
modified_at: 2025-11-18
---

# User Stories - Módulo Sistema

## US071: Cadastrar Nova Unidade (Franquia/Filial)

**Como** administrador ou franqueado master
**Quero** cadastrar novas unidades no sistema
**Para** expandir a operação e gerenciar múltiplas filiais

### Critérios de Sucesso

- Formulário com 3 abas: Dados Gerais, Endereço, Contrato
- Seleção de tipo: Matriz ou Filial
- Se filial, vincular a matriz existente
- Validação de CNPJ único
- Consulta automática de CEP
- Upload de contrato de franquia
- Upload de documentos adicionais
- Definição de vigência do contrato
- Status ativo/inativo
- Soft delete mantendo histórico

### Dados Obrigatórios

**Aba Dados Gerais:**
- Nome da unidade (máx 60 caracteres)
- Razão social
- CNPJ
- Email institucional
- Instagram
- Nome do responsável
- Data de abertura
- Tipo (Matriz/Filial)
- Matriz vinculada (se filial)

**Aba Endereço:**
- CEP com busca automática
- Logradouro
- Número
- Bairro
- Cidade
- Estado
- Complemento (opcional)

**Aba Contrato:**
- Data de início
- Data de renovação
- Documento do contrato (PDF)
- Documentos adicionais

### Hierarquia

- **Matriz**: tenant_id = null (unidade pai)
- **Filial**: tenant_id = id da matriz

---

## US072: Gerenciar Usuários do Sistema

**Como** administrador ou gestor de unidade
**Quero** criar e gerenciar contas de usuários
**Para** controlar acessos e permissões no sistema

### Critérios de Sucesso

- Formulário com 3 abas: Dados Pessoais, Endereço, Acesso
- Validação de CPF e email únicos
- Vinculação a funcionário (se aplicável)
- Seleção de perfil de acesso (1-13)
- Vinculação a unidade principal
- Vinculação a múltiplas unidades
- Upload de foto de perfil
- Geração automática de senha inicial
- Email de boas-vindas com credenciais
- Forçar troca de senha no primeiro acesso

### Dados Obrigatórios

**Aba Dados Pessoais:**
- Nome completo
- CPF
- RG
- Sexo
- Data de nascimento
- Telefone
- WhatsApp (sim/não)
- Email

**Aba Endereço:**
- CEP
- Logradouro
- Número
- Bairro
- Cidade
- Estado
- Complemento

**Aba Acesso:**
- Perfil (dropdown)
- Unidade principal
- Unidades adicionais (multi-seleção)
- Funcionário vinculado (se aplicável)
- Status (ativo/inativo)

---

## US073: Controlar Perfis e Permissões

**Como** administrador do sistema
**Quero** gerenciar perfis de acesso e permissões
**Para** garantir segurança e acesso apropriado aos módulos

### Critérios de Sucesso

- Perfis pré-definidos (1-13)
- Permissões CRUD por módulo
- Biblioteca CASL para controle granular
- Menu dinâmico baseado em permissões
- Validação backend de permissões
- Impossibilidade de criar perfil superior ao próprio
- Logs de ações por perfil

### Perfis do Sistema

1. **Administrador**: Acesso total
2. **Não Identificado**: Configurável
3. **Guardião**: Ponto, escalas, evolução
4. **Financeiro**: Módulo financeiro completo
5. **Recursos Humanos**: RH, funcionários, recrutamento
6. **Dono da Franquia**: Gestão completa da unidade
7. **Supervisor**: Supervisão de guardiões
8. **Não Identificado**: Configurável

### Ações por Perfil

- **create**: Criar novos registros
- **read**: Visualizar dados
- **update**: Editar registros
- **delete**: Excluir registros
- **manage**: Acesso total (admin)

---

## US074: Vincular Usuário a Múltiplas Unidades

**Como** administrador de rede de franquias
**Quero** permitir que usuários acessem múltiplas unidades
**Para** facilitar gestão centralizada e suporte

### Critérios de Sucesso

- Seleção múltipla de unidades
- Unidade principal obrigatória (tenant_id)
- Unidades adicionais via tabela pivot
- Seletor de unidade ativa na interface
- Filtros automáticos por unidade selecionada
- Alternar entre unidades sem novo login

### Casos de Uso

- **Supervisor regional**: Acessa várias filiais
- **Suporte técnico**: Acessa todas unidades
- **Contador**: Acessa financeiro de várias unidades
- **Coordenador de RH**: Gerencia funcionários de múltiplas filiais

---

## US075: Configurar Integração WhatsApp

**Como** administrador técnico
**Quero** configurar instâncias WhatsApp Business API
**Para** habilitar comunicação via WhatsApp no sistema

### Critérios de Sucesso

- Cadastro de instância por unidade
- Token de acesso Meta API
- Configuração de webhook
- Teste de conexão
- Monitor de status (online/offline)
- Renovação de tokens
- Logs de integração
- Fallback para instância alternativa

### Configurações Necessárias

- **Business Account ID**: ID da conta Meta
- **Phone Number ID**: ID do número WhatsApp
- **Access Token**: Token de acesso permanente
- **Webhook URL**: Endpoint para receber mensagens
- **Verify Token**: Token de verificação
- **API Version**: Versão da API (ex: v17.0)

### Testes

- Enviar mensagem de teste
- Receber mensagem de teste
- Validar webhook
- Verificar templates aprovados

---

## US076: Implementar Multi-Tenancy

**Como** arquiteto do sistema
**Quero** garantir isolamento completo de dados entre unidades
**Para** manter segurança e privacidade

### Critérios de Sucesso

- tenant_id em todas as tabelas relevantes
- Filtro automático em todas as queries
- Trait BelongsTenantScope aplicado
- Validação de tenant em APIs
- Impossibilidade de acessar dados de outro tenant
- Exceção apenas para administradores
- Logs de violações de acesso

### Implementação

**Backend (Laravel):**
```php
use App\Traits\BelongsTenantScope;

class Funcionario extends Model {
    use BelongsTenantScope;
}
```

**Frontend (Angular):**
```typescript
const tenant_id = this.usuarioService.obterUsuarioLogado.tenant_id;
params.append('tenant_id', tenant_id);
```

### Regras

- Matriz: tenant_id = null (ID próprio é tenant)
- Filial: tenant_id = id da matriz
- Dados compartilhados: sem tenant_id
- Filtro automático em 100% das queries

---

## US077: Gerenciar Segurança e Autenticação

**Como** administrador de segurança
**Quero** controlar autenticação e proteção do sistema
**Para** garantir acesso seguro e prevenir invasões

### Critérios de Sucesso

- JWT tokens com 24h de expiração
- Refresh token para renovação
- Hash bcrypt de senhas
- Tentativas de login limitadas
- Bloqueio temporário após 5 falhas
- 2FA opcional para administradores
- HTTPS obrigatório em produção
- Sanitização de todos inputs
- Logs de tentativas de acesso

### Fluxo de Autenticação

1. Usuário envia email/senha
2. Sistema valida credenciais
3. Gera JWT token com dados do usuário
4. Frontend armazena token
5. Todas requisições incluem token no header
6. Backend valida token em cada request
7. Token expira após 24h
8. Renovação automática se usuário ativo

### Dados no Token

- id do usuário
- tenant_id
- perfil (role)
- funcionario_id (se aplicável)
- unidades vinculadas
- permissões

---

## US078: Auditar Ações do Sistema

**Como** compliance officer
**Quero** rastrear todas as ações dos usuários
**Para** garantir conformidade e investigar incidentes

### Critérios de Sucesso

- Log de todos os CRUDs
- Registro de quem, quando, o quê
- IP de origem
- Device/navegador
- Dados antes e depois (diff)
- Retenção de 5 anos
- Exportação de logs
- Busca avançada
- Alertas de ações suspeitas

### Eventos Auditados

- Login/Logout
- Criação de registros
- Edição de dados sensíveis
- Exclusão de registros
- Alteração de permissões
- Tentativas de acesso negado
- Exportação de dados
- Alteração de configurações