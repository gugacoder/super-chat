# PrimeCare API - Documentação

> **Sistema de Gestão da Cia Cuidadores**
> Documentação completa das rotas de consulta para integração, dashboards e relatórios

**Base URL:** `https://ws.ciaprimecare.com.br/api/`
**Autenticação:** JWT Bearer Token
**Última atualização:** 2025-10-12

---

## 📋 Índice

- [Visão Geral](#visão-geral)
- [Autenticação](#autenticação)
- [Endpoints por Módulo](#endpoints-por-módulo)
- [Referência Rápida](#referência-rápida)
- [Boas Práticas](#boas-práticas)
- [Suporte](#suporte)

---

## Visão Geral

Esta documentação cobre **exclusivamente as rotas de consulta (GET)** da API PrimeCare, focadas em:

- ✅ **Dashboards e relatórios** - Visualização de dados
- ✅ **Integrações de leitura** - Consumo de dados do sistema
- ✅ **Analytics e BI** - Extração para análise
- ❌ **Transações** - Criação/edição de registros (não documentadas aqui)

### 🎯 Casos de Uso

**Para a Raquel e equipe:**
- Automatizar recrutamento com IA
- Gerar relatórios de performance
- Criar dashboards de gestão
- Integrar WhatsApp com dados do sistema
- Extrair insights para tomada de decisão

**Stack recomendada:**
- **Workflows:** n8n (automação no-code)
- **IA:** OpenAI GPT-4, Claude API
- **Dashboards:** Streamlit, Metabase
- **Mensageria:** WhatsApp Business API

---

## Autenticação

### Como Autenticar

```bash
# 1. Fazer login
curl -X POST "https://ws.ciaprimecare.com.br/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "seu@email.com",
    "password": "sua_senha"
  }'
```

**Resposta:**
```json
{
  "token": "eyJ0eXAiOiJKV1QiLCJhbGci...",
  "data": { ... }
}
```

### Usar o Token

⚠️ **O sistema exige DOIS headers de autenticação:**

```bash
curl "https://ws.ciaprimecare.com.br/api/{endpoint}" \
  -H "Authorization: Bearer {token}" \
  -H "token: {token}" \
  -H "Accept: application/json"
```

- `Authorization: Bearer {token}` - Padrão JWT
- `token: {token}` - Header customizado Laravel

**Ambos são obrigatórios!**

---

## Endpoints por Módulo

### 🎯 Candidatos e Recrutamento
> **Prioridade Alta** - Automatização de seleção

- [**📄 Documentação Completa**](./candidatos.md)
- Currículos recebidos (4.487 registros)
- Candidatos agendados para entrevista
- Candidatos admitidos no processo

**Estatísticas:**
- 35 pessoas/dia marcando candidatura
- 1.047 candidatos em processo de entrevista
- 74 candidatos admitidos pendentes de contratação

---

### 👔 Funcionários / Guardiões
> Cuidadores ativos da empresa

- [**📄 Documentação Completa**](./funcionarios.md) *(em construção)*
- 167 funcionários ativos
- Dados completos de perfil
- Escalas e disponibilidade
- Contratos e pagamentos

---

### 👴 Assistidos / Clientes
> Idosos sob cuidado

- [**📄 Documentação Completa**](./assistidos.md) *(em breve)*
- Perfil do assistido
- Histórico de cuidados
- Relatórios diários
- Contratos de serviço

---

### 📊 Ponto Digital
> Registro de jornada dos guardiões

- [**📄 Documentação Completa**](./ponto.md) *(em breve)*
- Registros diários
- Relatórios mensais para financeiro
- Controle de premiação

---

### 📝 Relatórios Diários
> Evolução dos assistidos

- [**📄 Documentação Completa**](./relatorios.md) *(em breve)*
- Relatórios 2x/dia
- Dados para humanização com IA
- Histórico de atividades

---

### 📅 Escalas e Contratos
> Gestão operacional

- [**📄 Documentação Completa**](./escalas.md) *(em breve)*
- Escalas de trabalho
- Matching guardião ↔ assistido
- Contratos ativos

---

## Referência Rápida

Para consulta durante implementação, veja:

📌 **[endpoints.md](./endpoints.md)** - Guia rápido com todos os endpoints
_(método | rota | params | resposta)_

---

## Boas Práticas

### Rate Limiting
- **Limite:** 60 requisições
- **Janela:** ~1 minuto (presumido)
- **Headers:** `X-RateLimit-Limit`, `X-RateLimit-Remaining`

### Caching
Recomendado para endpoints que retornam grandes volumes:
- Candidatos: 4.487 registros
- Funcionários: 167 registros
- TTL sugerido: 5-15 minutos

### Paginação
- Currículos retornam paginado
- Outros endpoints retornam array completo
- Filtrar localmente quando necessário

### Segurança
⚠️ **Sistema de PRODUÇÃO**
- Apenas rotas GET documentadas
- Dados LGPD (saúde) - manter sigilo
- Tokens expiram - implementar refresh
- Nunca commitar credenciais

---

## Arquitetura

```
Frontend (Angular SPA)
    ↓ chama
API REST (Laravel + JWT)
    ↓ acessa
Banco de Dados (MySQL)
```

- **Frontend:** Angular 15+ com lazy loading
- **Backend:** Laravel 9+ com tymon/jwt-auth
- **Servidor:** Apache 2.4.52 (Ubuntu)
- **SSL:** Let's Encrypt

---

## Ferramentas de Desenvolvimento

### Script Playwright
Automatiza login e captura requisições de rede:

```bash
python ./.tmp/capture_api.py
```

Gera:
- Screenshots das páginas
- JSON com requisições capturadas
- Tokens JWT válidos

### Postman Collection
_(em construção)_

---

## Roadmap de Documentação

- [x] Autenticação JWT
- [x] Candidatos / Recrutamento
- [x] Funcionários / Aniversariantes
- [ ] Funcionários / Escalas
- [ ] Assistidos / Clientes
- [ ] Ponto Digital
- [ ] Relatórios Diários
- [ ] Contratos
- [ ] Whats Business API

---

## Suporte

**Credenciais:** Ver `../../atlas/dots/Acessos.md`
**Contexto do Projeto:** Ver `../../effort/on/Perfil do Cliente.md`
**Notas da Reunião:** Ver `../../calendar/2025-10-08-Conversa com Raquei.md`

**Issues:** Para reportar erros ou sugerir melhorias, documente em `../../+/`

---

**Documentado por:** CODR Studio
**Cliente:** Cia Cuidadores
**Projeto:** Transformação Digital com IA
