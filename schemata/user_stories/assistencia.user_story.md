---
module: assistencia
type: user_stories
domain: cuidados
tags:
  - assistidos
  - cuidados
  - saude
  - cadastro
created_at: 2025-10-24
modified_at: 2025-11-18
---

# User Stories - Módulo Assistência

## US002: Cadastrar Assistido Completo

**Como** profissional de RH ou gestor
**Quero** cadastrar um novo assistido/paciente com todas as suas informações
**Para** ter um perfil completo que permita prestar cuidados personalizados e humanizados

### Critérios de Sucesso

#### Dados Obrigatórios Mínimos
- Sistema exige preenchimento de campos obrigatórios: Nome, RG, CPF, Data de Nascimento, Sexo, Plano de saúde, Estado Civil, Profissão, Reside, Unidade, Contratante
- Sistema calcula idade automaticamente com base na data de nascimento
- Sistema permite marcador de status "Ativo/Inativo"
- Sistema permite upload de foto do assistido

#### Organização em 4 Dimensões de Cuidado
- **CUIDADO**: Informações médicas e de saúde (8 sub-seções)
- **AUTONOMIA**: Avaliação funcional do assistido
- **HISTÓRIA**: Biografia e preferências pessoais
- **PLENITUDE**: Bem-estar emocional e social

#### Funcionalidades de Navegação
- Navegação por abas entre as 4 dimensões
- Navegação por sub-abas dentro da dimensão CUIDADO
- Botões ANTERIOR/PRÓXIMO para navegação sequencial
- Botão LISTAR para retornar à listagem
- Botões SALVAR e LIMPAR sempre visíveis

### Rota
`/criar-assistido`

---

## US003: Gerenciar Dados Pessoais do Assistido

**Como** profissional de RH
**Quero** cadastrar dados pessoais completos do assistido
**Para** ter identificação precisa e meios de contato

### Critérios de Sucesso
- Campos de identificação: Nome*, Apelido, RG*, CPF*, Data de Nascimento*, Idade (calculada), Sexo*
- Campos de contato: E-mail, Celular, Telefone residencial
- Seleção de origem dos telefones (Brasil/EUA)
- Campos de saúde básicos: Hospital de referência, Plano de saúde*, Número da carteira
- Campos sociais: Estado Civil*, Profissão*, Reside* (tipo de residência)
- Campos administrativos: Unidade*, Contratante*
- Upload de foto do assistido com opções de refresh

### Campos Identificados (Sub-aba: Dados Pessoais)
**Obrigatórios (*):**
- Nome
- RG
- CPF
- Data de Nascimento
- Sexo (combobox)
- Plano de saúde
- Estado Civil (combobox)
- Profissão
- Reside (combobox)
- Unidade (combobox)
- Contratante (combobox)

**Opcionais:**
- Como gosta de ser chamado?
- Ativo (switch - default: true)
- Idade (auto-calculada)
- E-mail
- Hospital de referência
- Número da carteira do plano
- Origem dos telefones (radio: Brasil/EUA)
- Número do Celular
- Telefone residencial

---

## US004: Registrar Endereço do Assistido

**Como** profissional administrativo
**Quero** cadastrar o endereço completo do assistido
**Para** facilitar o deslocamento dos guardiões e serviços de emergência

### Critérios de Sucesso
- Busca automática de endereço por CEP
- Campos completos de localização com coordenadas GPS
- Campo "Como chegar" com instruções detalhadas
- Todos os campos principais são obrigatórios

### Campos Identificados (Sub-aba: Endereço)
**Obrigatórios (*):**
- CEP
- Logradouro
- Número
- Cidade
- Bairro
- Estado (combobox)

**Opcionais:**
- Complemento
- Como chegar (com placeholder: "Ônibus: Ponto de Referência:")
- Latitude
- Longitude

---

## US005: Gerenciar Comunicação com Assistido

**Como** gestor de cuidados
**Quero** registrar formas de comunicação preferidas do assistido
**Para** manter contato efetivo conforme suas preferências

### Critérios de Sucesso
- Lista de canais de comunicação (provavelmente: WhatsApp, Telefone, E-mail, etc)
- Função "Adicionar" para múltiplos canais
- Possibilidade de priorizar canais preferidos

### Campos Identificados (Sub-aba: Comunicação)
- Botão "ADICIONAR" (abre modal/formulário para adicionar canal)

---

## US006: Registrar Contatos de Emergência

**Como** coordenador de cuidados
**Quero** cadastrar contatos de emergência do assistido
**Para** acionar rapidamente em situações críticas

### Critérios de Sucesso
- Múltiplos contatos de emergência podem ser cadastrados
- Informações completas: nome, parentesco, telefone, etc
- Ordenação por prioridade

### Campos Identificados (Sub-aba: Contatos de Emergência)
- Botão "ADICIONAR" (abre modal/formulário para adicionar contato)

---

## US007: Gerenciar Prescrições Médicas

**Como** enfermeiro ou profissional de saúde
**Quero** registrar prescrições médicas do assistido
**Para** garantir administração correta de medicamentos e tratamentos

### Critérios de Sucesso
- Prescrições organizadas por tipo: Enfermagem, Médicas, Dieta
- Múltiplas prescrições podem ser cadastradas
- Navegação por abas entre tipos de prescrição
- Botão "Próximo Passo" para avançar após concluir prescrições

### Campos Identificados (Sub-aba: Prescrições)
**Sub-abas internas:**
- ENFERMAGEM (ativa por padrão)
- MÉDICAS
- DIETA

**Ações:**
- Botão "ADICIONAR NOVA PRESCRIÇÃO"
- Botão "PRÓXIMO PASSO"

---

## US008: Documentar Histórico de Saúde Completo

**Como** profissional de enfermagem
**Quero** registrar histórico completo de saúde do assistido
**Para** prestar cuidados adequados e personalizados

### Critérios de Sucesso
- Diagnóstico médico principal registrado
- Informações sobre lucidez e tipo de evolução
- Alergias documentadas com detalhamento
- Dados antropométricos (peso, altura)
- Tipo sanguíneo registrado
- Avaliação de mobilidade e autonomia física
- Gestão de fraldas e dispositivos médicos
- Detalhamento de alimentação e dieta
- Controle de diabetes e glicemia
- Rotinas de higiene e banho
- Acompanhamento terapêutico

### Campos Identificados (Sub-aba: Histórico de Saúde)
**Obrigatórios (*):**
- Diagnóstico
- Tem alergia (combobox - condiciona campo "Qual alergia")
- Tipo sanguíneo (combobox)
- Peso
- Altura (em CM)
- O paciente anda? (combobox)
- Usa fralda (combobox)
- Via de alimentação (combobox)
- Como o assistido toma banho? (combobox)

**Opcionais:**
- O paciente é lúcido? (combobox)
- Tipo de evolução (radio: Normal/Evolução aberta)
- Qual alergia (habilitado condicionalmente)
- Tipo de dieta (combobox)
- Paciente é diabético? (combobox)
- Usa insulina? (combobox)
- Faz a glicemia capilar diariamente? (combobox)
- Quais horários (glicemia)
- Precisa de ajuda para se alimentar? (combobox)
- Guardião prepara a refeição? (combobox)
- Guardião precisa levar refeição? (combobox)
- Uso de dispositivos médicos (combobox)
- Faz terapia? (combobox)

---

## US009: Registrar Rotina Diária do Assistido

**Como** guardião ou cuidador
**Quero** documentar a rotina completa do assistido
**Para** manter consistência nos cuidados entre diferentes plantões

### Critérios de Sucesso
- Rotina estruturada em períodos do dia
- Orientações claras para cada momento
- Template pré-formatado facilita preenchimento

### Campos Identificados (Sub-aba: Rotina)
- **Rotina** (campo de texto longo com placeholder estruturado):
  - "Ao assumir o plantão:"
  - "Refeições:"
  - "Banho:"
  - "Período da tarde:"
  - "Preparar para dormir:"
  - "Rotina na noite:"

---

## US010: Anexar Documentos do Assistido

**Como** profissional administrativo
**Quero** anexar documentos importantes do assistido
**Para** manter arquivo digital organizado

### Critérios de Sucesso
- Múltiplos documentos podem ser anexados
- Tipos de documentos: RG, CPF, carteira plano de saúde, laudos médicos, etc
- Visualização e download de documentos

### Campos Identificados (Sub-aba: Documentos)
- Botão "ADICIONAR" (upload de documentos)

---

## US011: Avaliar Autonomia Funcional do Assistido

**Como** terapeuta ocupacional ou enfermeiro
**Quero** avaliar o grau de autonomia do assistido em atividades diárias
**Para** definir nível de suporte necessário

### Critérios de Sucesso
- Avaliação de capacidades funcionais básicas
- Identificação de necessidades de auxílio
- Base para plano de estimulação

### Campos Identificados (Aba: AUTONOMIA)
- Consegue se alimentar sozinho? (combobox)
- Caminha sem auxílio? (combobox)
- Toma banho sem ajuda? (combobox)
- É capaz de vestir roupa sozinho(a)? (combobox)
- Estimular (combobox)

---

## US012: Documentar História de Vida do Assistido

**Como** profissional de cuidados humanizados
**Quero** conhecer a história de vida e preferências do assistido
**Para** oferecer cuidado personalizado e respeitoso

### Critérios de Sucesso
- Registro de relacionamentos familiares
- Histórico profissional e de vida
- Crenças religiosas respeitadas
- Preferências musicais e alimentares
- Estilo de comunicação identificado
- Atividades que trazem felicidade

### Campos Identificados (Aba: HISTÓRIA)
**Obrigatórios (*):**
- Religião (combobox)

**Opcionais:**
- Tem filhos? (combobox)
- Tem netos? (combobox)
- Onde nasceu e cresceu?
- Qual foi a profissão?
- Quem são as pessoas mais importantes na vida do paciente?
- Quais as músicas favoritas?
- Qual comida/alimentos preferidos?
- O assistido(a) gosta de conversar ou prefere momentos de silêncio?
- Quais as atividades trazem mais felicidade para a pessoa assistida?

---

## US013: Avaliar Plenitude e Bem-Estar Emocional

**Como** psicólogo ou cuidador
**Quero** entender o estado emocional e social do assistido
**Para** promover qualidade de vida e bem-estar

### Critérios de Sucesso
- Identificação de fontes de felicidade e irritação
- Avaliação de humor predominante
- Rastreamento de sinais de depressão
- Mapeamento de interesses e atividades prazerosas
- Preferências de entretenimento
- Disposição para interação social

### Campos Identificados (Aba: PLENITUDE)
- O que deixa o paciente feliz?
- Como é o humor do idoso na maior parte do tempo? (combobox)
- Apresenta sinais de tristeza ou depressão? (combobox)
- O que deixa o paciente irritado?
- Gosta de assistir TV? (combobox)
- Gosta de ouvir música? (combobox)
- Gosta de passear? (combobox)
- Aonde gosta de passear?
- Gosta de receber visitas? (combobox)
- Tem interesse em participar de eventos sociais ou passeios? (combobox)

---

## US014: Listar e Gerenciar Assistidos

**Como** gestor ou profissional de RH
**Quero** visualizar lista completa de assistidos cadastrados
**Para** gerenciar, editar, visualizar ou excluir registros

### Critérios de Sucesso
- Sistema exibe lista com foto, ID, nome e e-mail de cada assistido
- Campo de pesquisa para filtrar assistidos
- Botão "FILTROS" para filtros avançados
- Botão "GERAR RELATÓRIO" para impressão
- Botão "NOVO ASSISTIDO" para criar novo cadastro
- Colunas ordenáveis (USUÁRIO, AÇÕES)
- Menu de ações por assistido com 5 opções
- Paginação com controle de itens por página
- Total de registros exibido

### Ações Disponíveis por Assistido
1. **Visualizar** (ícone visibility) - Ver detalhes completos
2. **Editar** (ícone edit) - Modificar cadastro
3. **Tarefas/Aprovações** (ícone assignment_turned_in) - Gerenciar tarefas
4. **Copiar/Duplicar** (ícone content_paste) - Duplicar registro
5. **Excluir** (ícone delete) - Remover assistido

### Rota
`/listar-assistidos`

---

**Total**: 13 user stories (US002-US014)
**Rotas documentadas**: /criar-assistido, /listar-assistidos
