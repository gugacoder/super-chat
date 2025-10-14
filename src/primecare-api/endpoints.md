# PrimeCare API - Referência Rápida de Endpoints

> Guia compacto para implementação. Para documentação completa, veja os arquivos específicos por módulo.

**Base URL:** `https://ws.ciaprimecare.com.br/api/`

**Headers obrigatórios em todas as chamadas:**
```
Authorization: Bearer {token}
token: {token}
Accept: application/json
```

---

## Autenticação

| Método | Endpoint | Params | Resposta |
|--------|----------|--------|----------|
| `POST` | `/auth/login` | `email`, `password` | `token`, `data` |

---

## 🎯 Candidatos / Recrutamento

[📄 Documentação completa](./candidatos.md)

| Método | Endpoint | Params | Registros | Resposta |
|--------|----------|--------|-----------|----------|
| `GET` | `/candidato/curriculos` | - | 4.487 | Paginado (`data`, `total`, `per_page`) |
| `GET` | `/candidato/entrevistas` | - | 1.047 | Array direto |
| `GET` | `/candidato/admitidos` | - | 74 | Array direto |

**Campos principais:**
- `nome`, `telefone`, `cpf`, `data_nascimento`
- `formacao`, `tem_experiencia_cuidando`
- `aprovado`, `convocado`, `nao_compareceu_entrevista_counter`
- `disponibilidade_horario`, `disponibilidade_inicio`

---

## 👔 Funcionários / Guardiões

[📄 Documentação completa](./funcionarios.md)

| Método | Endpoint | Params | Registros | Resposta |
|--------|----------|--------|-----------|----------|
| `GET` | `/funcionario/acessar/todos` | - | 720 | Paginado (15/página) |
| `GET` | `/funcionario/acessar/ativos` | - | 167 | Paginado (15/página) |
| `GET` | `/funcionario/{id}` | `{id}` (UUID) | 1 | Objeto único |

**Campos principais:**
- `nome`, `email`, `cpf`, `data_nascimento`
- `funcao.eh_guardiao`, `escala`
- `salario`, `chave_pix`, `matricula`
- `dependentes[]`, `ativo`

**Filtros client-side:**
- Aniversariantes: filtrar por mês de `data_nascimento`
- Guardiões: `funcao.eh_guardiao === 1`

---

## 👴 Assistidos / Clientes

[📄 Documentação completa](./assistidos.md)

| Método | Endpoint | Params | Registros | Resposta |
|--------|----------|--------|-----------|----------|
| `GET` | `/assistido/listar/todos` | - | 186 | Array direto |
| `GET` | `/assistido/listar/ativos` | - | 81 | Array direto |
| `GET` | `/contratante/listar/todos` | - | 260 | Array direto |

**Campos principais (Assistidos):**
- `nome`, `cpf`, `data_nascimento`, `sexo`
- `diagnostico` (objeto aninhado com condições médicas)
- `contratante_id`, `latitude`, `longitude`
- `como_chegar`, `ativo`

**Dados médicos críticos (diagnostico):**
- `nome` (diagnósticos), `usa_frauda`, `deambula`
- `diabetico`, `insulina`, `glicemia_capilar`
- `rotina` (texto completo da rotina de cuidados)

---

## 💼 Comercial e Contratos

[📄 Documentação completa](./comercial-financeiro.md)

| Método | Endpoint | Params | Registros | Resposta |
|--------|----------|--------|-----------|----------|
| `GET` | `/proposta/acessar/todos` | - | 1.276 | Array direto |
| `GET` | `/servico/acessar/todos` | - | 516 | Paginado |
| `GET` | `/contrato` | - | 202 | Paginado |
| `GET` | `/unidade` | - | 15 | Array direto |

**Campos principais:**
- Propostas: `nome`, `whatsapp`, `aprovado`, `valor`
- Serviços: `nome`, `tempo`, `diurno`, `noturno`, `valor`
- Contratos: `contratante`, `assistido`, `valor`, `tipo`
- Unidades: `nome`, `cnpj_empresa`, `filiais[]`

---

## 💰 Financeiro

[📄 Documentação completa](./comercial-financeiro.md)

| Método | Endpoint | Params | Registros | Resposta |
|--------|----------|--------|-----------|----------|
| `GET` | `/financeiro/contas-receber` | - | 140 | Paginado |
| `GET` | `/financeiro/contas-pagar` | - | 570 | Paginado |

**Campos principais:**
- `data_vencimento`, `data_pagamento`, `valor`
- `status` ("Pendente", "Paga", "Vencida")
- `multa_atraso`, `juros_mes`, `valor_liquido`
- `conta_gerencial` (objeto com categoria)

---

## 📅 Escalas e Ponto Digital

[📄 Documentação completa](./escalas-ponto.md)

| Método | Endpoint | Params | Resposta |
|--------|----------|--------|----------|
| `GET` | `/escala/show-guardiao/{funcionario_id}` | `funcionario_id` | Escala do dia + assistido |
| `GET` | `/ponto/show` | `funcionario_id`, `startDate`, `endDate` | Array de registros de ponto |

**Campos principais (Escala):**
- `todayScale` - Escala de hoje
- `startDate`, `endDate` - Horário do plantão
- `assistido` - Dados completos do assistido
- `recurrence` - Regra de recorrência (iCal)
- `buttonsToShow` - Botões de ponto disponíveis

**Campos principais (Ponto):**
- `data_hora` - Timestamp do registro
- `tipo` - "entrada" ou "saida"
- `tipo_intervalo` - "plantao", "almoco", "cafe_manha", etc.
- `latitude`, `longitude` - Geolocalização (opcional)

---

## Códigos de Resposta HTTP

| Código | Significado |
|--------|-------------|
| `200` | Sucesso |
| `401` | Token inválido/expirado - fazer novo login |
| `404` | Endpoint não encontrado |
| `429` | Rate limit excedido - aguardar |
| `500` | Erro interno do servidor |

---

## Exemplo de Uso Completo

```bash
# 1. Autenticar
TOKEN=$(curl -s -X POST "https://ws.ciaprimecare.com.br/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"email":"seu@email.com","password":"senha"}' | \
  jq -r '.token')

# 2. Consultar currículos
curl "https://ws.ciaprimecare.com.br/api/candidato/curriculos" \
  -H "Authorization: Bearer $TOKEN" \
  -H "token: $TOKEN" \
  -H "Accept: application/json" | jq .

# 3. Consultar funcionários ativos
curl "https://ws.ciaprimecare.com.br/api/funcionario/acessar/ativos" \
  -H "Authorization: Bearer $TOKEN" \
  -H "token: $TOKEN" \
  -H "Accept: application/json" | jq .

# 4. Consultar funcionário específico por ID
curl "https://ws.ciaprimecare.com.br/api/funcionario/89cef7b1-3e92-4a99-89ca-691d789832f0" \
  -H "Authorization: Bearer $TOKEN" \
  -H "token: $TOKEN" \
  -H "Accept: application/json" | jq .
```

---

## Dicas de Implementação

**Rate Limiting:**
- Implementar retry com backoff exponencial
- Monitorar headers `X-RateLimit-*`

**Caching:**
- Candidatos: TTL 5-10 min
- Funcionários: TTL 15 min
- Assistidos: TTL 5 min

**Erros:**
- 401 → Renovar token automaticamente
- 429 → Aguardar e retentar
- 500 → Log + alertar equipe

**Performance:**
- Endpoints retornam todos os registros
- Filtrar localmente quando possível
- Usar paginação client-side se necessário

---

**Última atualização:** 2025-10-13
**Ver README.md para documentação completa**
