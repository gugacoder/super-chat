---
module: sistema
type: requirements
category: sistema
domain: configuracao
tags:
  - sistema
  - unidades
  - usuarios
  - perfis
  - rbac
  - multi-tenancy
  - seguranca
created_at: 2025-10-24
modified_at: 2025-11-18
---

# Requisitos - Módulo Sistema

## Gestão de Unidades (Franquias/Filiais)

- RF673: Criar Unidade: O sistema deve permitir cadastrar novas unidades (matriz ou filial).
- RF674: Definir Tipo de Unidade: O sistema deve classificar unidade como Matriz ou Filial.
- RF675: Vincular Filial à Matriz: O sistema deve permitir associar filial a uma matriz específica via tenant_id.
- RF676: Validar Nome da Unidade: O sistema deve exigir nome com máximo de 60 caracteres.
- RF677: Registrar Razão Social: O sistema deve armazenar razão social da empresa.
- RF678: Validar CNPJ: O sistema deve validar formato e unicidade do CNPJ.
- RF679: Cadastrar Dados do Responsável: O sistema deve registrar nome do responsável pela unidade.
- RF680: Registrar Data de Abertura: O sistema deve armazenar data de inauguração/abertura.
- RF681: Cadastrar Email Institucional: O sistema deve validar email da unidade.
- RF682: Registrar Instagram: O sistema deve armazenar handle do Instagram da unidade.
- RF683: Cadastrar Endereço Completo: O sistema deve registrar CEP, rua, número, bairro, cidade, estado, complemento.
- RF684: Consultar CEP Automático: O sistema deve preencher endereço automaticamente via API ViaCEP.
- RF685: Registrar Contrato de Franquia: O sistema deve permitir anexar documento do contrato.
- RF686: Definir Vigência do Contrato: O sistema deve registrar data de início e renovação.
- RF687: Anexar Documentos: O sistema deve permitir upload de documentos da unidade.
- RF688: Controlar Status Ativo/Inativo: O sistema deve permitir ativar ou desativar unidades.
- RF689: Listar Unidades: O sistema deve exibir lista paginada de todas as unidades.
- RF690: Filtrar por Tipo: O sistema deve permitir filtrar unidades por matriz ou filial.
- RF691: Editar Unidade: O sistema deve permitir alterar dados cadastrais.
- RF692: Soft Delete: O sistema deve fazer exclusão lógica mantendo histórico.
- RF693: Relacionar com Usuários: O sistema deve vincular usuários a múltiplas unidades.
- RF694: Relacionar com Funcionários: O sistema deve associar funcionários à unidade via tenant_id.
- RF695: Relacionar com Assistidos: O sistema deve associar assistidos à unidade.

## Gestão de Usuários do Sistema

- RF696: Criar Usuário: O sistema deve permitir cadastrar novos usuários de acesso.
- RF697: Validar CPF Único: O sistema deve garantir unicidade do CPF entre usuários.
- RF698: Validar Email Único: O sistema deve garantir que email não está duplicado.
- RF699: Definir Nome Completo: O sistema deve exigir nome do usuário.
- RF700: Registrar Documentos: O sistema deve armazenar CPF e RG do usuário.
- RF701: Definir Sexo: O sistema deve permitir selecionar sexo do usuário.
- RF702: Registrar Data de Nascimento: O sistema deve capturar data de nascimento.
- RF703: Cadastrar Telefone: O sistema deve registrar telefone de contato.
- RF704: Marcar WhatsApp: O sistema deve identificar se telefone tem WhatsApp.
- RF705: Cadastrar Endereço: O sistema deve registrar endereço completo do usuário.
- RF706: Upload de Foto: O sistema deve permitir foto de perfil do usuário.
- RF707: Definir Perfil de Acesso: O sistema deve exigir seleção do perfil (1-13).
- RF708: Vincular a Unidade: O sistema deve associar usuário a uma unidade principal (tenant_id).
- RF709: Vincular Múltiplas Unidades: O sistema deve permitir acesso a várias unidades.
- RF710: Associar a Funcionário: O sistema deve vincular usuário a cadastro de funcionário (se aplicável).
- RF711: Gerar Senha Automática: O sistema deve gerar senha inicial segura.
- RF712: Enviar Email de Boas-Vindas: O sistema deve notificar usuário com credenciais.
- RF713: Forçar Troca de Senha: O sistema deve exigir alteração no primeiro acesso.
- RF714: Controlar Status Ativo/Inativo: O sistema deve permitir ativar/desativar usuário.
- RF715: Listar Usuários: O sistema deve exibir lista paginada com filtros.
- RF716: Pesquisar por Nome/CPF: O sistema deve permitir busca por nome ou CPF.
- RF717: Editar Usuário: O sistema deve permitir alterar dados cadastrais.
- RF718: Redefinir Senha: O sistema deve permitir reset de senha pelo administrador.
- RF719: Visualizar Perfil: O sistema deve exibir dados completos do usuário.
- RF720: Histórico de Acessos: O sistema deve registrar logs de login.

## Perfis de Acesso (RBAC)

- RF721: Perfil 1 - Administrador: O sistema deve conceder acesso total a todos os módulos.
- RF722: Perfil 2 - Não Identificado: O sistema deve aplicar permissões específicas configuradas.
- RF723: Perfil 3 - Guardião: O sistema deve restringir a controle de ponto e escalas.
- RF724: Perfil 6 - Financeiro: O sistema deve permitir acesso ao módulo financeiro.
- RF725: Perfil 7 - Recursos Humanos: O sistema deve conceder acesso a RH e funcionários.
- RF726: Perfil 8 - Dono da Franquia: O sistema deve permitir gestão completa da unidade.
- RF727: Perfil 10 - Supervisor: O sistema deve permitir supervisão de guardiões e escalas.
- RF728: Perfil 13 - Não Identificado: O sistema deve aplicar permissões configuradas.
- RF729: Validar Permissões por Ação: O sistema deve verificar permissão para create, read, update, delete.
- RF730: Aplicar CASL: O sistema deve usar biblioteca CASL para controle granular de permissões.
- RF731: Filtrar Menu por Perfil: O sistema deve exibir apenas opções permitidas no menu.

## Configurações WhatsApp Técnicas

- RF732: Gerenciar Instâncias: O sistema deve permitir configurar instâncias WhatsApp por unidade.
- RF733: Conectar com Meta API: O sistema deve integrar com WhatsApp Business API oficial.
- RF734: Validar Token de Acesso: O sistema deve verificar validade do token Meta.
- RF735: Configurar Webhook: O sistema deve registrar URL de webhook para recebimento de mensagens.
- RF736: Testar Conexão: O sistema deve validar conectividade com a instância.
- RF737: Monitorar Status: O sistema deve exibir status de cada instância (online/offline).
- RF738: Renovar Tokens: O sistema deve permitir renovação manual de tokens expirados.
- RF739: Logs de Integração: O sistema deve registrar todas as interações com API WhatsApp.

## Controle de Acesso ao Sistema

- RF740: Restringir Unidades por Perfil: O sistema deve permitir apenas administradores gerenciarem todas unidades.
- RF741: Restringir Usuários por Perfil: O sistema deve permitir criação de usuários apenas para perfis autorizados (1, 2, 8).
- RF742: Filtrar Unidades Vinculadas: O sistema deve exibir apenas unidades que o usuário tem acesso.
- RF743: Validar Hierarquia: O sistema deve impedir que usuário crie perfil superior ao seu.
- RF744: Auditoria de Alterações: O sistema deve registrar todas as mudanças em unidades e usuários.

## Multi-Tenancy

- RF745: Aplicar Tenant ID: O sistema deve associar automaticamente tenant_id em todos os registros.
- RF746: Filtrar por Tenant: O sistema deve aplicar filtro automático por tenant_id em todas as consultas.
- RF747: Isolar Dados: O sistema deve garantir isolamento completo entre unidades.
- RF748: Compartilhar Usuários: O sistema deve permitir que usuário acesse múltiplas unidades através de tabela pivot.
- RF749: Herdar Configurações: O sistema deve permitir que filiais herdem configurações da matriz.

## Segurança

- RF750: Hash de Senhas: O sistema deve criptografar senhas usando bcrypt.
- RF751: JWT para Autenticação: O sistema deve usar tokens JWT para sessões.
- RF752: Expiração de Token: O sistema deve expirar tokens após 24 horas.
- RF753: Refresh Token: O sistema deve permitir renovação de token sem novo login.
- RF754: Bloquear Força Bruta: O sistema deve bloquear tentativas excessivas de login.
- RF755: Log de Segurança: O sistema deve registrar tentativas de acesso não autorizado.
- RF756: HTTPS Obrigatório: O sistema deve exigir conexão segura em produção.
- RF757: Sanitizar Inputs: O sistema deve validar e sanitizar todos os inputs do usuário.