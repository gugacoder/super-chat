---
module: rotas-publicas
type: user_stories
domain: acesso_publico
tags:
  - login
  - recuperacao_senha
  - candidatura
  - solicitacoes
  - formularios_publicos
  - sem_autenticacao
created_at: 2025-10-24
modified_at: 2025-11-18
---

# User Stories - Rotas Públicas (Sem Autenticação)

> **Documento de Engenharia Reversa**
> **Módulo**: Rotas Públicas
> **Data**: 2025-10-24
> **Sistema**: PrimeCare - Cia Cuidadores

---

## US049: Fazer Login no Sistema

**Como** usuário do sistema (guardião, supervisor, administrativo)
**Quero** fazer login com email e senha
**Para** acessar as funcionalidades do sistema conforme meu perfil

### Critérios de Sucesso
- Sistema valida formato de email
- Valida senha contra hash no banco
- Gera token JWT válido por 24h
- Identifica automaticamente o tenant do usuário
- Redireciona para dashboard apropriado
- Permite opção "Lembrar-me"
- Bloqueia após múltiplas tentativas falhas
- Exibe mensagem clara para credenciais inválidas

### Campos do Login
- Email* (validação de formato)
- Senha* (campo protegido)
- Lembrar-me (checkbox opcional)

### Rota
`/login`

---

## US050: Recuperar Senha Esquecida

**Como** usuário que esqueceu a senha
**Quero** solicitar recuperação através do email
**Para** redefinir minha senha e recuperar acesso

### Critérios de Sucesso
- Aceita apenas emails cadastrados no sistema
- Gera token único de recuperação
- Envia email com link válido
- Token expira após uso ou tempo limite
- Nova senha deve ter 8-30 caracteres
- Confirma redefinição bem-sucedida
- Notifica usuário sobre mudança
- Invalida tokens anteriores

### Fluxo de Recuperação
1. Solicitar com email
2. Receber link por email
3. Clicar no link com token
4. Definir nova senha
5. Confirmar e fazer login

### Rota
`/redefinir-senha`

---

## US051: Candidatar-se como Guardião/Cuidador

**Como** profissional interessado em trabalhar como cuidador
**Quero** enviar meu currículo online
**Para** participar do processo seletivo da empresa

### Critérios de Sucesso
- Seleciona unidade/franquia de interesse
- Valida CPF único no sistema
- Upload de foto (até 5MB, jpeg/png/jpg/webp)
- Captura dados pessoais completos
- Registra situação familiar
- Valida endereço via CEP automático
- Registra disponibilidade de horário
- Captura competências técnicas em saúde
- Documenta formação e experiência
- Usa formulário multi-etapas
- Envia confirmação ao candidato

### Dados Capturados

**Etapa 1 - Unidade**:
- Seleção da franquia/unidade*

**Etapa 2 - CPF**:
- CPF* (validação de unicidade)

**Etapa 3 - Dados Pessoais**:
- Foto* (upload)
- Nome completo*
- Data de nascimento*
- Estado civil*
- RG
- Telefone*
- Dados dos pais
- Informação sobre filhos

**Etapa 4 - Endereço**:
- CEP* (busca automática)
- Endereço completo*
- Bairro*, Cidade*, Estado*
- Complemento

**Etapa 5 - Disponibilidade**:
- Está trabalhando atualmente*
- Onde trabalha
- Horário de trabalho atual
- Disponibilidade de horário*
- Disponível para início imediato*

**Etapa 6 - Competências**:
- Sonda de alimentação
- Traqueostomia
- Cuidados com acamado
- Banho no leito
- Aferição de pressão
- Aplicação de insulina
- Glicemia capilar
- Cuidados com Alzheimer

**Etapa 7 - Formação**:
- Tem curso na área*
- Tem curso da Cia*
- Curso de enfermagem
- Outros cursos de saúde
- Sabe ler e escrever*
- Aptidão para prontuário*
- Tem experiência cuidando*
- Aceita vínculo CLT*

### Rota
`/curriculo`

---

## US052: Solicitar Cuidador para Paciente

**Como** familiar ou responsável
**Quero** solicitar um cuidador para paciente/idoso
**Para** contratar serviços de cuidados especializados

### Critérios de Sucesso
- Identifica tipo de cuidado necessário
- Captura dados completos do solicitante
- Registra informações do paciente
- Define período e horários necessários
- Registra local de atendimento
- Descreve necessidades específicas
- Permite detalhamento de condições médicas
- Associa à unidade mais próxima
- Envia confirmação da solicitação
- Gera protocolo de atendimento

### Informações Solicitadas
- Tipo de paciente (idoso/PCD)
- Nome e contato do solicitante*
- Dados do paciente*
- Condições médicas
- Período necessário*
- Horários de atendimento*
- Endereço completo*
- Necessidades especiais
- Urgência do atendimento

### Rota
`/paciente`

---

## US053: Solicitar Cuidador Temporário

**Como** familiar em situação emergencial
**Quero** solicitar cuidador por período determinado
**Para** atender necessidade temporária ou emergencial

### Critérios de Sucesso
- Marca solicitação como temporária
- Exige período com data início e fim
- Captura motivo (viagem, recuperação, etc.)
- Permite indicar urgência
- Prioriza para atendimento rápido
- Calcula valor estimado do período
- Oferece opções de turnos
- Confirma disponibilidade
- Gera orçamento automático

### Especificidades
- Data inicial* e final*
- Motivo do atendimento temporário*
- Nível de urgência*
- Turnos necessários
- Necessidade de pernoite
- Finais de semana inclusos
- Substituição em feriados

### Rota
`/paciente-temporario`

---

## US054: Solicitar Guardiã do Lar

**Como** pessoa que precisa de ajuda doméstica
**Quero** solicitar serviços de cuidados do lar
**Para** manter minha casa organizada e limpa

### Critérios de Sucesso
- Identifica como serviço doméstico
- Permite seleção de tarefas específicas
- Define frequência do serviço
- Captura tamanho da residência
- Registra preferências de limpeza
- Calcula horas necessárias
- Oferece pacotes de serviço
- Agenda visita de avaliação

### Serviços Disponíveis
- Limpeza geral
- Cozinha e preparo de refeições
- Organização de ambientes
- Lavagem de roupas
- Passar roupas
- Cuidados com plantas
- Compras de mercado
- Pagamento de contas

### Configurações
- Frequência (diária/semanal/quinzenal)*
- Número de cômodos*
- Metragem aproximada
- Produtos próprios ou da empresa
- Preferências específicas

### Rota
`/guardia-lar`

---

## US055: Solicitar Guardiã de Criança

**Como** pai/mãe ou responsável
**Quero** solicitar cuidador especializado em crianças
**Para** cuidar dos meus filhos com segurança

### Critérios de Sucesso
- Identifica como cuidado infantil
- Captura quantidade e idades das crianças
- Registra rotina escolar se aplicável
- Documenta necessidades especiais
- Registra alergias e restrições
- Define atividades necessárias
- Especifica horários de cuidado
- Permite observações sobre comportamento
- Solicita experiência específica

### Dados das Crianças
- Quantidade de crianças*
- Idades* e nomes*
- Escola (nome e horários)
- Necessidades especiais
- Alergias alimentares
- Medicações regulares
- Atividades extracurriculares
- Preferências alimentares

### Atividades Requeridas
- Preparar refeições
- Dar banho
- Ajudar com lição de casa
- Levar/buscar na escola
- Atividades recreativas
- Colocar para dormir
- Administrar medicação
- Acompanhar em atividades

### Rota
`/guardia-crianca`

---

## US056: Visualizar Confirmação de Cadastro

**Como** usuário que completou um formulário público
**Quero** ver confirmação do meu envio
**Para** ter certeza que meus dados foram recebidos

### Critérios de Sucesso
- Exibe mensagem de sucesso clara
- Mostra número de protocolo único
- Envia email de confirmação
- Informa próximos passos
- Oferece opção de imprimir/salvar
- Permite novo cadastro se necessário
- Exibe tempo estimado de resposta
- Fornece contatos para dúvidas

### Informações Exibidas
- Mensagem de confirmação
- Número do protocolo
- Data e hora do envio
- Próximas etapas do processo
- Prazo estimado de resposta
- Canais de contato
- Links úteis
- Opção de download/impressão

### Rota
`/sucesso`

---

**Total**: 8 user stories (US049-US056)
**Rotas documentadas**: 8 rotas públicas sem autenticação
**Última atualização**: 2025-10-24