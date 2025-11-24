---
module: servicos
type: user_stories
domain: comercial
tags:
  - servicos
  - cuidados
  - configuracao
  - comercial
created_at: 2025-10-24
modified_at: 2025-11-18
---

# User Stories - Módulo Serviços

## US022: Criar Serviço de Cuidados

**Como** gestor comercial ou coordenador
**Quero** criar e configurar serviços de cuidados oferecidos pela empresa
**Para** padronizar os tipos de atendimento disponíveis e facilitar a criação de propostas e contratos

### Critérios de Sucesso

- Sistema gera automaticamente nome descritivo baseado nas configurações selecionadas
- Nome inclui tipo de atendimento, carga horária, período, dias e valor
- Nome é atualizado em tempo real conforme campos são alterados
- Campos de tempo e período são desabilitados para "Assistência de Supervisor"
- Opção "Dias a combinar" alterna entre seleção de dias específicos e frequência semanal
- Sistema valida tempo de assistência entre 1 e 24 horas
- Pelo menos um período (Diurno ou Noturno) deve ser selecionado
- Modal de confirmação é exibido antes de salvar
- Apenas serviços da unidade do usuário são gerenciados (multi-tenancy)
- Administradores podem selecionar qualquer unidade

### Campos Identificados

**Obrigatórios (*):**
- Tipo de Atendimento (dropdown: 8 opções)
- Tempo de Assistência (numérico 1-24 horas)
- Valor (monetário R$ 0.000,00)
- Diurno (checkbox)
- Noturno (checkbox)
- Ativo (slide toggle)
- Dias a Combinar (slide toggle)
- Incluir Feriados (slide toggle)
- Dias da Semana (checkboxes individuais, se não combinar)
- Vezes por Semana (radio 1-7, se combinar)

**Opcionais:**
- Identificador (texto, comentado)
- 44h Semanais (checkbox)
- Unidade (apenas para role 1)

**Automáticos:**
- Nome (gerado automaticamente)
- Tenant ID (do usuário logado)
- ID do Serviço (UUID)

**Tipos de Atendimento:**
1. Assistência ao Idoso (sigla: Id)
3. Assistência ao Adulto (sigla: Ad)
4. Assistência à Criança (sigla: Cr)
5. Assistência Hospitalar (sigla: Ho)
6. Assistência ao Lar (sigla: La)
7. Assistência de Supervisor (sigla: Sv) - campos especiais desabilitados
8. Assistência ao Banho (sigla: Ba)

**Dias da Semana:**
- Segunda (Sg)
- Terça (Tr)
- Quarta (Qa)
- Quinta (Qi)
- Sexta (Sx)
- Sábado (Sb)
- Domingo (Dm)

### Lógica de Geração de Nome

**Formato**: `[Sigla] - Cia [Diária] [X Horas] [(Período)] [- Combinar Xx] [(44h)] [- Dias] [- Identificador] (R$ Valor)`

**Exemplos:**
- `Id - Cia 12 Horas (Diurno) - Sg,Qa,Sx (R$ 1.500,00)`
- `Ad - Cia Diária 8 Horas (Noturno) - Combinar 3x (R$ 2.800,00)`
- `La - Cia 24 Horas (Diurno e Noturno) (44h) (R$ 5.200,00)`
- `Sv - Cia (R$ 800,00)` (supervisor não tem horas/período)

**Regras:**
1. Sempre inicia com sigla do tipo
2. "Diária" aparece apenas se "Dias a combinar" está ativo
3. Horas só aparece se tipo não é Supervisor
4. Período entre parênteses: "(Diurno)", "(Noturno)" ou "(Diurno e Noturno)"
5. "Combinar Xx" aparece se dias a combinar está ativo (X = vezes por semana)
6. "(44h)" aparece se checkbox está marcado
7. Siglas dos dias aparecem se dias específicos estão selecionados
8. Identificador opcional é anexado se preenchido
9. Valor sempre ao final entre parênteses

### Regras de Validação

**Front-End:**
- Tempo: mín 1, máx 24
- Pelo menos um checkbox de período deve estar marcado
- Se tipo = Supervisor (7): tempo, diurno, noturno e feriados desabilitados
- Se "Dias a combinar" = true: checkboxes de dias desabilitados, radio de frequência habilitado
- Se "Dias a combinar" = false: checkboxes de dias habilitados, radio de frequência desabilitado
- Modal de confirmação antes de enviar

**Back-End:**
- tenant_id obrigatório
- nome obrigatório
- atendimento obrigatório
- tempo opcional (vazio para supervisor)
- diurno, noturno obrigatórios (boolean convertido para 0/1)
- valor obrigatório
- ativo obrigatório
- dias_combinar, feriados obrigatórios
- todos os dias da semana obrigatórios (boolean)
- horas_semanais_44 obrigatório (boolean)
- identificador opcional
- vezes_semana opcional

### Rota
`/criar-servico` (criação)
`/criar-servico/:id` (edição)

### Fluxo Completo

1. Usuário seleciona tipo de atendimento
2. Sistema ajusta campos disponíveis (desabilita tempo/período se supervisor)
3. Usuário configura tempo, período, valor
4. Usuário ativa/desativa "Dias a combinar"
5. **Se combinar**: usuário seleciona frequência semanal (1-7x)
6. **Se não combinar**: usuário marca dias específicos da semana
7. Usuário opcionalmente marca "44h semanais"
8. Usuário opcionalmente ativa "Incluir feriados"
9. Sistema atualiza nome automaticamente a cada mudança
10. Usuário clica em "SALVAR"
11. Sistema exibe modal de confirmação
12. Usuário confirma
13. Sistema valida campos obrigatórios
14. Sistema converte booleanos para 0/1
15. Sistema salva no banco
16. Sistema exibe mensagem de sucesso

---

## US023: Listar e Gerenciar Serviços

**Como** gestor comercial
**Quero** visualizar lista de todos os serviços cadastrados
**Para** consultar, editar ou excluir serviços oferecidos pela empresa

### Critérios de Sucesso

- Lista exibe todos os serviços da unidade do usuário (multi-tenancy)
- Colunas exibidas: Unidade, Nome, Feriados (Sim/Não), Ativo (Sim/Não), Valor, Ações
- Pesquisa de texto livre funciona em todas as colunas
- Ordenação crescente/decrescente em qualquer coluna
- Paginação com controle de itens por página
- Botões de ação: Visualizar, Editar, Excluir
- Exclusão exige confirmação e faz soft delete
- Contador exibe total de registros encontrados

### Rota
`/listar-servicos`

### Ações Disponíveis

**Visualizar (ícone olho):**
- Rota: `/visualizar-servico/:id`
- Exibe detalhes completos do serviço

**Editar (ícone lápis):**
- Rota: `/criar-servico/:id`
- Carrega todos os dados no formulário
- Permite alterar configurações
- Botão "SALVAR" atualiza dados

**Excluir (ícone lixeira):**
- Exibe modal de confirmação
- Ao confirmar: soft delete no banco
- Atualiza listagem automaticamente

---

## US024: Editar Serviço Existente

**Como** gestor comercial
**Quero** editar configurações de um serviço existente
**Para** atualizar valores, períodos ou outras características conforme mudanças no negócio

### Critérios de Sucesso

- Sistema carrega todos os dados do serviço no formulário
- Campos podem ser alterados seguindo mesmas validações da criação
- Nome é regenerado automaticamente conforme alterações
- Modal de confirmação é exibido antes de salvar
- Sistema mantém histórico de alterações via logs
- Após salvar, formulário é limpo e retorna ao modo criação

### Rota
`/criar-servico/:id`

### Comportamentos Especiais

**Atualização de Nome:**
- Nome é recalculado em tempo real
- Reflete todas as mudanças de configuração
- Campo nome permanece desabilitado (somente leitura)

**Conversão de Dados:**
- Booleanos convertidos para 0/1 antes de enviar
- FormData usado para suportar arquivos futuros
- _method='put' adicionado ao FormData para Laravel

**Limpeza após Salvar:**
- Form.reset() limpa todos os campos
- FormData é recriado vazio
- editMode volta para false
- Form é recriado com valores padrão

---

## US025: Filtrar Serviços Ativos por Unidade

**Como** coordenador comercial
**Quero** filtrar apenas serviços ativos de uma unidade específica
**Para** utilizar na criação de propostas e contratos

### Critérios de Sucesso

- Endpoint retorna apenas serviços com ativo = true
- Filtro por unidade específica
- Usado para popular dropdowns em outras telas
- Performance otimizada para uso frequente

### Rota
`GET /api/v1/servico/acessar/ativos/{unidade}`

### Uso

Este endpoint é usado principalmente em:
- Tela de criação de propostas
- Tela de criação de contratos
- Qualquer tela que precise listar serviços disponíveis para seleção
