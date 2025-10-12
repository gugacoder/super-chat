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
| `GET` | `/funcionario/acessar/ativos` | - | 167 | Paginado completo (todos de uma vez) |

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

[📄 Documentação completa](./assistidos.md) *(em breve)*

| Método | Endpoint | Params | Resposta |
|--------|----------|--------|----------|
| `GET` | `/assistidos` | - | *A mapear* |
| `GET` | `/assistidos/{id}` | `id` | *A mapear* |

---

## 📊 Ponto Digital

[📄 Documentação completa](./ponto.md) *(em breve)*

| Método | Endpoint | Params | Resposta |
|--------|----------|--------|----------|
| `GET` | `/ponto/registros` | `data_inicio`, `data_fim` | *A mapear* |
| `GET` | `/ponto/relatorio-mensal` | `mes`, `ano` | *A mapear* |

---

## 📝 Relatórios Diários

[📄 Documentação completa](./relatorios.md) *(em breve)*

| Método | Endpoint | Params | Resposta |
|--------|----------|--------|----------|
| `GET` | `/relatorios` | `assistido_id`, `data` | *A mapear* |

---

## 📅 Escalas e Contratos

[📄 Documentação completa](./escalas.md) *(em breve)*

| Método | Endpoint | Params | Resposta |
|--------|----------|--------|----------|
| `GET` | `/escalas` | `data_inicio`, `data_fim` | *A mapear* |
| `GET` | `/contratos` | - | *A mapear* |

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

**Última atualização:** 2025-10-12
**Ver README.md para documentação completa**
