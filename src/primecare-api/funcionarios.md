# Funcionários e Guardiões - API PrimeCare

> **Módulo de Gestão de Recursos Humanos** - Colaboradores, guardiões/cuidadores e equipe administrativa

**Prioridade:** Alta (necessário para escalas, aniversários, matching com assistidos)
**Última atualização:** 2025-10-13

---

## 📊 Visão Geral

O sistema gerencia todos os colaboradores da empresa, desde guardiões (cuidadores) até equipe administrativa.

**Estatísticas Atuais:**
- **720 funcionários totais** (ativos + inativos)
- **167 funcionários ativos**
- **682 guardiões** (94.7% do quadro)
- **38 administrativos** (Supervisão, Financeiro, Administradores, etc.)

**Distribuição por Função:**
```
Guardião (682)                   ██████████████████████████████████████ 94.7%
Administrador de franquia (12)   █ 1.7%
Assistente administrativo (11)   █ 1.5%
Desenvolvedor (6)                ▌ 0.8%
Supervisão (5)                   ▌ 0.7%
Financeiro (3)                   ▌ 0.4%
Marketing (1)                    ▌ 0.1%
```

---

## Endpoints Disponíveis

### 1. Listar Todos os Funcionários

Retorna **todos** os funcionários (ativos e inativos).

```
GET /api/funcionario/acessar/todos
```

**Autenticação:** Bearer Token (duplo header)

**Parâmetros:** Nenhum

**Resposta:** Paginada (720 registros totais)

```json
{
  "current_page": 1,
  "data": [
    {
      "id": "uuid",
      "nome": "Nome Completo",
      "email": "email@exemplo.com",
      "cpf": "000.000.000-00",
      "rg": "MG12345678",
      "foto_funcionario": "uuid.png",
      "data_nascimento": "1990-05-15",
      "idade": 0,
      "sexo": "F",
      "num_celular": "(32) 99999-9999",
      "estado_civil": 2,
      "cep": "36000-000",
      "logradouro": "Rua Exemplo",
      "num_residencia": 123,
      "cidade": "Juiz de Fora",
      "bairro": "Centro",
      "estado": "MG",
      "complemento": "Apto 101",
      "formacao": 11,
      "outros_cursos": null,
      "competencia_tecnica": null,
      "salario": 1487.13,
      "forma_pagamento": 3,
      "numero_conta": null,
      "agencia": null,
      "dia_pagamento": null,
      "tipo_chave_pix": 2,
      "chave_pix": "(32) 99999-9999",
      "data_admissao": "2021-09-16",
      "indicacao": "Amigo",
      "tenant_id": 1,
      "created_at": "2021-07-29T03:00:00.000000Z",
      "updated_at": "2025-09-18T16:24:40.000000Z",
      "ativo": 1,
      "escala": "12x36 diurno",
      "contrato": "https://ws.ciaprimecare.com.br/storage/contratos/funcionarios/uuid.pdf",
      "premio": null,
      "contrato_assinado": 1,
      "checarLocalizacao": 0,
      "tem_curso_cia": null,
      "matricula": 294,
      "dependentes": [
        {
          "id": "uuid",
          "nome": "Maria Silva",
          "numero_celular": "(32) 98888-8888",
          "grau_parentesco": 6,
          "funcionario_id": "uuid",
          "tenant_id": 1,
          "created_at": "2023-07-26T17:37:41.000000Z",
          "updated_at": "2025-09-18T16:24:40.000000Z"
        }
      ],
      "funcao": {
        "id": "uuid",
        "nome": "Guardião",
        "eh_guardiao": 1,
        "created_at": null,
        "updated_at": null,
        "relationship_search": "nome"
      }
    }
  ],
  "total": 720,
  "per_page": 15,
  "last_page": 48,
  "from": 1,
  "to": 15
}
```

**Campos Importantes:**

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `nome` | string | Nome completo do funcionário |
| `cpf` | string | CPF formatado (LGPD sensível) |
| `rg` | string | RG com órgão emissor |
| `foto_funcionario` | string | Nome do arquivo (path: `/storage/fotos/`) |
| `data_nascimento` | date | Formato YYYY-MM-DD (para aniversários) |
| `num_celular` | string | Telefone com DDD (formato brasileiro) |
| `matricula` | int | Número da matrícula interna |
| `ativo` | boolean | 1 = ativo, 0 = inativo/desligado |
| `funcao_id` | uuid | FK para tabela de funções |
| `data_admissao` | date | Data de contratação |
| `escala` | string | Tipo de jornada ("12x36", "24x48", "44 semanais") |
| `salario` | float | Salário em R$ (LGPD sensível) |
| `contrato_assinado` | boolean | Se tem contrato assinado |

**Dados de Pagamento (LGPD Sensível):**

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `forma_pagamento` | int | 1=Dinheiro, 2=Cheque, 3=PIX, 5=?, 6=? |
| `tipo_chave_pix` | int | 1=CPF, 2=Telefone, 3=Email, 4=Aleatória |
| `chave_pix` | string | Chave PIX do funcionário |
| `numero_conta` | string | Número da conta bancária |
| `agencia` | string | Agência bancária |
| `dia_pagamento` | int | Dia do mês para pagamento |

**Relacionamentos:**

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `dependentes` | array | Contatos de emergência/familiares |
| `funcao` | object | Função/cargo do funcionário |

---

### 2. Buscar Funcionário por ID

Retorna os dados completos de um funcionário específico pelo seu UUID.

```
GET /api/funcionario/{id}
```

**Autenticação:** Bearer Token (duplo header)

**Parâmetros:**
- `{id}` (path, required): UUID do funcionário

**Resposta:** Objeto único (não paginado)

```json
{
  "id": "89cef7b1-3e92-4a99-89ca-691d789832f0",
  "nome": "Açucena Oliveira do Nascimento",
  "email": "2sem@email.com",
  "cpf": "132.607.206-42",
  "foto_funcionario": "1ef2e68a-6820-66e4-aa16-024283dc25ae.png",
  "rg": "MG19452835",
  "data_nascimento": "1994-08-07",
  "idade": 0,
  "funcao_id": "410350a1-19e1-438e-b58a-2a9585cc4-90",
  "sexo": "F",
  "num_celular": "(32) 99140-7473",
  "estado_civil": 2,
  "cep": "36045228",
  "logradouro": "Rua Santa Paulina",
  "num_residencia": 74,
  "cidade": "Juiz de Fora",
  "bairro": "Centenário",
  "estado": "MG",
  "complemento": "Casa 02",
  "formacao": 11,
  "outros_cursos": null,
  "competencia_tecnica": null,
  "salario": 1487.13,
  "forma_pagamento": 3,
  "numero_conta": "null",
  "agencia": null,
  "dia_pagamento": null,
  "tipo_chave_pix": 2,
  "chave_pix": "(32) 99942-7930",
  "data_admissao": "2021-09-16",
  "indicacao": "Amigo",
  "tenant_id": 1,
  "created_at": "2021-07-29T03:00:00.000000Z",
  "updated_at": "2025-09-18T16:24:40.000000Z",
  "ativo": 1,
  "escala": "12x36 diurno",
  "contrato": "https://ws.ciaprimecare.com.br/storage/contratos/funcionarios/uuid.pdf",
  "premio": null,
  "contrato_assinado": 1,
  "checarLocalizacao": 0,
  "tem_curso_cia": null,
  "matricula": 294,
  "dependentes": [
    // ... array de dependentes
  ],
  "funcao": {
    // ... objeto funcao
  }
}
```

**Uso:**
- Consultar detalhes específicos de um funcionário
- Exibir perfil completo do guardião
- Validar dados antes de escalar
- Integração com sistemas externos (ID como chave estrangeira)

**Exemplo de Request:**
```bash
curl "https://ws.ciaprimecare.com.br/api/funcionario/89cef7b1-3e92-4a99-89ca-691d789832f0" \
  -H "Authorization: Bearer {token}" \
  -H "token: {token}" \
  -H "Accept: application/json"
```

---

### 3. Listar Funcionários Ativos

Retorna apenas funcionários com `ativo: 1`.

```
GET /api/funcionario/acessar/ativos
```

**Autenticação:** Bearer Token (duplo header)

**Parâmetros:** Nenhum

**Resposta:** Paginada (167 registros)

```json
{
  "current_page": 1,
  "data": [
    {
      "id": "uuid",
      "nome": "Nome Completo",
      "ativo": 1,
      // ... mesmos campos do endpoint /todos
    }
  ],
  "total": 167,
  "per_page": 15,
  "last_page": 12
}
```

**Diferença para `/todos`:**
- Retorna apenas `ativo: 1`
- Usado em contextos operacionais (escalas, relatórios, matching)
- Menos registros = mais performático

**Uso:**
- Listar guardiões disponíveis para escala
- Dashboard de aniversariantes do mês
- Matching guardião ↔ assistido
- Relatórios de ponto e presença

---

## Estrutura de Dados Detalhada

### Objeto `funcao`

Define o cargo/função do colaborador.

```json
{
  "id": "uuid",
  "nome": "Guardião",
  "eh_guardiao": 1,
  "created_at": null,
  "updated_at": null,
  "relationship_search": "nome"
}
```

**Funções Existentes:**
- `Guardião` (eh_guardiao: 1) - Cuidador direto de assistidos
- `Administrador de franquia` - Gestor de unidade
- `Assistente administrativo` - Suporte administrativo
- `Desenvolvedor` - TI/Sistemas
- `Supervisão` - Supervisor de equipe
- `Financeiro` - Equipe financeira
- `Marketing` - Marketing e comunicação

**Campo `eh_guardiao`:**
- 1 = É guardião (pode ser escalado para assistir pacientes)
- 0 = Administrativo/suporte

---

### Array `dependentes`

Contatos de emergência/familiares do funcionário.

```json
{
  "id": "uuid",
  "nome": "Maria Silva",
  "numero_celular": "(32) 98888-8888",
  "grau_parentesco": 6,
  "funcionario_id": "uuid",
  "tenant_id": 1,
  "created_at": "2023-07-26T17:37:41.000000Z",
  "updated_at": "2025-09-18T16:24:40.000000Z"
}
```

**Códigos de `grau_parentesco`:**

| Código | Descrição | Frequência |
|--------|-----------|------------|
| 1 | Pai/Mãe | 64 |
| 2 | Filho(a) | 78 |
| 3 | Irmão/Irmã | 26 |
| 4 | Avô/Avó | 8 |
| 5 | Neto(a) | 10 |
| 6 | Cônjuge/Companheiro(a) | 106 |
| 7 | Primo(a) | 21 |
| 8 | Tio/Tia | 49 |
| 9 | Sobrinho(a) | 62 |
| 10 | Sogro/Sogra | 2 |
| 11 | Cunhado(a) | 5 |
| 12 | Amigo(a) | 90 |
| 13 | Outro | 1 |
| 16 | Não informado | 3 |

---

## Dicionário de Dados

### Códigos de Estado Civil

| Código | Descrição | Quantidade |
|--------|-----------|------------|
| 1 | Solteiro(a) | 168 |
| 2 | Casado(a) | 221 |
| 3 | Divorciado(a) | 62 |
| 4 | Viúvo(a) | 41 |
| 5 | União Estável | 222 |
| 6 | (Outro) | 6 |

### Códigos de Formação

| Código | Descrição | Quantidade |
|--------|-----------|------------|
| 1 | (Não informado/Básico) | 322 |
| 2 | (?) | 23 |
| 11 | Ensino Médio Completo | 133 |
| 23 | (?) | 175 |
| 24 | (?) | 13 |
| 25 | (?) | 33 |

_Nota: Mapear códigos completos com sistema_

### Tipos de Escala

| Escala | Descrição | Quantidade |
|--------|-----------|------------|
| `não definida` | Sem escala definida | 363 |
| `12x36 Diurno` | 12h trabalho, 36h descanso (dia) | 57 |
| `12x36 diurno` | (mesmo acima, case diferente) | 25 |
| `12x36 noturno` | 12h trabalho, 36h descanso (noite) | 27 |
| `12x36` | 12h trabalho, 36h descanso (geral) | 42 |
| `24x48` | 24h trabalho, 48h descanso | 69 |
| `24x48 Diurno` | 24h trabalho, 48h descanso (dia) | 16 |
| `44 horas semanais` | CLT padrão | 14 |
| `44 semanais` | (mesmo acima) | 12 |
| `44 Semanais` | (mesmo acima) | 6 |

**Observação:** Sistema aceita texto livre, causando inconsistências de capitalização.

### Formas de Pagamento

| Código | Descrição | Quantidade |
|--------|-----------|------------|
| 1 | Dinheiro | 6 |
| 2 | Cheque | 6 |
| 3 | PIX | 342 |
| 5 | (Não mapeado) | 1 |
| 6 | (Não mapeado) | 3 |
| null | Não informado | 362 |

**PIX é o método predominante (47.5% dos funcionários com dados)**

### Tipos de Chave PIX

| Código | Descrição | Quantidade |
|--------|-----------|------------|
| 1 | CPF | 111 |
| 2 | Telefone | 121 |
| 3 | Email | 44 |
| 4 | Aleatória | 13 |
| null | Não informado | 431 |

---

## Casos de Uso

### 1. Dashboard de Aniversariantes do Mês

```python
import requests
from datetime import datetime

TOKEN = "seu_token"
headers = {
    "Authorization": f"Bearer {TOKEN}",
    "token": TOKEN,
    "Accept": "application/json"
}

# Buscar funcionários ativos
response = requests.get(
    "https://ws.ciaprimecare.com.br/api/funcionario/acessar/ativos",
    headers=headers
)

funcionarios = response.json()['data']

# Filtrar aniversariantes de outubro
mes_atual = 10
aniversariantes = [
    f for f in funcionarios
    if datetime.strptime(f['data_nascimento'], '%Y-%m-%d').month == mes_atual
]

# Ordenar por dia
aniversariantes.sort(key=lambda x: datetime.strptime(x['data_nascimento'], '%Y-%m-%d').day)

# Enviar mensagem de parabéns via WhatsApp
for func in aniversariantes:
    dia = datetime.strptime(func['data_nascimento'], '%Y-%m-%d').day
    if dia == datetime.now().day:
        enviar_whatsapp(
            func['num_celular'],
            f"🎉 Feliz aniversário, {func['nome'].split()[0]}! 🎂"
        )
```

### 2. Listar Guardiões Disponíveis para Escala

```python
# Buscar apenas guardiões ativos
funcionarios = requests.get(url_ativos, headers=headers).json()['data']

# Filtrar apenas guardiões (função)
guardioes = [
    f for f in funcionarios
    if f['funcao']['eh_guardiao'] == 1
]

# Filtrar por escala específica (ex: 12x36 noturno)
guardioes_noturnos = [
    g for g in guardioes
    if '12x36' in g['escala'].lower() and 'noturno' in g['escala'].lower()
]

# Exibir disponíveis
for guardiao in guardioes_noturnos:
    print(f"{guardiao['nome']} - {guardiao['num_celular']} - Mat: {guardiao['matricula']}")
```

### 3. Relatório de Contratos Pendentes

```python
# Buscar funcionários ativos sem contrato assinado
funcionarios = requests.get(url_ativos, headers=headers).json()['data']

sem_contrato = [
    f for f in funcionarios
    if not f['contrato_assinado']
]

# Notificar RH
if sem_contrato:
    mensagem = "⚠️ CONTRATOS PENDENTES:\n\n"
    for func in sem_contrato:
        dias_admissao = (datetime.now() - datetime.strptime(func['data_admissao'], '%Y-%m-%d')).days
        mensagem += f"• {func['nome']} (Mat: {func['matricula']}) - {dias_admissao} dias desde admissão\n"

    enviar_email_rh(mensagem)
```

### 4. Matching Guardião ↔ Assistido

```python
# Cliente precisa de guardião com perfil específico
requisitos = {
    "escala": "12x36 diurno",
    "regiao": "Juiz de Fora",
    "inicio": "Imediato"
}

# Buscar guardiões ativos
guardioes = requests.get(url_ativos, headers=headers).json()['data']
guardioes = [g for g in guardioes if g['funcao']['eh_guardiao']]

# Filtrar por requisitos
candidatos = [
    g for g in guardioes
    if requisitos['escala'].lower() in g['escala'].lower() and
       g['cidade'] == requisitos['regiao']
]

# Ordenar por experiência (mais antigos primeiro)
candidatos.sort(key=lambda x: x['data_admissao'])

# Acionar top 3
for guardiao in candidatos[:3]:
    notificar_vaga_whatsapp(guardiao['num_celular'], detalhes_vaga)
```

### 5. Validação LGPD - Auditoria de Dados Sensíveis

```python
# Verificar quais funcionários têm dados sensíveis preenchidos
funcionarios = requests.get(url_todos, headers=headers).json()['data']

# Campos LGPD sensíveis
campos_sensiveis = ['cpf', 'rg', 'salario', 'chave_pix', 'numero_conta']

for func in funcionarios:
    dados_sensiveis = {
        campo: func.get(campo)
        for campo in campos_sensiveis
        if func.get(campo) not in [None, 'null', '']
    }

    # Log para auditoria (NUNCA expor esses dados em dashboards públicos)
    log_auditoria(func['id'], func['nome'], list(dados_sensiveis.keys()))
```

---

## Limitações e Considerações

**Volumes:**
- 720 funcionários totais (pode crescer com expansão)
- Paginação padrão: 15 registros/página
- Para dashboards: extrair e cachear localmente

**Dados Sensíveis (LGPD):**
- CPF, RG → Identificação pessoal
- Salário, chave PIX, conta bancária → Dados financeiros
- Data nascimento, endereço completo → Dados pessoais
- **Nunca expor em logs, analytics ou dashboards públicos**
- Criptografar em storage local
- Implementar audit trail de acessos

**Inconsistências de Dados:**
- Campo `escala` aceita texto livre → variações de capitalização
- Campo `idade` sempre retorna 0 (calcular client-side)
- Campos `numero_conta` às vezes têm string `"null"` ao invés de `null`

**Performance:**
- Endpoint `/ativos` é mais performático (167 vs 720 registros)
- Para operações do dia-a-dia, preferir `/ativos`
- Para relatórios históricos/analytics, usar `/todos`

**Multi-tenancy:**
- Campo `tenant_id` indica unidade/franquia
- Importante para empresas com múltiplas unidades

---

## Integrações Importantes

### Com Módulo de Escalas

```python
# Buscar guardiões disponíveis
guardioes = requests.get(url_ativos, headers=headers).json()['data']
guardioes = [g for g in guardioes if g['funcao']['eh_guardiao']]

# Buscar escalas atuais (outro endpoint)
escalas = requests.get("https://ws.ciaprimecare.com.br/api/escala", headers=headers).json()

# Identificar guardiões sem escala
ids_escalados = [e['funcionario_id'] for e in escalas]
sem_escala = [g for g in guardioes if g['id'] not in ids_escalados]

# Notificar supervisão
if sem_escala:
    notificar_supervisor(sem_escala)
```

### Com Módulo de Ponto Digital

```python
# Verificar guardiões que não bateram ponto hoje
from datetime import datetime

hoje = datetime.now().strftime('%Y-%m-%d')
pontos_hoje = requests.get(
    f"https://ws.ciaprimecare.com.br/api/ponto?data={hoje}",
    headers=headers
).json()

funcionarios_ativos = requests.get(url_ativos, headers=headers).json()['data']
ids_com_ponto = [p['funcionario_id'] for p in pontos_hoje]

sem_ponto = [
    f for f in funcionarios_ativos
    if f['id'] not in ids_com_ponto and f['funcao']['eh_guardiao']
]

# Enviar lembrete
for func in sem_ponto:
    enviar_whatsapp_lembrete_ponto(func['num_celular'], func['nome'])
```

---

## Próximos Passos

- [ ] Mapear endpoints de **atualização** de dados (PATCH/PUT)
- [ ] Mapear endpoint de **foto** do funcionário (upload/download)
- [ ] Documentar códigos de formação completos
- [ ] Mapear webhook de **desligamento** (se existir)
- [ ] Criar exemplo de sincronização com sistema de folha de pagamento
- [ ] Documentar API de **contratos** (upload/download de PDFs)

---

**Documentado por:** CODR Studio
**Data:** 2025-10-12
**Dados reais do sistema:** Sim (720 funcionários totais, 167 ativos, 682 guardiões)

[← Voltar ao README](./README.md) | [Ver Candidatos →](./candidatos.md) | [Referência Rápida →](./endpoints.md)
