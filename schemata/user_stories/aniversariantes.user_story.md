---
module: aniversariantes
type: user_stories
domain: recursos-humanos
tags:
  - funcionarios
  - rh
  - gestao-pessoas
  - celebracoes
created_at: 2025-10-24
modified_at: 2025-11-18
---

# User Stories - Módulo Aniversariantes

> **Documento de Engenharia Reversa**
> **Módulo**: Aniversariantes
> **Data**: 2025-10-24
> **Sistema**: PrimeCare - Cia Cuidadores

---

## US017: Visualizar Aniversariantes do Mês

**Como** gestor de RH ou coordenador
**Quero** visualizar os funcionários aniversariantes de um mês específico
**Para** planejar celebrações e reconhecimentos de aniversário na empresa

### Critérios de Sucesso
- Sistema exibe apenas funcionários ativos da unidade do usuário
- Lista mostra foto, nome, e-mail, data de nascimento e idade
- Filtro padrão mostra aniversariantes do mês atual automaticamente
- Permite trocar o mês visualizado através de dropdown
- Calcula idade automaticamente baseado no ano atual
- Exibe imagem padrão quando funcionário não possui foto cadastrada
- Permite ordenar lista por qualquer coluna (nome, data, dia, idade)
- Indicador de carregamento é exibido durante busca de dados
- Mensagens de erro são exibidas em caso de falha

### Campos Identificados

**Exibidos na Listagem:**
- Foto do funcionário (com fallback para imagem padrão)
- Nome completo
- E-mail
- Data de nascimento (formato DD/MM/AAAA)
- Dia do nascimento (apenas o dia)
- Idade (calculada automaticamente)

**Filtro:**
- Mês (dropdown com opções de Janeiro a Dezembro)

**Automáticos:**
- Tenant ID (do usuário logado)
- Status (apenas ativos)
- Mês atual (filtro inicial)
- Cálculo de idade

### Rota
`/aniversariantes`

### Permissões
- Requer autenticação
- Requer permissão `viewAny` para funcionários
- Aplica filtro automático por tenant_id

### Observações Técnicas
- **API Endpoint**: `GET /api/funcionario/acessar/ativos`
- **Retorno**: Lista paginada com até 999999 registros (sem paginação real)
- **Ordenação**: Por nome ascendente por padrão
- **Relacionamentos**: Inclui dados de dependentes e função
- **Filtro local**: Aplicado no frontend por mês de nascimento
- **Multi-tenancy**: Garantido através de middleware no backend

---

**Total**: 1 user story (US017)
**Rotas documentadas**: /aniversariantes
**Última atualização**: 2025-10-24