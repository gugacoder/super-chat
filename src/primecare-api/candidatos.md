# Candidatos e Recrutamento - API PrimeCare

> **Módulo de Recrutamento** - Gestão do funil de seleção de guardiões/cuidadores

**Prioridade:** Alta (dor principal da Raquel)
**Última atualização:** 2025-10-12

---

## 📊 Visão Geral do Funil

O processo de recrutamento tem 3 estágios principais:

```
Currículos Recebidos (4.487)
    ↓ Triagem
Agendados para Entrevista (1.047)
    ↓ Entrevista Prática
Admitidos no Processo (74)
    ↓ Documentação
Contratados (vira Funcionário)
```

**Estatísticas:**
- 35 candidaturas/dia em média
- Taxa de conversão triagem: 23,3% (1.047 / 4.487)
- Taxa de conversão entrevista: 7,1% (74 / 1.047)
- Falta de interação no WhatsApp = principal causa de desistência

---

## Endpoints Disponíveis

### 1. Listar Currículos

Todos os currículos recebidos no sistema, independente do status.

```
GET /api/candidato/curriculos
```

**Autenticação:** Bearer Token (duplo header)

**Parâmetros:** Nenhum

**Resposta:** Paginada (retorna todos de uma vez, `per_page: 999999`)

```json
{
  "current_page": 1,
  "data": [
    {
      "id": "uuid",
      "nome": "Nome Completo",
      "telefone": "(32) 99999-9999",
      "cpf": "000.000.000-00",
      "data_nascimento": "1990-01-15",
      "endereco": "Rua Exemplo",
      "numero": 123,
      "complemento": "Apto 101",
      "bairro": "Centro",
      "cidade": "Juiz de Fora",
      "estado": "MG",
      "cep": "36000-000",
      "estado_civil": 1,
      "tem_filhos": 1,
      "quantos_filhos": 2,
      "idade_filhos": "5, 8",
      "formacao": 11,
      "tem_curso": 1,
      "tem_curso_cia": 0,
      "tem_experiencia_cuidando": 1,
      "ler_escrever": 1,
      "disponibilidade_horario": "Integral",
      "disponibilidade_inicio": "Imediato",
      "esta_trabalhando": 0,
      "onde_trabalhando": null,
      "horario_trabalhando": null,
      "vinculo_clt": 1,
      "acamado": 1,
      "alzheimer": 1,
      "banho_leito": 1,
      "aferir_pressao": 1,
      "glicemia_capilar": 1,
      "aplicar_insulina": 0,
      "sonda_alimentacao": 0,
      "traquestomia": 0,
      "aptidao_prontuario": 1,
      "convocado": 0,
      "aprovado": 0,
      "nao_compareceu_entrevista_counter": 0,
      "tipo_reprovado": null,
      "motivo_reprovado": null,
      "motivo_finalizado": null,
      "observacao_finalizado": null,
      "data": "2025-10-12",
      "hora": "14:30:00",
      "tenant_id": 1,
      "created_at": "2025-10-12T14:30:00.000000Z",
      "updated_at": "2025-10-12T14:30:00.000000Z"
    }
  ],
  "total": 4487,
  "per_page": 999999,
  "last_page": 1,
  "from": 1,
  "to": 4487
}
```

**Campos Importantes:**

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `nome` | string | Nome completo do candidato |
| `telefone` | string | Telefone com DDD (formato brasileiro) |
| `cpf` | string | CPF formatado |
| `data_nascimento` | date | Formato YYYY-MM-DD |
| `formacao` | int | 11 = Ensino Médio Completo (varia) |
| `tem_experiencia_cuidando` | boolean | 1 = sim, 0 = não |
| `disponibilidade_horario` | string | Ex: "Integral", "12x36", "Noturno" |
| `disponibilidade_inicio` | string | Ex: "Imediato", "15 dias" |
| `convocado` | boolean | Se já foi convocado para entrevista |
| `aprovado` | boolean | Se foi aprovado na triagem |
| `nao_compareceu_entrevista_counter` | int | Quantas vezes não compareceu |

**Habilidades Técnicas (boolean):**
- `acamado` - Experiência com paciente acamado
- `alzheimer` - Experiência com Alzheimer
- `banho_leito` - Sabe dar banho no leito
- `aferir_pressao` - Sabe aferir pressão arterial
- `glicemia_capilar` - Sabe medir glicemia
- `aplicar_insulina` - Sabe aplicar insulina
- `sonda_alimentacao` - Experiência com sonda
- `traquestomia` - Experiência com traqueostomia
- `aptidao_prontuario` - Sabe preencher prontuário

**Status do Processo:**
- `convocado: 0, aprovado: 0` → Em triagem
- `convocado: 1, aprovado: 0` → Agendado para entrevista
- `convocado: 1, aprovado: 1` → Aprovado (vira "Entrevista")

---

### 2. Listar Candidatos Agendados

Candidatos que passaram pela triagem e estão agendados para entrevista prática.

```
GET /api/candidato/entrevistas
```

**Autenticação:** Bearer Token (duplo header)

**Parâmetros:** Nenhum

**Resposta:** Array direto com 1.047 registros

```json
[
  {
    "id": "uuid",
    "nome": "Nome Completo",
    "telefone": "(32) 99999-9999",
    "cpf": "000.000.000-00",
    "data_nascimento": "1985-05-20",
    "entrevista": {
      "data": "2025-10-15",
      "hora": "14:00:00",
      "local": "Sede - Juiz de Fora",
      "observacoes": "Levar documentos originais"
    },
    "formacao": 11,
    "tem_experiencia_cuidando": 1,
    "disponibilidade_horario": "12x36 Diurno",
    "acamado": 1,
    "alzheimer": 0,
    "banho_leito": 1,
    "aferir_pressao": 1,
    "nao_compareceu_entrevista_counter": 0,
    "aprovado": 0,
    "tipo_reprovado": null,
    "motivo_reprovado": null,
    "created_at": "2025-10-12T10:00:00.000000Z",
    "updated_at": "2025-10-12T10:00:00.000000Z"
  }
]
```

**Diferença para Currículos:**
- Todos têm `convocado: 1`
- Têm objeto `entrevista` com data/hora agendada
- Ainda não foram aprovados (`aprovado: 0`)

**Uso:**
- Listar entrevistas do dia/semana
- Enviar lembretes por WhatsApp
- Tracking de comparecimento

---

### 3. Listar Candidatos Admitidos

Candidatos aprovados na entrevista prática, pendentes de documentação para contratação.

```
GET /api/candidato/admitidos
```

**Autenticação:** Bearer Token (duplo header)

**Parâmetros:** Nenhum

**Resposta:** Array direto com 74 registros

```json
[
  {
    "id": "uuid",
    "curriculo_id": "uuid-do-curriculo-original",
    "nome": "Nome Completo",
    "telefone": "(32) 99999-9999",
    "sexo": "F",
    "raca": "Parda",
    "estatura": "1.65",
    "porte_fisico": "Médio",
    "cor_cabelo": "Castanho",
    "tipo_cabelo": "Liso",
    "tatuagem": 0,
    "piercing": 0,
    "facebook": "usuario.facebook",
    "instagram": "@usuario",
    "referencia_nome": "Maria Silva",
    "referencia_celular": "(32) 98888-8888",
    "indicacao": "Amigo da empresa",
    "possui_curso": 1,
    "tem_curso_cia": 0,
    "trabalha_atualmente": 0,
    "problema_saude": null,
    "comportamento": "Proativo, comunicativo",
    "postura": "Profissional",
    "horarios": "12x36 Noturno",
    "observacoes": "Disponível para início imediato",
    "checarAntecedentes": 0,
    "acamado": 1,
    "alzheimer": 1,
    "banho_leito": 1,
    "aferir_pressao": 1,
    "glicemia_capilar": 1,
    "sonda_alimentacao": 0,
    "traqueostomia": 0,
    "troca_fralda": 1,
    "created_at": "2025-10-10T09:00:00.000000Z",
    "updated_at": "2025-10-10T09:00:00.000000Z"
  }
]
```

**Campos Adicionais (vs Curriculos):**
- `curriculo_id` - Referência ao currículo original
- `sexo` - Sexo do candidato
- `raca`, `estatura`, `porte_fisico` - Dados físicos
- `cor_cabelo`, `tipo_cabelo` - Aparência
- `tatuagem`, `piercing` - boolean
- `facebook`, `instagram` - Redes sociais
- `referencia_nome`, `referencia_celular` - Contato de referência
- `indicacao` - Como conheceu a empresa
- `comportamento`, `postura` - Avaliação da entrevista
- `checarAntecedentes` - Se precisa verificar antecedentes
- `troca_fralda` - Habilidade adicional

**Status:**
- Aprovados e aguardando documentação
- Prontos para virar "Funcionário" após admissão formal
- Pool para acionamento rápido (prazo 48h)

---

## Casos de Uso

### 1. Automatizar Triagem com IA

```python
import requests
from datetime import datetime

TOKEN = "seu_token"
headers = {
    "Authorization": f"Bearer {TOKEN}",
    "token": TOKEN,
    "Accept": "application/json"
}

# Buscar currículos não triados
response = requests.get(
    "https://ws.ciaprimecare.com.br/api/candidato/curriculos",
    headers=headers
)

curriculos = response.json()['data']
nao_triados = [c for c in curriculos if not c['convocado']]

# Para cada candidato não triado:
for candidato in nao_triados:
    # 1. Avaliar perfil com IA
    score = avaliar_perfil_ia(candidato)

    # 2. Se score > threshold, enviar WhatsApp agendando entrevista
    if score > 0.7:
        enviar_whatsapp_agendamento(candidato['telefone'])

    # 3. Registrar no sistema (endpoint de update - não documentado)
```

### 2. Matching Candidato → Vaga

```python
# Cliente precisa de cuidador com perfil específico
requisitos = {
    "alzheimer": True,
    "banho_leito": True,
    "disponibilidade": "12x36 Noturno",
    "inicio": "Imediato"
}

# Buscar admitidos compatíveis
admitidos = requests.get(
    "https://ws.ciaprimecare.com.br/api/candidato/admitidos",
    headers=headers
).json()

candidatos_match = [
    a for a in admitidos
    if a['alzheimer'] and
       a['banho_leito'] and
       requisitos['disponibilidade'] in a['horarios'] and
       not a['trabalha_atualmente']
]

# Ordenar por melhor fit (criar algoritmo de scoring)
candidatos_match.sort(key=lambda x: calcular_score_match(x, requisitos))

# Acionar top 3 via WhatsApp
for candidato in candidatos_match[:3]:
    notificar_vaga(candidato['telefone'], detalhes_vaga)
```

### 3. Dashboard de Recrutamento

```python
# KPIs do funil
curriculos = len(response.json()['data'])
entrevistas = len(requests.get(url_entrevistas, headers=headers).json())
admitidos = len(requests.get(url_admitidos, headers=headers).json())

# Métricas
taxa_conversao_triagem = (entrevistas / curriculos) * 100
taxa_conversao_entrevista = (admitidos / entrevistas) * 100
taxa_nao_comparecimento = sum(c['nao_compareceu_entrevista_counter'] for c in curriculos_data) / entrevistas

# Visualizar no Streamlit/Metabase
display_kpis(curriculos, entrevistas, admitidos, taxas...)
```

### 4. Lembrete Automático de Entrevista

```python
from datetime import datetime, timedelta

# Buscar entrevistas de amanhã
entrevistas = requests.get(url_entrevistas, headers=headers).json()
amanha = (datetime.now() + timedelta(days=1)).strftime('%Y-%m-%d')

entrevistas_amanha = [
    e for e in entrevistas
    if e.get('entrevista', {}).get('data') == amanha
]

# Enviar WhatsApp lembrando
for entrevista in entrevistas_amanha:
    mensagem = f"""
    Olá {entrevista['nome']}!

    Lembramos que sua entrevista está agendada para AMANHÃ:
    📅 {entrevista['entrevista']['data']}
    ⏰ {entrevista['entrevista']['hora']}
    📍 {entrevista['entrevista']['local']}

    Não esqueça de trazer seus documentos!
    """
    enviar_whatsapp(entrevista['telefone'], mensagem)
```

---

## Dicionário de Dados

### Códigos de Formação

| Código | Descrição |
|--------|-----------|
| 11 | Ensino Médio Completo |
| 10 | Ensino Médio Incompleto |
| 9 | Ensino Fundamental Completo |
| 8 | Ensino Fundamental Incompleto |
| 12 | Ensino Superior Completo |
| _(mapear outros)_ | ... |

### Códigos de Estado Civil

| Código | Descrição |
|--------|-----------|
| 1 | Solteiro(a) |
| 2 | Casado(a) |
| 3 | Divorciado(a) |
| 4 | Viúvo(a) |
| 5 | União Estável |

### Status de Aprovação

| convocado | aprovado | Status |
|-----------|----------|--------|
| 0 | 0 | Em triagem (currículo novo) |
| 1 | 0 | Agendado para entrevista |
| 1 | 1 | Aprovado → Admitido |
| 1 | null | Reprovado (ver `tipo_reprovado`) |

### Tipos de Reprovação

- `null` - Não reprovado
- _(mapear valores do sistema)_

---

## Limitações e Considerações

**Volumes:**
- 4.487 currículos retornados de uma vez
- Pode impactar performance em redes lentas
- Considerar caching local (TTL 5-10 min)

**Dados Sensíveis:**
- CPF, telefone, endereço → LGPD
- Não expor em logs ou analytics públicos
- Criptografar em storage local

**Filtros:**
- API não aceita filtros (por enquanto)
- Toda filtragem deve ser client-side
- Para dashboards: extrair e armazenar em DB próprio

**Atualizações:**
- Currículos novos chegam continuamente (35/dia)
- Poll periódico ou implementar webhook (futuro)

---

## Próximos Passos

- [ ] Mapear endpoint de **criação** de currículo (para integrar formulário web)
- [ ] Mapear endpoint de **update** de status (convocar/aprovar/reprovar)
- [ ] Mapear endpoint de **agendamento** de entrevista
- [ ] Documentar estrutura de **notificações** (se existir)
- [ ] Criar Postman Collection com exemplos
- [ ] Implementar webhook para novos currículos

---

**Documentado por:** CODR Studio
**Data:** 2025-10-12
**Dados reais do sistema:** Sim (4.487 currículos, 1.047 entrevistas, 74 admitidos)

[← Voltar ao README](./README.md) | [Ver Referência Rápida →](./endpoints.md)
