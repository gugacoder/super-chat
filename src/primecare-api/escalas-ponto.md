# Escalas e Ponto Digital - API PrimeCare

> **Módulos de Gestão Operacional** - Escalas de trabalho e registro de ponto

**Última atualização:** 2025-10-12

---

## 📊 Visão Geral

Estes módulos gerenciam a operação dia-a-dia:
- **Escalas**: Alocação de guardiões para assistidos (quem cuida de quem e quando)
- **Ponto Digital**: Registro de jornada (entrada/saída e intervalos)

**Como funciona:**
```
Contrato → Escala → Guardião trabalha → Registra ponto → Gera relatório → Fatura cliente
```

---

## Módulo de Escalas

### 1. Buscar Escala do Guardião

Retorna a escala atual de um guardião específico.

```
GET /api/escala/show-guardiao/{funcionario_id}
```

**Parâmetros:**
- `funcionario_id` (path) - UUID do funcionário/guardião

**Resposta:**

```json
{
  "todayScale": {
    "id": "uuid",
    "tenant_id": 1,
    "assistido_id": "uuid",
    "funcionario_id": "uuid",
    "startDate": "2025-10-12 07:00:00",
    "endDate": "2025-10-12 19:00:00",
    "dayLong": 0,
    "description": null,
    "title": "Nome do Assistido",
    "recurrence": "FREQ=DAILY;INTERVAL=2",
    "recurrenceException": "20250817T070000,20250831T070000",
    "turnoId": 1,
    "ocorrenciaId": null,
    "created_at": "2025-08-12T18:39:05.000000Z",
    "updated_at": "2025-10-04T15:18:11.000000Z",
    "escala_id_referente": null,
    "troca_plantao_id": null,
    "assistido": {
      "id": "uuid",
      "nome": "Nome do Assistido",
      "apelido": "Sr. João",
      "data_nascimento": "06/08/1932",
      "numero_celular": "(32) 99999-9999",
      "logradouro": "Rua Exemplo",
      "numero_endereco": 48,
      "cidade": "Juiz de Fora",
      "bairro": "Centro",
      "como_chegar": "Ônibus 422, descer em frente...",
      "latitude": -21.756590,
      "longitude": -43.341140,
      "ativo": 1,
      "matricula": 60
      // ... outros campos (ver assistidos.md)
    }
  },
  "buttonsToShow": [
    "inicio_plantao",
    "fim_plantao",
    "inicio_cafe_manha",
    "fim_cafe_manha",
    "inicio_almoco",
    "fim_almoco",
    "inicio_cafe_tarde",
    "fim_cafe_tarde",
    "inicio_janta",
    "fim_janta"
  ],
  "scaleEnded": false
}
```

**Campos Importantes:**

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `todayScale` | object | Escala de hoje do guardião |
| `startDate` | datetime | Hora de início do plantão |
| `endDate` | datetime | Hora de término do plantão |
| `assistido_id` | uuid | FK para assistido |
| `funcionario_id` | uuid | FK para funcionário/guardião |
| `recurrence` | string | Regra de recorrência (iCal RFC 5545) |
| `recurrenceException` | string | Datas de exceção (folgas) |
| `dayLong` | boolean | 0 = horário específico, 1 = dia inteiro |
| `turnoId` | int | ID do turno (1=diurno, 2=noturno, etc.) |
| `assistido` | object | Dados completos do assistido |
| `buttonsToShow` | array | Botões de ponto disponíveis |
| `scaleEnded` | boolean | Se o plantão já terminou |

**Recorrência (RFC 5545):**
- `FREQ=DAILY;INTERVAL=1` - Todos os dias
- `FREQ=DAILY;INTERVAL=2` - Dia sim, dia não (12x36)
- `FREQ=WEEKLY;BYDAY=MO,WE,FR` - Segunda, quarta e sexta

**Exemplo de recurrenceException:**
```
20250817T070000,20250831T070000,20250918T070000
```
= Folgas em 17/08, 31/08 e 18/09

**Uso:**
- App mobile do guardião (mostra escala do dia)
- Sistema de notificações (lembrar guardião de trabalhar)
- Validar se guardião pode bater ponto (só se tiver escala)

---

## Módulo de Ponto Digital

### 2. Buscar Registros de Ponto

Retorna os registros de ponto de um funcionário em um período.

```
GET /api/ponto/show?funcionario_id={id}&startDate={date}&endDate={date}
```

**Parâmetros (query string):**
- `funcionario_id` (obrigatório) - UUID do funcionário
- `startDate` (obrigatório) - Data/hora início (formato: `YYYY-MM-DD HH:MM:SS`)
- `endDate` (obrigatório) - Data/hora fim (formato: `YYYY-MM-DD HH:MM:SS`)

**Resposta:** Array de registros

```json
[
  {
    "id": "uuid",
    "startDate": "2025-10-12 07:00:00",
    "endDate": "2025-10-12 19:00:00",
    "data_hora": "2025-10-12 07:02:06",
    "latitude": -21.756590,
    "longitude": -43.341140,
    "tipo": "entrada",
    "tipo_intervalo": "plantao",
    "funcionario_id": "uuid",
    "assistido_id": "uuid",
    "created_at": "2025-10-12T10:02:07.000000Z",
    "updated_at": "2025-10-12T10:02:07.000000Z"
  },
  {
    "id": "uuid",
    "data_hora": "2025-10-12 07:02:15",
    "tipo": "saida",
    "tipo_intervalo": "cafe_manha",
    "latitude": null,
    "longitude": null
    // ... mesmos campos
  },
  {
    "id": "uuid",
    "data_hora": "2025-10-12 07:43:32",
    "tipo": "entrada",
    "tipo_intervalo": null,
    "latitude": null,
    "longitude": null
    // ... retorno do café da manhã
  }
]
```

**Campos Importantes:**

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `data_hora` | datetime | Momento exato do registro |
| `tipo` | string | "entrada" ou "saida" |
| `tipo_intervalo` | string | Tipo de intervalo (ver tabela abaixo) |
| `latitude`, `longitude` | float | Geolocalização (se ativado) |
| `funcionario_id` | uuid | FK para funcionário |
| `assistido_id` | uuid | FK para assistido |
| `startDate`, `endDate` | datetime | Período da escala |

**Tipos de Intervalo:**

| Código | Descrição | Uso |
|--------|-----------|-----|
| `plantao` | Início/fim do plantão | Entrada/saída principal |
| `cafe_manha` | Café da manhã | Intervalo refeição |
| `almoco` | Almoço | Intervalo refeição |
| `cafe_tarde` | Café da tarde | Intervalo refeição |
| `janta` | Janta | Intervalo refeição |
| `null` | Retorno de intervalo | Volta do intervalo |

**Fluxo de Ponto Típico (12h diurno):**

```
07:02 - Entrada (tipo: entrada, tipo_intervalo: plantao)
07:02 - Saída café manhã (tipo: saida, tipo_intervalo: cafe_manha)
07:43 - Retorno café (tipo: entrada, tipo_intervalo: null)
12:47 - Saída almoço (tipo: saida, tipo_intervalo: almoco)
14:12 - Retorno almoço (tipo: entrada, tipo_intervalo: null)
15:30 - Saída café tarde (tipo: saida, tipo_intervalo: cafe_tarde)
16:00 - Retorno café (tipo: entrada, tipo_intervalo: null)
19:00 - Fim plantão (tipo: saida, tipo_intervalo: plantao)
```

**Uso:**
- Calcular horas trabalhadas para folha de pagamento
- Validar cumprimento de jornada
- Controle de premiação (guardião que não falta)
- Relatório mensal de ponto

---

## Casos de Uso

### 1. App Mobile - Tela Inicial do Guardião

```python
import requests
from datetime import datetime

TOKEN = "seu_token"
headers = {"Authorization": f"Bearer {TOKEN}", "token": TOKEN}

# ID do guardião logado
guardiao_id = "uuid-do-guardiao"

# Buscar escala de hoje
escala = requests.get(
    f"https://ws.ciaprimecare.com.br/api/escala/show-guardiao/{guardiao_id}",
    headers=headers
).json()

if escala.get('todayScale'):
    today = escala['todayScale']
    assistido = today['assistido']

    print(f"🏥 Seu plantão hoje:")
    print(f"👴 Assistido: {assistido['nome']} ({assistido['apelido']})")
    print(f"📍 Local: {assistido['logradouro']}, {assistido['numero_endereco']}")
    print(f"🗺️ Como chegar: {assistido['como_chegar'][:100]}...")
    print(f"⏰ Horário: {today['startDate']} → {today['endDate']}")

    # Botões disponíveis
    if not escala['scaleEnded']:
        print(f"\n✅ Ações disponíveis:")
        for botao in escala['buttonsToShow']:
            print(f"  - {botao.replace('_', ' ').title()}")
else:
    print("⚠️ Você não tem escala para hoje")
```

### 2. Validar Ponto e Calcular Horas Trabalhadas

```python
from datetime import datetime, timedelta

# Buscar pontos do guardião hoje
hoje = datetime.now().strftime('%Y-%m-%d')
start = f"{hoje} 00:00:00"
end = f"{hoje} 23:59:59"

pontos = requests.get(
    f"https://ws.ciaprimecare.com.br/api/ponto/show",
    params={
        "funcionario_id": guardiao_id,
        "startDate": start,
        "endDate": end
    },
    headers=headers
).json()

# Agrupar entrada/saída
entrada_plantao = next((p for p in pontos if p['tipo'] == 'entrada' and p['tipo_intervalo'] == 'plantao'), None)
saida_plantao = next((p for p in pontos if p['tipo'] == 'saida' and p['tipo_intervalo'] == 'plantao'), None)

if entrada_plantao and saida_plantao:
    entrada = datetime.fromisoformat(entrada_plantao['data_hora'])
    saida = datetime.fromisoformat(saida_plantao['data_hora'])

    # Calcular intervalos
    tempo_intervalo = timedelta()
    for i in range(len(pontos) - 1):
        if pontos[i]['tipo'] == 'saida' and pontos[i]['tipo_intervalo'] in ['cafe_manha', 'almoco', 'cafe_tarde', 'janta']:
            if i+1 < len(pontos) and pontos[i+1]['tipo'] == 'entrada':
                inicio_intervalo = datetime.fromisoformat(pontos[i]['data_hora'])
                fim_intervalo = datetime.fromisoformat(pontos[i+1]['data_hora'])
                tempo_intervalo += (fim_intervalo - inicio_intervalo)

    # Tempo líquido trabalhado
    tempo_bruto = saida - entrada
    tempo_liquido = tempo_bruto - tempo_intervalo

    print(f"⏱️ Tempo bruto: {tempo_bruto}")
    print(f"☕ Intervalos: {tempo_intervalo}")
    print(f"✅ Tempo trabalhado: {tempo_liquido}")
else:
    print("⚠️ Plantão ainda não finalizado")
```

### 3. Notificar Guardião Antes do Plantão

```python
from datetime import datetime, timedelta

# Buscar guardiões ativos
funcionarios = requests.get(url_funcionarios_ativos, headers=headers).json()['data']
guardioes = [f for f in funcionarios if f['funcao']['eh_guardiao']]

# Para cada guardião, buscar escala
amanha = (datetime.now() + timedelta(days=1)).strftime('%Y-%m-%d')

for guardiao in guardioes:
    try:
        escala = requests.get(
            f"https://ws.ciaprimecare.com.br/api/escala/show-guardiao/{guardiao['id']}",
            headers=headers
        ).json()

        if escala.get('todayScale'):
            today = escala['todayScale']
            # Verificar se é amanhã (lógica simplificada, ajustar conforme recurrence)
            if amanha in today['startDate']:
                assistido = today['assistido']

                mensagem = f"""
                🔔 LEMBRETE DE PLANTÃO

                Olá {guardiao['nome'].split()[0]}!

                Amanhã você tem plantão:
                👴 {assistido['nome']} ({assistido['apelido']})
                ⏰ {today['startDate']} → {today['endDate']}
                📍 {assistido['logradouro']}, {assistido['numero_endereco']} - {assistido['bairro']}

                Como chegar:
                {assistido['como_chegar'][:200]}...

                Não esqueça de bater ponto! 📱
                """

                enviar_whatsapp(guardiao['num_celular'], mensagem)
    except:
        continue  # Guardião sem escala
```

### 4. Relatório Mensal de Ponto (Folha de Pagamento)

```python
from datetime import datetime, timedelta
from collections import defaultdict

# Período: mês atual
hoje = datetime.now()
inicio_mes = datetime(hoje.year, hoje.month, 1)
fim_mes = (inicio_mes + timedelta(days=32)).replace(day=1) - timedelta(days=1)

# Buscar todos os guardiões
guardioes = [f for f in funcionarios if f['funcao']['eh_guardiao']]

relatorio_mensal = []

for guardiao in guardioes:
    # Buscar todos os pontos do mês
    pontos = requests.get(
        f"https://ws.ciaprimecare.com.br/api/ponto/show",
        params={
            "funcionario_id": guardiao['id'],
            "startDate": inicio_mes.strftime('%Y-%m-%d 00:00:00'),
            "endDate": fim_mes.strftime('%Y-%m-%d 23:59:59')
        },
        headers=headers
    ).json()

    # Agrupar por dia
    dias = defaultdict(list)
    for ponto in pontos:
        dia = ponto['data_hora'][:10]
        dias[dia].append(ponto)

    # Calcular horas trabalhadas por dia
    horas_mes = timedelta()
    dias_trabalhados = 0

    for dia, pontos_dia in dias.items():
        entrada = next((p for p in pontos_dia if p['tipo'] == 'entrada' and p['tipo_intervalo'] == 'plantao'), None)
        saida = next((p for p in pontos_dia if p['tipo'] == 'saida' and p['tipo_intervalo'] == 'plantao'), None)

        if entrada and saida:
            e = datetime.fromisoformat(entrada['data_hora'])
            s = datetime.fromisoformat(saida['data_hora'])
            horas_mes += (s - e)
            dias_trabalhados += 1

    relatorio_mensal.append({
        'nome': guardiao['nome'],
        'matricula': guardiao['matricula'],
        'dias_trabalhados': dias_trabalhados,
        'horas_totais': horas_mes,
        'salario': guardiao['salario']
    })

# Exportar para Excel / enviar para RH
for item in relatorio_mensal:
    print(f"{item['matricula']:4} | {item['nome']:40} | {item['dias_trabalhados']:2} dias | {item['horas_totais']}")
```

### 5. Controle de Premiação (Assiduidade)

```python
# Critério: Guardião que não faltou no mês ganha prêmio

# Para cada guardião, verificar se tem 100% de presença
for guardiao in guardioes:
    # Buscar escalas esperadas do mês (usando recurrence)
    # (Simplificado - seria necessário calcular todas as recorrências)

    # Buscar pontos efetivos
    pontos = requests.get(
        f"https://ws.ciaprimecare.com.br/api/ponto/show",
        params={
            "funcionario_id": guardiao['id'],
            "startDate": inicio_mes.strftime('%Y-%m-%d 00:00:00'),
            "endDate": fim_mes.strftime('%Y-%m-%d 23:59:59')
        },
        headers=headers
    ).json()

    # Contar dias com entrada de plantão
    dias_com_ponto = set(p['data_hora'][:10] for p in pontos if p['tipo'] == 'entrada' and p['tipo_intervalo'] == 'plantao')

    # Se bateu ponto em todos os dias esperados
    dias_esperados = 15  # Exemplo: 12x36 = ~15 dias/mês
    if len(dias_com_ponto) >= dias_esperados:
        print(f"🏆 {guardiao['nome']} - ELEGÍVEL PARA PRÊMIO")

        # Notificar guardião
        mensagem = f"""
        🎉 PARABÉNS, {guardiao['nome'].split()[0]}!

        Você não faltou nenhum dia este mês!
        Você ganhou o prêmio de assiduidade! 💰

        Continue assim! 👏
        """
        enviar_whatsapp(guardiao['num_celular'], mensagem)
```

---

## Integrações

### Fluxo Completo: Escala → Ponto → Relatório → Fatura

```python
# 1. Guardião recebe notificação (1 dia antes)
notificar_guardiao_plantao_amanha(guardiao_id)

# 2. No dia, guardião abre app e vê escala
escala = buscar_escala_guardiao(guardiao_id)
mostrar_dados_assistido(escala['todayScale']['assistido'])

# 3. Guardião bate ponto (entrada)
registrar_ponto(guardiao_id, assistido_id, 'entrada', 'plantao')

# 4. Durante o dia, registra intervalos
registrar_ponto(guardiao_id, assistido_id, 'saida', 'almoco')
registrar_ponto(guardiao_id, assistido_id, 'entrada', None)

# 5. Fim do plantão
registrar_ponto(guardiao_id, assistido_id, 'saida', 'plantao')

# 6. Sistema calcula horas
horas_trabalhadas = calcular_horas_trabalhadas(guardiao_id, data)

# 7. RH gera folha de pagamento
gerar_folha_pagamento(mes, ano)

# 8. Financeiro fatura cliente
gerar_fatura_contratante(contratante_id, mes)
```

---

## Limitações e Considerações

**Endpoint de Escala:**
- Retorna apenas a escala DE HOJE do guardião
- Para ver escalas futuras/passadas, endpoint não mapeado
- Recorrência em formato iCal (RFC 5545) - complexo de parsear

**Endpoint de Ponto:**
- Requer `startDate` e `endDate` (não aceita dia inteiro)
- Geolocalização pode estar null (se não configurado)
- Não filtra automaticamente por dia - retorna tudo no período

**Dados Sensíveis:**
- Geolocalização do guardião → LGPD
- Implementar consentimento para tracking
- Não expor localização em dashboards públicos

**Performance:**
- Buscar ponto de 1 mês pode retornar muitos registros
- Implementar cache para relatórios mensais
- Evitar loops com muitas requisições (buscar em lote)

---

## Próximos Passos

- [ ] Mapear endpoint de **criação** de escala (POST)
- [ ] Mapear endpoint de **listagem** de escalas (GET /api/escala)
- [ ] Mapear endpoint de **registro** de ponto (POST /api/ponto)
- [ ] Documentar lógica de **troca de plantão** (`troca_plantao_id`)
- [ ] Criar parser de recorrência iCal (RRULE)
- [ ] Implementar validação de geolocalização (guardião está no local correto?)

---

**Documentado por:** CODR Studio
**Data:** 2025-10-12
**Endpoints descobertos:** `/api/escala/show-guardiao/{id}`, `/api/ponto/show`

[← Voltar ao README](./README.md) | [Referência Rápida →](./endpoints.md)
