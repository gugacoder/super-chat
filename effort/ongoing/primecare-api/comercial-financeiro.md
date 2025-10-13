# Comercial, Contratos e Financeiro - API PrimeCare

> **Módulos de Gestão Comercial e Financeira** - Propostas, Serviços, Contratos, Contas a Pagar/Receber

**Última atualização:** 2025-10-12

---

## 📊 Visão Geral

Estes módulos gerenciam todo o ciclo comercial e financeiro:

**Ciclo Comercial:**
```
Proposta → Aprovação → Serviço → Contrato → Cobrança
```

**Estatísticas Atuais:**
- **1.276 propostas** (leads e orçamentos)
- **516 serviços** cadastrados (pacotes de atendimento)
- **202 contratos** ativos/inativos
- **140 contas a receber**
- **570 contas a pagar**
- **15 unidades** (matriz + franquias)

---

## Módulo Comercial

### 1. Listar Propostas

Todas as propostas comerciais (leads que solicitaram orçamento).

```
GET /api/proposta/acessar/todos
```

**Resposta:** Array com 1.276 registros

```json
[
  {
    "id": "uuid",
    "nome": "Nome do Lead",
    "whatsapp": "11999999999",
    "observacao": "Cuidador para mãe com Alzheimer, turno diurno",
    "tenant_id": 1,
    "created_at": "2024-06-28T21:38:25.000000Z",
    "updated_at": "2025-05-21T11:00:09.000000Z",
    "aprovado": "1",
    "valor": "6500.00",
    "motivo": 1,
    "atendimento": "3",
    "retomada": 0,
    "user_id": "uuid",
    "unidade": "Unidade Matriz",
    "configuracao_mensagens": null
  }
]
```

**Campos Importantes:**

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `nome` | string | Nome do lead/interessado |
| `whatsapp` | string | Telefone (canal principal de contato) |
| `observacao` | text | Necessidades descritas pelo lead |
| `aprovado` | string | "0"=Pendente, "1"=Aprovado, "2"=Rejeitado |
| `valor` | decimal | Valor proposto (R$) |
| `motivo` | int | Código do motivo da procura |
| `atendimento` | string | Tipo de atendimento desejado |
| `unidade` | string | Unidade responsável |

**Uso:**
- Funil de vendas e conversão
- Follow-up automatizado via WhatsApp
- Análise de motivos de procura
- NPS e satisfação

---

### 2. Listar Serviços

Pacotes de atendimento cadastrados (catálogo de produtos).

```
GET /api/servico/acessar/todos
```

**Resposta:** Paginada com 516 registros

```json
{
  "data": [
    {
      "id": "uuid",
      "tenant_id": 1,
      "nome": "12 Horas (Diurno) - Sg,Tr,Qa,Qi,Sx,Sb,Dm (R$ 6897)",
      "atendimento": "3",
      "tempo": 12,
      "diurno": 1,
      "noturno": 0,
      "valor": "6897.00",
      "ativo": 1,
      "dias_combinar": 0,
      "feriados": 0,
      "segunda": 1,
      "terca": 1,
      "quarta": 1,
      "quinta": 1,
      "sexta": 1,
      "sabado": 1,
      "domingo": 1,
      "horas_semanais_44": 0,
      "created_at": "2024-11-15T12:37:38.000000Z",
      "updated_at": "2025-09-17T13:11:05.000000Z",
      "identificador": null,
      "vezes_semana": "1",
      "deleted_at": null,
      "unidade": "Unidade Matriz"
    }
  ]
}
```

**Campos Importantes:**

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `nome` | string | Descrição do serviço (inclui valor) |
| `tempo` | int | Horas de atendimento (6, 12, 24) |
| `diurno`, `noturno` | boolean | Período do atendimento |
| `valor` | decimal | Preço mensal (R$) |
| `ativo` | boolean | 1 = disponível para venda |
| `segunda` a `domingo` | boolean | Dias da semana incluídos |
| `feriados` | boolean | Inclui feriados |
| `horas_semanais_44` | boolean | CLT 44h semanais |

**Dias da Semana:**
- `segunda`, `terca`, `quarta`, `quinta`, `sexta`, `sabado`, `domingo` = 1 (incluído)
- Usado para calcular valor proporcional

**Tipos de Atendimento Comuns:**
- 12x36 Diurno (12h trabalho, 36h descanso - dia)
- 12x36 Noturno
- 24x48 (24h trabalho, 48h descanso)
- 44 horas semanais (CLT padrão)

**Uso:**
- Gerar propostas comerciais
- Calcular valores de contratos
- Análise de produtos mais vendidos

---

## Módulo de Contratos

### 3. Listar Contratos

Contratos formalizados entre contratante e Cia Cuidadores.

```
GET /api/contrato
```

**Resposta:** Paginada com 202 registros

```json
{
  "data": [
    {
      "id": "uuid",
      "ultimo_numero": 1,
      "tenant_id": 1,
      "contratante_id": "uuid",
      "assistido_id": "uuid",
      "data_inicio": "08/04/2025",
      "obs_acordadas": "Início após aprovação médica",
      "arquivo_contrato": "https://ws.ciaprimecare.com.br/storage/contratos/uuid.pdf",
      "renovacao": "08/10/2025",
      "valor": 6897,
      "tipo_servico": 1,
      "turno": 4,
      "horas_trabalho": 12,
      "tipo_pagamento": 7,
      "created_at": "2025-04-08T19:37:24.000000Z",
      "updated_at": "2025-05-26T17:05:22.000000Z",
      "contrato_assinado": 1,
      "dias_usados": 30,
      "tipo": "recorrente",
      "contratante": {
        "id": "uuid",
        "nome": "Nome do Familiar",
        "num_celular": "32999999999",
        "email": "familiar@exemplo.com"
        // ... campos completos (ver assistidos.md)
      },
      "assistido": {
        "id": "uuid",
        "nome": "Nome do Assistido",
        "data_nascimento": "15/04/1940"
        // ... campos completos (ver assistidos.md)
      }
    }
  ]
}
```

**Campos Importantes:**

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `contratante_id` | uuid | FK para contratante (ver assistidos.md) |
| `assistido_id` | uuid | FK para assistido (ver assistidos.md) |
| `data_inicio` | string | Data de início do contrato (DD/MM/YYYY) |
| `renovacao` | string | Data de renovação |
| `valor` | decimal | Valor mensal (R$) |
| `arquivo_contrato` | url | PDF do contrato assinado |
| `contrato_assinado` | boolean | 1 = assinado, 0 = pendente |
| `tipo` | string | "recorrente" ou "temporario" |
| `dias_usados` | int | Dias de serviço já prestados |
| `horas_trabalho` | int | Horas diárias de trabalho |

**Tipo de Contrato:**
- `recorrente` - Contrato contínuo (renovação automática)
- `temporario` - Contrato pontual (prazo determinado)

**Uso:**
- Validar vigência antes de criar escala
- Calcular faturamento mensal
- Alertar contratos próximos à renovação
- Relatório de inadimplência

---

## Módulo Financeiro

### 4. Listar Contas a Receber

Contas a receber (receitas).

```
GET /api/financeiro/contas-receber
```

**Resposta:** Paginada com 140 registros

```json
{
  "data": [
    {
      "id": "uuid",
      "data_vencimento": "2025-10-10",
      "data_emissao": "2025-10-01",
      "valor": "6897.50",
      "multa_atraso": "103.46",
      "juros_mes": "1.00",
      "num_documento": "NF-001234",
      "observacao": "Mensalidade outubro/2025",
      "conta_gerencial_id": "uuid",
      "tenant_id": 1,
      "tipo": "CLIENTE",
      "status": "Pendente",
      "data_pagamento": null,
      "valor_liquido": "6897.50",
      "conta_gerencial": {
        "codigo": "1.01.001",
        "descricao": "Receita Prestação de Serviços",
        "entrada_receita": 1
      }
    }
  ]
}
```

**Campos Importantes:**

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `data_vencimento` | date | Data de vencimento |
| `data_pagamento` | date | Data do pagamento efetivo |
| `valor` | decimal | Valor original (R$) |
| `multa_atraso` | decimal | Multa por atraso (R$) |
| `juros_mes` | decimal | Juros mensal (%) |
| `valor_liquido` | decimal | Valor final a receber |
| `status` | string | "Pendente", "Paga", "Vencida" |
| `num_documento` | string | Número da NF/recibo |

**Status Possíveis:**
- `Pendente` - Aguardando pagamento
- `Paga` - Recebido
- `Vencida` - Atrasado
- `Cancelada` - Cancelado

**Uso:**
- Fluxo de caixa e inadimplência
- Disparar cobranças via WhatsApp
- Dashboard financeiro
- Conciliação bancária

---

### 5. Listar Contas a Pagar

Contas a pagar (despesas).

```
GET /api/financeiro/contas-pagar
```

**Resposta:** Paginada com 570 registros

```json
{
  "data": [
    {
      "id": "uuid",
      "data_vencimento": "2025-10-15",
      "data_emissao": "2025-10-01",
      "valor": "1487.13",
      "num_documento": "Folha-10/2025",
      "observacao": "Salário guardião - Mat 294",
      "conta_gerencial_id": "uuid",
      "tenant_id": 1,
      "tipo": "FORNECEDOR",
      "status": "Pendente",
      "data_pagamento": null,
      "valor_liquido": "1487.13",
      "conta_gerencial": {
        "codigo": "3.01.001",
        "descricao": "Folha de Pagamento",
        "entrada_despesa": 1
      }
    }
  ]
}
```

**Estrutura idêntica a Contas a Receber**, mas com despesas.

**Categorias Comuns (Conta Gerencial):**
- Folha de pagamento (guardiões)
- Encargos trabalhistas
- Marketing e publicidade
- Aluguel e contas de consumo
- Impostos e taxas

**Uso:**
- Controle de despesas
- Provisão de folha de pagamento
- Fluxo de caixa
- DRE (Demonstração de Resultado)

---

## Módulo de Unidades

### 6. Listar Unidades

Unidades da empresa (matriz + franquias).

```
GET /api/unidade
```

**Resposta:** Array com 15 registros

```json
[
  {
    "id": 1,
    "nome": "Unidade Matriz",
    "cnpj_empresa": "14.983.244/0001-46",
    "email": "rachel@ciacuidadores.com.br",
    "nome_responsavel": "Rachel Menezes",
    "dt_abertura": "2012-01-01",
    "ativo": 1,
    "data_inicio": "2012-01-01",
    "data_renovacao": "2050-01-01",
    "documento": "https://ws.ciaprimecare.com.br/storage/.../documento.pdf",
    "contrato": "https://ws.ciaprimecare.com.br/storage/.../contrato.pdf",
    "nome_rua": "Rua Paula Lima",
    "numero": 243,
    "cep": "36015160",
    "cidade": "Juiz de Fora",
    "bairro": "Centro",
    "estado": "MG",
    "instagram": "cia.cuidadores",
    "razao_social": "Cia Cuidadores Ltda",
    "filiais": [
      {
        "id": 8,
        "nome": "Rachel C M Pereira e Cia LTDA",
        "cnpj_empresa": "35.479.231/0001-04",
        "cidade": "Juiz de Fora",
        "ativo": 1
        // ... mesmos campos
      }
    ],
    "parent": null
  }
]
```

**Campos Importantes:**

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `nome` | string | Nome da unidade/franquia |
| `cnpj_empresa` | string | CNPJ da empresa |
| `nome_responsavel` | string | Responsável legal |
| `dt_abertura` | date | Data de abertura |
| `ativo` | boolean | 1 = operando, 0 = inativa |
| `filiais` | array | Filiais vinculadas (se for matriz) |
| `parent` | object | Matriz (se for filial) |
| `instagram` | string | Handle do Instagram |

**Hierarquia:**
- **Unidade Matriz** (parent: null) tem várias **filiais** (parent: matriz)
- Campo `tenant_id` em outros endpoints referencia a unidade

**Uso:**
- Multi-tenancy (isolamento de dados)
- Relatórios por unidade
- Comissões de franquias
- Dashboard consolidado vs por unidade

---

## Casos de Uso

### 1. Funil de Vendas Automatizado

```python
import requests

TOKEN = "seu_token"
headers = {"Authorization": f"Bearer {TOKEN}", "token": TOKEN}

# Buscar propostas pendentes (aprovado = "0")
propostas = requests.get(
    "https://ws.ciaprimecare.com.br/api/proposta/acessar/todos",
    headers=headers
).json()

pendentes = [p for p in propostas if p['aprovado'] == "0"]

# Para cada pendente, verificar tempo de espera
from datetime import datetime, timedelta

for proposta in pendentes:
    criacao = datetime.fromisoformat(proposta['created_at'].replace('Z', ''))
    dias_espera = (datetime.now() - criacao).days

    if dias_espera == 1:  # 24h depois
        enviar_whatsapp_follow_up_1(proposta['whatsapp'], proposta['nome'])
    elif dias_espera == 3:  # 3 dias depois
        enviar_whatsapp_follow_up_2(proposta['whatsapp'], proposta['nome'])
    elif dias_espera == 7:  # 1 semana depois
        enviar_whatsapp_final(proposta['whatsapp'], proposta['nome'])
```

### 2. Alerta de Contratos Próximos à Renovação

```python
# Buscar contratos com renovação em 30 dias
contratos = requests.get(url_contratos, headers=headers).json()['data']

proximos_renovacao = []
for contrato in contratos:
    if contrato['renovacao']:
        renovacao = datetime.strptime(contrato['renovacao'], '%d/%m/%Y')
        dias_para_renovacao = (renovacao - datetime.now()).days

        if 0 < dias_para_renovacao <= 30:
            proximos_renovacao.append(contrato)

# Notificar contratante
for contrato in proximos_renovacao:
    mensagem = f"""
    🔔 RENOVAÇÃO DE CONTRATO

    Olá {contrato['contratante']['nome']}!

    O contrato de cuidados de {contrato['assistido']['nome']}
    vence em {contrato['renovacao']}.

    Gostaria de renovar? Responda SIM para confirmar.
    """
    enviar_whatsapp(contrato['contratante']['num_celular'], mensagem)
```

### 3. Dashboard Financeiro em Tempo Real

```python
# Buscar contas a receber e pagar
contas_receber = requests.get(url_receber, headers=headers).json()['data']
contas_pagar = requests.get(url_pagar, headers=headers).json()['data']

# Calcular saldo do mês
mes_atual = datetime.now().month
ano_atual = datetime.now().year

receitas_mes = sum(
    float(c['valor_liquido'])
    for c in contas_receber
    if datetime.fromisoformat(c['data_vencimento']).month == mes_atual
       and c['status'] == 'Paga'
)

despesas_mes = sum(
    float(c['valor_liquido'])
    for c in contas_pagar
    if datetime.fromisoformat(c['data_vencimento']).month == mes_atual
       and c['status'] == 'Paga'
)

saldo_mes = receitas_mes - despesas_mes

# Taxa de inadimplência
vencidas = len([c for c in contas_receber if c['status'] == 'Vencida'])
taxa_inadimplencia = (vencidas / len(contas_receber)) * 100

print(f"Receitas: R$ {receitas_mes:,.2f}")
print(f"Despesas: R$ {despesas_mes:,.2f}")
print(f"Saldo: R$ {saldo_mes:,.2f}")
print(f"Inadimplência: {taxa_inadimplencia:.1f}%")
```

### 4. Cobrança Automática via WhatsApp

```python
# Buscar contas vencidas
hoje = datetime.now()
contas_vencidas = [
    c for c in contas_receber
    if c['status'] == 'Vencida' and
       datetime.fromisoformat(c['data_vencimento']) < hoje
]

for conta in contas_vencidas:
    dias_atraso = (hoje - datetime.fromisoformat(conta['data_vencimento'])).days

    # Buscar contratante (vincular com contrato)
    contrato = buscar_contrato_por_conta(conta)
    contratante = contrato['contratante']

    if dias_atraso == 1:  # 1 dia de atraso
        mensagem = f"""
        🔔 LEMBRETE DE PAGAMENTO

        Olá {contratante['nome']}!

        O pagamento da mensalidade venceu ontem ({conta['data_vencimento']}).
        Valor: R$ {conta['valor_liquido']}

        Por favor, regularize para manter o serviço ativo.
        """
    elif dias_atraso == 7:  # 1 semana
        mensagem = f"""
        ⚠️ PAGAMENTO EM ATRASO

        {contratante['nome']}, identificamos 7 dias de atraso.
        Valor + multa: R$ {float(conta['valor']) + float(conta['multa_atraso']):.2f}

        Entre em contato para evitar suspensão do serviço.
        """

    enviar_whatsapp(contratante['num_celular'], mensagem)
```

### 5. Análise de Produtos Mais Vendidos

```python
# Buscar todos os contratos
contratos = requests.get(url_contratos, headers=headers).json()['data']

# Agrupar por tipo de serviço (horas_trabalho)
from collections import Counter

tipos_servico = Counter(c['horas_trabalho'] for c in contratos if c['contrato_assinado'])

# Top 3 serviços
top_servicos = tipos_servico.most_common(3)

for horas, quantidade in top_servicos:
    print(f"{horas}h: {quantidade} contratos")

# Uso: Ajustar estratégia comercial, focar marketing nos serviços mais vendidos
```

---

## Integrações Importantes

### Fluxo Completo: Proposta → Contrato → Cobrança

```python
# 1. Lead entra (Proposta)
proposta = {
    "nome": "Maria Silva",
    "whatsapp": "32999999999",
    "observacao": "Mãe com Alzheimer, 12h diurno"
}
# POST /api/proposta (não documentado - apenas GET)

# 2. Comercial aprova e cria Contrato
# Vincula: contratante + assistido + serviço
contrato = {
    "contratante_id": "uuid",
    "assistido_id": "uuid",
    "valor": 6897,
    "horas_trabalho": 12,
    "data_inicio": "01/11/2025"
}
# POST /api/contrato (não documentado)

# 3. Sistema gera Conta a Receber automaticamente
conta_receber = {
    "data_vencimento": "10/11/2025",
    "valor": 6897,
    "tipo": "CLIENTE",
    "contrato_id": contrato['id']
}

# 4. Guardião é escalado (ver escalas.md - próximo)
# 5. Folha de pagamento gera Conta a Pagar
# 6. Relatório diário enviado ao contratante
```

---

## Limitações e Considerações

**Dados Sensíveis:**
- Valores de contratos e financeiros → confidenciais
- LGPD: não expor dados financeiros de clientes
- Implement audit trail de acessos

**Performance:**
- Contas a pagar/receber podem crescer muito (570+)
- Implementar paginação e filtros por data
- Cache para dashboards (TTL 5-10 min)

**Inconsistências:**
- Datas em formatos mistos (DD/MM/YYYY vs YYYY-MM-DD)
- Status como string ("Paga", "Pendente") - sensível a capitalização

**Multi-tenancy:**
- Sempre filtrar por `tenant_id` (unidade)
- Relatórios consolidados precisam somar todas as unidades

---

## Próximos Passos

- [ ] Mapear endpoints de **criação** de proposta/contrato
- [ ] Mapear endpoint de **faturamento** (geração de NF)
- [ ] Documentar fluxo de **renovação** automática de contratos
- [ ] Implementar webhook de pagamento (PIX/boleto)
- [ ] Criar relatório de comissões por unidade/franquia
- [ ] Integrar com gateway de pagamento

---

**Documentado por:** CODR Studio
**Data:** 2025-10-12
**Dados reais:** 1.276 propostas, 516 serviços, 202 contratos, 140 contas a receber, 570 contas a pagar, 15 unidades

[← Voltar ao README](./README.md) | [Referência Rápida →](./endpoints.md)
