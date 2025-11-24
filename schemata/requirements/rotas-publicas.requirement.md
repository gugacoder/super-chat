---
module: rotas-publicas
type: requirements
category: autenticacao
domain: publico
tags:
  - rotas-publicas
  - login
  - autenticacao
  - cadastro
  - formularios
  - sem-autenticacao
created_at: 2025-10-24
modified_at: 2025-11-18
---

# Requisitos - Rotas Públicas (Sem Autenticação)

> **Documento de Engenharia Reversa - Padrão OSD (O Sistema Deve)**
> **Módulo**: Rotas Públicas
> **Data**: 2025-10-24
> **Sistema**: PrimeCare - Cia Cuidadores

---

## Autenticação e Acesso

### Login

- RF397: Validar Campos de Login: O sistema deve exigir email válido e senha para autenticação.

- RF398: Autenticar Usuário: O sistema deve validar credenciais contra banco de dados e retornar token JWT.

- RF399: Lembrar Credenciais: O sistema deve permitir opção "Lembrar-me" para armazenar credenciais localmente.

- RF400: Bloquear Acesso Inválido: O sistema deve retornar erro 401 para credenciais incorretas.

- RF401: Gerar Token JWT: O sistema deve gerar token JWT com validade de 24 horas após login bem-sucedido.

- RF402: Identificar Unidade: O sistema deve carregar automaticamente a unidade (tenant) do usuário.

### Recuperação de Senha

- RF403: Solicitar Recuperação: O sistema deve permitir solicitação de recuperação através de email válido.

- RF404: Gerar Token de Recuperação: O sistema deve gerar token único para recuperação de senha.

- RF405: Enviar Email de Recuperação: O sistema deve enviar email com link contendo token de recuperação.

- RF406: Validar Token de Reset: O sistema deve validar token antes de permitir redefinição de senha.

- RF407: Exigir Senha Forte: O sistema deve exigir senha com mínimo 8 caracteres, máximo 30, com regex de validação.

- RF408: Expirar Token: O sistema deve invalidar token após uso ou expiração temporal.

- RF409: Notificar Redefinição: O sistema deve notificar usuário sobre mudança de senha bem-sucedida.

## Cadastro de Candidatos

### Currículo de Candidato Guardião

- RF410: Validar Unidade (Tenant): O sistema deve exigir seleção de unidade/franquia para candidatura.

- RF411: Validar CPF Único: O sistema deve verificar se CPF já existe no sistema antes de permitir cadastro.

- RF412: Upload de Foto: O sistema deve permitir upload de foto do candidato (formatos: jpeg, png, jpg, webp, até 5MB).

- RF413: Validar Dados Pessoais: O sistema deve exigir nome completo, data nascimento, estado civil, telefone.

- RF414: Registrar Dados Familiares: O sistema deve permitir registro de dados dos pais, filhos e idades.

- RF415: Validar Endereço: O sistema deve exigir CEP, endereço, bairro, cidade e estado válidos.

- RF416: Buscar CEP Automático: O sistema deve preencher endereço automaticamente através do CEP.

- RF417: Registrar Disponibilidade: O sistema deve capturar disponibilidade de horário e início imediato.

- RF418: Registrar Competências: O sistema deve permitir seleção de competências técnicas em saúde.

- RF419: Registrar Formação: O sistema deve capturar dados sobre cursos e formação acadêmica.

- RF420: Validar Escolaridade: O sistema deve registrar se candidato sabe ler/escrever e tem aptidão para prontuário.

- RF421: Multi-step Form: O sistema deve usar formulário em etapas para melhor experiência do usuário.

- RF422: Enviar Confirmação: O sistema deve exibir mensagem de sucesso após envio do currículo.

## Cadastro de Solicitações de Serviço

### Solicitação para Paciente

- RF423: Identificar Tipo de Serviço: O sistema deve permitir seleção entre cuidados para idoso ou pessoa com deficiência.

- RF424: Capturar Dados do Solicitante: O sistema deve registrar nome, telefone e email do solicitante.

- RF425: Registrar Dados do Paciente: O sistema deve capturar nome, idade, condições médicas do paciente.

- RF426: Definir Período de Atendimento: O sistema deve permitir especificar período e horários necessários.

- RF427: Registrar Local de Atendimento: O sistema deve capturar endereço completo onde será prestado o serviço.

- RF428: Descrever Necessidades: O sistema deve permitir descrição detalhada das necessidades do paciente.

- RF429: Associar à Unidade: O sistema deve vincular solicitação à unidade mais próxima automaticamente.

### Solicitação para Paciente Temporário

- RF430: Identificar Serviço Temporário: O sistema deve marcar solicitação como temporária/emergencial.

- RF431: Definir Período Específico: O sistema deve exigir data inicial e final do atendimento temporário.

- RF432: Capturar Urgência: O sistema deve permitir indicação de urgência do atendimento.

- RF433: Registrar Motivo: O sistema deve capturar motivo do atendimento temporário (viagem, recuperação, etc.).

- RF434: Priorizar Atendimento: O sistema deve sinalizar solicitações temporárias para priorização.

## Serviços Especializados

### Guardiã do Lar

- RF435: Identificar Serviço Doméstico: O sistema deve identificar solicitação como serviço de cuidados do lar.

- RF436: Registrar Tarefas Domésticas: O sistema deve permitir seleção de tarefas (limpeza, cozinha, organização).

- RF437: Definir Frequência: O sistema deve capturar frequência do serviço (diário, semanal, quinzenal).

- RF438: Especificar Cômodos: O sistema deve permitir especificar tamanho da residência e cômodos.

- RF439: Registrar Preferências: O sistema deve capturar preferências específicas de limpeza e organização.

### Guardiã de Criança

- RF440: Identificar Cuidado Infantil: O sistema deve identificar solicitação como serviço de cuidados infantis.

- RF441: Registrar Dados das Crianças: O sistema deve capturar quantidade, idades e nomes das crianças.

- RF442: Especificar Atividades: O sistema deve permitir seleção de atividades (alimentação, banho, escola, recreação).

- RF443: Registrar Horário Escolar: O sistema deve capturar horários de escola se aplicável.

- RF444: Capturar Necessidades Especiais: O sistema deve registrar se há crianças com necessidades especiais.

- RF445: Registrar Alergias/Restrições: O sistema deve capturar informações sobre alergias e restrições alimentares.

## Páginas de Confirmação

### Página de Sucesso

- RF446: Exibir Confirmação: O sistema deve exibir página de confirmação após envio bem-sucedido.

- RF447: Mostrar Protocolo: O sistema deve gerar e exibir número de protocolo do cadastro/solicitação.

- RF448: Enviar Email de Confirmação: O sistema deve enviar email automático confirmando recebimento.

- RF449: Informar Próximos Passos: O sistema deve exibir informações sobre próximas etapas do processo.

- RF450: Oferecer Ações Adicionais: O sistema deve permitir download de comprovante ou novo cadastro.

## Segurança e Validações

### Proteção Contra Bots

- RF451: Implementar Captcha: O sistema deve usar captcha em formulários públicos para evitar spam.

- RF452: Limitar Tentativas: O sistema deve limitar tentativas de login para prevenir força bruta.

- RF453: Validar Formato de Dados: O sistema deve validar formato de todos campos antes de processar.

### Conformidade LGPD

- RF454: Obter Consentimento: O sistema deve obter consentimento explícito para uso de dados pessoais.

- RF455: Exibir Política de Privacidade: O sistema deve disponibilizar link para política de privacidade.

- RF456: Permitir Exclusão de Dados: O sistema deve permitir solicitação de exclusão de dados pessoais.

- RF457: Criptografar Dados Sensíveis: O sistema deve criptografar dados sensíveis em trânsito e repouso.

## Responsividade e Acessibilidade

- RF458: Design Responsivo: O sistema deve adaptar interface para dispositivos móveis e desktop.

- RF459: Suportar Leitores de Tela: O sistema deve incluir atributos ARIA para acessibilidade.

- RF460: Navegação por Teclado: O sistema deve permitir navegação completa apenas com teclado.

---

**Total**: 64 requisitos (RF397-RF460)
**Rotas documentadas**: /login, /redefinir-senha, /curriculo, /paciente, /paciente-temporario, /guardia-lar, /guardia-crianca, /sucesso
**Última atualização**: 2025-10-24