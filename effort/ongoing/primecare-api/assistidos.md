# Assistidos e Contratantes - API PrimeCare

> **Módulo de Gestão de Clientes** - Pacientes (assistidos) e seus familiares (contratantes)

**Prioridade:** Alta (core business - matching guardião ↔ assistido)
**Última atualização:** 2025-10-12

---

## 📊 Visão Geral

O sistema gerencia dois tipos de clientes:
- **Assistidos**: Idosos ou pacientes que recebem os cuidados
- **Contratantes**: Familiares/responsáveis que contratam o serviço

**Estatísticas Atuais:**
- **186 assistidos totais** (ativos + inativos)
- **81 assistidos ativos** (recebendo cuidados atualmente)
- **260 contratantes** cadastrados

**Perfil Demográfico dos Assistidos:**
```
Sexo:
  Feminino (118)  ████████████████████████████████ 63.4%
  Masculino (68)  ██████████████████ 36.6%

Estado Civil:
  Solteiro (61)          ████████████████ 32.8%
  Viúvo (49)             ████████████ 26.3%
  Divorciado (33)        ████████ 17.7%
  Casado (32)            ████████ 17.2%
  União Estável (9)      ██ 4.8%
  Separado (2)           ▌ 1.1%

Religião:
  Católico (109)         ██████████████████████████ 58.6%
  Evangélico (35)        ████████ 18.8%
  Espírita (20)          ████ 10.8%
  Sem religião (13)      ██ 7.0%
  Outras (9)             █ 4.8%
```

**Perfil de Cuidados:**
- **115 usam fralda** (61.8%)
- **110 deambulam** (59.1% - caminham com/sem auxílio)
- **76 não deambulam** (40.9% - acamados/cadeirantes)

---

## Endpoints Disponíveis

### 1. Listar Todos os Assistidos

Retorna todos os assistidos cadastrados (ativos e inativos).

```
GET /api/assistido/listar/todos
```

**Autenticação:** Bearer Token (duplo header)

**Parâmetros:** Nenhum

**Resposta:** Array direto com 186 registros

```json
[
  {
    "id": "uuid",
    "contratante_id": "uuid-do-contratante",
    "nome": "Nome Completo do Assistido",
    "apelido": "Apelido preferido",
    "hospital_referencia": "Hospital XYZ",
    "numero_carteira_plano_saude": "123456789",
    "sexo": "F",
    "data_nascimento": "15/04/1940",
    "foto_assistido": "uuid.jpg",
    "numero_celular": "(32) 99999-9999",
    "email": "assistido@exemplo.com",
    "rg": "MG12345678",
    "relatorio": "uuid-relatorio.pdf",
    "cpf": "000.000.000-00",
    "estado_civil": 3,
    "profissao": "aposentada",
    "reside": 4,
    "religiao": 1,
    "cep": "36000-000",
    "logradouro": "Rua Exemplo",
    "numero_endereco": 123,
    "cidade": "Juiz de Fora",
    "bairro": "Centro",
    "estado": "MG",
    "como_chegar": "Ponto de referência: Próximo ao supermercado X. Pegar ônibus 123...",
    "tenant_id": 1,
    "created_at": "2023-08-02 19:59:40",
    "updated_at": "2024-06-05 08:39:04",
    "telefone_residencial": "(32) 3215-4444",
    "complemento": "Apto 1102",
    "ativo": 1,
    "origem_telefone": "55",
    "latitude": -21.766997,
    "longitude": -43.347665,
    "matricula": 25,

    // Perfil social e comportamental
    "gosta_fazer_no_lazer": "Assistir TV, ouvir música",
    "habilidades": "Costura, culinária",
    "gosta_animais": "Sim, especialmente gatos",
    "gosta_terapia_manual": "Sim, massagem relaxante",
    "gosta_plantas": "Sim, tem jardim",
    "gosta_musicas": "MPB, seresta",
    "gosta_ler": "Sim, romances",
    "pode_incentivar_sair_casa": "Sim, gosta de passear",
    "que_mais_irrita": "Barulho, falta de paciência",
    "alteracao_comportamento": "Agitação à noite",
    "quando_alteracao_comportamento": "Final da tarde",
    "como_lidar_alteracao_comportamento": "Música calma, conversa tranquila",
    "informacoes_adicionais": "Gosta de participar das atividades",

    // História de vida
    "profissao_anterior": "Professora",
    "tem_filhos": "Sim, 3 filhos",
    "tem_netos": "Sim, 5 netos",
    "nasceu_cresceu": "Juiz de Fora - MG",
    "pessoas_importantes": "Filhos, netos, marido falecido",
    "musicas_favoritas": "Dolores Duran, Tom Jobim",
    "alimentos_preferidos": "Feijão tropeiro, doce de leite",

    // Autonomia funcional
    "alimentar_independente": "Sim, com supervisão",
    "caminhar_independente": "Com andador",
    "banho_independente": "Não, necessita auxílio",
    "roupa_independente": "Sim",
    "estimular": "Conversar, música, TV",

    // Preferências e humor
    "conversa_ou_silencio": "Gosta de conversar",
    "atividades_felicidade": "Receber visitas, música",
    "humor": "Geralmente alegre",
    "tristeza_depressao": "Às vezes, sente falta do marido",
    "motivo_irritado": "Dor, sono interrompido",
    "assistir_tv": "Sim, novelas e jornal",
    "ouvir_musica": "Sim, MPB",
    "gosta_passear": "Sim",
    "local_gosta_passear": "Praça, casa de filhos",
    "receber_visitas": "Sim, adora",
    "interesse_eventos": "Festas familiares",
    "deixa_mais_feliz": "Família reunida",

    "relationship_search": "nome",

    // Dados médicos (objeto aninhado)
    "diagnostico": {
      "id": "uuid",
      "assistido_id": "uuid",
      "nome": "Demência\nArritmia cardíaca\nHipertensão",
      "peso": "70",
      "tipo_sanguineo": 1,
      "altura": "165",
      "plano_saude": "Unimed",
      "tem_alergia": 1,
      "qual_alergia": "Dipirona, AAS",
      "usa_frauda": 1,
      "deambula": 2,
      "alimentacao": 1,
      "rotina": "08:00 - Acordar, higiene, café\n10:00 - Medicamentos\n12:00 - Almoço...",
      "local_banho": 1,
      "tipo_evolucao": "normal",
      "lucidez": "Lúcido com lapsos",
      "tipo_dieta": "Pastosa",
      "diabetico": 1,
      "insulina": 1,
      "glicemia_capilar": 1,
      "glicemia_capilar_horarios": "07:00, 11:00, 17:00",
      "ajuda_alimentacao": "Supervisão",
      "tenant_id": 1,
      "created_at": "2024-06-05T11:39:04.000000Z",
      "updated_at": "2024-06-05T11:39:04.000000Z"
    }
  }
]
```

**Campos Importantes:**

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `nome` | string | Nome completo do assistido |
| `apelido` | string | Como prefere ser chamado |
| `cpf` | string | CPF (LGPD sensível) |
| `data_nascimento` | string | Formato DD/MM/YYYY |
| `numero_celular` | string | Telefone principal |
| `foto_assistido` | string | Nome do arquivo (path: `/storage/fotos/`) |
| `matricula` | int | Número da matrícula interna |
| `ativo` | boolean | 1 = recebendo cuidados, 0 = inativo |
| `contratante_id` | uuid | FK para contratante (familiar responsável) |
| `latitude`, `longitude` | float | Geolocalização do endereço |
| `como_chegar` | text | Instruções detalhadas de como chegar |

**Perfil Social (Campos de Texto Livre):**
- `gosta_fazer_no_lazer` - Hobbies e preferências
- `habilidades` - O que sabe/sabia fazer
- `que_mais_irrita` - Gatilhos de irritação
- `alteracao_comportamento` - Mudanças comportamentais
- `como_lidar_alteracao_comportamento` - Estratégias de manejo

**História de Vida (Humanização):**
- `profissao_anterior` - O que fazia antes de se aposentar
- `nasceu_cresceu` - Origens
- `pessoas_importantes` - Rede afetiva
- `musicas_favoritas`, `alimentos_preferidos` - Preferências

**Autonomia Funcional:**
- `alimentar_independente` - Se alimenta sozinho
- `caminhar_independente` - Mobilidade
- `banho_independente` - Higiene
- `roupa_independente` - Vestuário

---

### 2. Listar Assistidos Ativos

Retorna apenas assistidos com `ativo: 1`.

```
GET /api/assistido/listar/ativos
```

**Autenticação:** Bearer Token (duplo header)

**Parâmetros:** Nenhum

**Resposta:** Array direto com 81 registros

```json
[
  {
    "id": "uuid",
    "nome": "Nome Completo",
    "ativo": 1,
    // ... mesmos campos do endpoint /todos
  }
]
```

**Diferença para `/todos`:**
- Retorna apenas `ativo: 1`
- Usado em contextos operacionais (escalas, relatórios diários)
- Menos registros = mais performático

**Uso:**
- Listar assistidos que precisam de escala hoje
- Dashboard de aniversariantes ativos
- Matching guardião ↔ assistido disponível
- Relatórios de atendimento

---

### 3. Listar Contratantes

Retorna todos os contratantes (familiares/responsáveis) cadastrados.

```
GET /api/contratante/listar/todos
```

**Autenticação:** Bearer Token (duplo header)

**Parâmetros:** Nenhum

**Resposta:** Array direto com 260 registros

```json
[
  {
    "id": "uuid",
    "nome": "Nome do Familiar",
    "sexo": "M",
    "data_nascimento": "1970-05-20",
    "num_celular": "(32) 99999-9999",
    "email": "familiar@exemplo.com",
    "rg": "MG98765432",
    "cpf": "000.000.000-00",
    "cep": "36000-000",
    "logradouro": "Rua Exemplo",
    "num_residencia": "210",
    "cidade": "Juiz de Fora",
    "bairro": "Centro",
    "estado": "MG",
    "complemento": "Casa",
    "tenant_id": 1,
    "created_at": "2025-04-28T22:30:23.000000Z",
    "updated_at": "2025-05-11T15:41:54.000000Z",
    "cnpj": null,
    "ativo": 1,
    "matricula": 294,
    "relationship_search": "nome"
  }
]
```

**Campos Importantes:**

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `nome` | string | Nome completo do contratante |
| `num_celular` | string | Telefone principal (contato para cobrança/comunicação) |
| `email` | string | Email para envio de relatórios/faturas |
| `cpf` | string | CPF (para emissão de NF) |
| `cnpj` | string | CNPJ (se contrato empresarial) |
| `matricula` | int | Número da matrícula interna |
| `ativo` | boolean | 1 = ativo, 0 = inativo |

**Uso:**
- Enviar relatórios diários via WhatsApp/Email
- Emitir faturas e cobranças
- Comunicar emergências ou alterações no atendimento
- Satisfação do cliente (NPS)

**Relação com Assistidos:**
- Um contratante pode ter múltiplos assistidos (filhos cuidando de pais + tios)
- Um assistido tem um `contratante_id` (responsável financeiro)

---

## Estrutura de Dados Detalhada

### Objeto `diagnostico`

Informações médicas e de saúde do assistido (aninhado).

```json
{
  "id": "uuid",
  "assistido_id": "uuid",
  "nome": "Demência\nArritmia cardíaca\nHipertensão",
  "peso": "70",
  "tipo_sanguineo": 1,
  "altura": "165",
  "plano_saude": "Unimed",
  "tem_alergia": 1,
  "qual_alergia": "Dipirona, AAS",
  "usa_frauda": 1,
  "deambula": 2,
  "alimentacao": 1,
  "rotina": "Descrição completa da rotina diária...",
  "local_banho": 1,
  "tipo_evolucao": "normal",
  "lucidez": "Lúcido com lapsos",
  "tipo_dieta": "Pastosa",
  "diabetico": 1,
  "insulina": 1,
  "glicemia_capilar": 1,
  "glicemia_capilar_horarios": "07:00, 11:00, 17:00",
  "ajuda_alimentacao": "Supervisão"
}
```

**Campos Críticos para Matching:**

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `nome` | text | Diagnósticos (separados por `\n`) |
| `usa_frauda` | int | 1 = sim, 2 = não |
| `deambula` | int | 1 = sim (caminha), 2 = não (acamado), 3 = com auxílio |
| `alimentacao` | int | Tipo de alimentação |
| `diabetico` | int | 1 = sim, null = não |
| `insulina` | int | Aplica insulina (1 = sim) |
| `glicemia_capilar` | int | Necessita medição (1 = sim) |
| `tem_alergia` | int | 1 = sim, 2 = não |
| `qual_alergia` | text | Lista de alergias medicamentosas |
| `rotina` | text | Rotina completa de cuidados (crítico para treinamento do guardião) |

**Campo `rotina` (Exemplo Real):**

```
08:00 - Administrar medicamentos em jejum
09:00 - Café da manhã (evitar café puro, dar leite)
10:30 - Banho no chuveiro (supervisão)
      - Lavar cabelos
      - Aplicar hidratante
      - Secar bem as dobras
12:00 - Almoço (supervisão, dieta pastosa)
14:00 - Medicamentos pós-almoço
16:00 - Lanche (vitamina com Nutrem)
18:00 - Jantar leve
20:00 - Preparar para dormir
      - Retirar prótese dentária
      - Trocar fralda
      - Verificar glicemia

OBSERVAÇÕES:
- Oferecer líquidos constantemente
- Gosta de música (MPB)
- Não gosta de perder autonomia (ajudar sem que perceba)
```

---

## Dicionário de Dados

### Códigos de Estado Civil

| Código | Descrição | Quantidade |
|--------|-----------|------------|
| 1 | Solteiro(a) | 61 |
| 2 | Casado(a) | 32 |
| 3 | Divorciado(a) | 33 |
| 4 | Separado(a) | 2 |
| 5 | União Estável | 9 |
| 6 | Viúvo(a) | 49 |

### Códigos de Religião

| Código | Descrição | Quantidade |
|--------|-----------|------------|
| 1 | Católico(a) | 109 |
| 2 | (Não mapeado) | 1 |
| 3 | Espírita | 20 |
| 4 | Evangélico(a) | 35 |
| 5 | Sem religião | 13 |
| 9 | (Outro) | 1 |
| 10 | (Outro) | 7 |

### Códigos de "Com quem reside"

| Código | Descrição | Quantidade |
|--------|-----------|------------|
| 1 | Sozinho(a) | 57 |
| 2 | (Não mapeado) | 1 |
| 3 | Cônjuge | 8 |
| 4 | Filhos/Familiares | 69 |
| 5 | Outro | 6 |
| 6 | (Não mapeado) | 3 |
| 7 | (Não mapeado) | 3 |
| 8 | Casa de repouso/ILP | 39 |

### Códigos de Tipo Sanguíneo

| Código | Tipo | Quantidade |
|--------|------|------------|
| 1 | A+ | 72 |
| 2 | A- | 5 |
| 3 | B+ | 4 |
| 5 | B- | 5 |
| 6 | AB+ | 1 |
| 7 | O+ | 32 |
| 8 | O- | 9 |
| 9 | Não informado | 54 |

### Códigos de Deambulação

| Código | Descrição | Quantidade |
|--------|-----------|------------|
| 1 | Sim, deambula | 110 |
| 2 | Não, acamado/cadeirante | 59 |
| 3 | Com auxílio (andador/bengala) | 13 |

### Códigos de Local de Banho

| Código | Descrição |
|--------|-----------|
| 1 | Chuveiro |
| 2 | Leito (banho acamado) |
| 3 | Banheira |

---

## Casos de Uso

### 1. Matching Inteligente Assistido ↔ Guardião

```python
import requests
from datetime import datetime

TOKEN = "seu_token"
headers = {
    "Authorization": f"Bearer {TOKEN}",
    "token": TOKEN,
    "Accept": "application/json"
}

# Buscar assistido que precisa de cuidador
assistido_id = "uuid-do-assistido"
response = requests.get(
    "https://ws.ciaprimecare.com.br/api/assistido/listar/ativos",
    headers=headers
)
assistidos = response.json()
assistido = next(a for a in assistidos if a['id'] == assistido_id)

# Extrair requisitos do assistido
diagnostico = assistido['diagnostico']
requisitos = {
    "usa_frauda": diagnostico['usa_frauda'] == 1,
    "acamado": diagnostico['deambula'] == 2,
    "diabetico": diagnostico.get('diabetico') == 1,
    "insulina": diagnostico.get('insulina') == 1,
    "glicemia": diagnostico.get('glicemia_capilar') == 1,
    "banho_leito": diagnostico['local_banho'] == 2,
    "localizacao": assistido['cidade'],
    "religiao": assistido['religiao']  # Match cultural
}

# Buscar guardiões compatíveis (ver documentação funcionarios.md)
funcionarios = requests.get(
    "https://ws.ciaprimecare.com.br/api/funcionario/acessar/ativos",
    headers=headers
).json()['data']

# Filtrar por habilidades
candidatos = []
for func in funcionarios:
    if func['funcao']['eh_guardiao'] != 1:
        continue

    # Match por habilidades (integrar com candidatos.md)
    score = 0
    if requisitos['acamado'] and func.get('banho_leito'):
        score += 3
    if requisitos['insulina'] and func.get('aplicar_insulina'):
        score += 3
    if requisitos['glicemia'] and func.get('glicemia_capilar'):
        score += 2
    if func['cidade'] == requisitos['localizacao']:
        score += 2

    candidatos.append((score, func))

# Ordenar e retornar top 3
candidatos.sort(reverse=True, key=lambda x: x[0])
top_candidatos = [c[1] for c in candidatos[:3]]

# Notificar candidatos
for candidato in top_candidatos:
    mensagem = f"""
    🏥 NOVA OPORTUNIDADE DE TRABALHO

    Assistido: {assistido['apelido'] or assistido['nome'].split()[0]}
    Local: {assistido['bairro']}, {assistido['cidade']}
    Perfil: {'Acamado' if requisitos['acamado'] else 'Deambula'}

    Como chegar:
    {assistido['como_chegar'][:200]}...

    Interessado? Responda SIM
    """
    enviar_whatsapp(candidato['num_celular'], mensagem)
```

### 2. Dashboard de Aniversariantes (Assistidos)

```python
from datetime import datetime

# Buscar assistidos ativos
assistidos = requests.get(url_ativos, headers=headers).json()

# Filtrar aniversariantes de outubro
mes_atual = 10
aniversariantes = []
for assistido in assistidos:
    try:
        data_nasc = datetime.strptime(assistido['data_nascimento'], '%d/%m/%Y')
        if data_nasc.month == mes_atual:
            idade = datetime.now().year - data_nasc.year
            aniversariantes.append({
                'nome': assistido['nome'],
                'data': data_nasc.day,
                'idade': idade,
                'contratante_id': assistido['contratante_id']
            })
    except:
        continue

aniversariantes.sort(key=lambda x: x['data'])

# Para cada aniversariante, notificar contratante e guardião
for aniv in aniversariantes:
    if aniv['data'] == datetime.now().day:
        # Buscar contratante
        contratante = buscar_contratante(aniv['contratante_id'])

        mensagem = f"""
        🎂 Hoje é aniversário de {aniv['nome']}!
        {aniv['idade']} anos!

        Lembre-se de comemorar com o assistido.
        """

        enviar_whatsapp(contratante['num_celular'], mensagem)
```

### 3. Relatório Diário para Contratante

```python
# Buscar assistido e seu guardião escalado hoje
assistido = buscar_assistido_por_id(assistido_id)
escala_hoje = buscar_escala_hoje(assistido_id)
guardiao = escala_hoje['funcionario']

# Gerar relatório (integrar com módulo de ponto)
relatorio = f"""
📋 RELATÓRIO DIÁRIO - {datetime.now().strftime('%d/%m/%Y')}

Assistido: {assistido['nome']}
Guardião: {guardiao['nome']}

ROTINA CUMPRIDA:
✅ Higiene matinal realizada às 08:30
✅ Medicamentos administrados (08:00, 12:00, 18:00)
✅ Alimentação: 3 refeições completas
✅ Sinais vitais: PA 120/80, Temp 36.5°C
✅ Glicemia: 110 mg/dL (07:00), 95 mg/dL (17:00)

OBSERVAÇÕES:
{assistido['diagnostico']['rotina'][:300]}

HUMOR/COMPORTAMENTO:
Assistido apresentou bom humor durante o dia, participou das atividades propostas.

Qualquer dúvida, estamos à disposição! 💙
Cia Cuidadores
"""

# Enviar para contratante
contratante = buscar_contratante(assistido['contratante_id'])
enviar_whatsapp(contratante['num_celular'], relatorio)
```

### 4. Mapa de Assistidos (Geo-referenciamento)

```python
import folium

# Buscar assistidos ativos com localização
assistidos = requests.get(url_ativos, headers=headers).json()
assistidos_geo = [
    a for a in assistidos
    if a.get('latitude') and a.get('longitude')
]

# Criar mapa centrado em Juiz de Fora
mapa = folium.Map(location=[-21.76, -43.35], zoom_start=13)

# Adicionar marcadores
for assistido in assistidos_geo:
    popup_html = f"""
    <b>{assistido['nome']}</b><br>
    {assistido['logradouro']}, {assistido['numero_endereco']}<br>
    {assistido['bairro']}<br><br>
    <b>Diagnóstico:</b><br>
    {assistido['diagnostico']['nome'][:100]}...<br><br>
    <b>Como chegar:</b><br>
    {assistido['como_chegar'][:200]}...
    """

    folium.Marker(
        location=[assistido['latitude'], assistido['longitude']],
        popup=folium.Popup(popup_html, max_width=300),
        icon=folium.Icon(color='red', icon='user')
    ).add_to(mapa)

# Salvar mapa
mapa.save('assistidos_mapa.html')

# Uso: Otimizar rotas de supervisão, alocar guardiões por região
```

### 5. Auditoria LGPD - Dados Sensíveis de Saúde

```python
# Assistidos contêm DADOS SENSÍVEIS DE SAÚDE (Art. 11 LGPD)
# - Diagnósticos médicos
# - Alergias medicamentosas
# - Tipo sanguíneo
# - Rotinas de cuidado

# Implementar log de auditoria
def log_acesso_assistido(usuario_id, assistido_id, motivo):
    log_entry = {
        'timestamp': datetime.now().isoformat(),
        'usuario_id': usuario_id,
        'assistido_id': assistido_id,
        'motivo': motivo,
        'ip_address': get_client_ip()
    }

    # Salvar em banco de auditoria (NUNCA deletar)
    save_audit_log(log_entry)

# Uso obrigatório antes de acessar dados de assistido
log_acesso_assistido(
    usuario_id='uuid-do-usuario',
    assistido_id='uuid-do-assistido',
    motivo='Consulta para elaboração de escala mensal'
)

# Criptografar campos sensíveis em storage local
campos_sensiveis = ['cpf', 'rg', 'diagnostico.nome', 'diagnostico.qual_alergia']
```

---

## Integrações Importantes

### Com Módulo de Escalas

```python
# Gerar escala considerando perfil do assistido
assistido = buscar_assistido(assistido_id)
diagnostico = assistido['diagnostico']

# Definir requisitos da escala
if diagnostico['deambula'] == 2:  # Acamado
    turno_recomendado = "12x36"  # Necessita cuidado intensivo
elif diagnostico['usa_frauda'] == 1:
    turno_recomendado = "12x36"
else:
    turno_recomendado = "44 semanais"  # Cuidado leve

# Buscar guardiões com habilidades necessárias
guardioes_compativeis = buscar_guardioes_por_perfil(
    acamado=(diagnostico['deambula'] == 2),
    insulina=(diagnostico.get('insulina') == 1),
    regiao=assistido['cidade']
)
```

### Com Módulo de Contrato

```python
# Vincular assistido → contratante → contrato
assistido = buscar_assistido(assistido_id)
contratante = buscar_contratante(assistido['contratante_id'])

# Buscar contrato ativo
contrato = buscar_contrato_ativo(contratante['id'], assistido['id'])

# Validar vigência antes de escalar
if contrato['data_fim'] < datetime.now():
    notificar_contrato_vencido(contratante['num_celular'])
```

---

## Limitações e Considerações

**Dados Sensíveis de Saúde (LGPD Art. 11):**
- Diagnósticos médicos, alergias, tipo sanguíneo → Categoria especial de dados
- **Necessita consentimento EXPLÍCITO** do titular ou representante legal
- Implementar controles de acesso rigorosos
- Manter audit trail permanente
- Criptografar em storage e trânsito

**Inconsistências de Dados:**
- Campo `data_nascimento` em formato DD/MM/YYYY (diferente de funcionários que é YYYY-MM-DD)
- Campos de texto livre (`gosta_fazer_no_lazer`, `rotina`) → variação grande de qualidade
- Nem todos assistidos têm `diagnostico` completo
- Campos de geolocalização podem estar vazios

**Performance:**
- 186 registros totais (carga razoável)
- Objeto `diagnostico` aninhado aumenta payload
- Para dashboards: extrair e cachear localmente (TTL 10-15 min)

**Multi-tenancy:**
- Campo `tenant_id` indica unidade/franquia
- Importante para isolamento de dados entre unidades

---

## Próximos Passos

- [ ] Mapear endpoint de **criação/atualização** de assistido
- [ ] Mapear endpoint de **foto** do assistido (upload/download)
- [ ] Mapear endpoint de **relatório** PDF (download)
- [ ] Documentar endpoint de **histórico médico** (se existir)
- [ ] Criar template de relatório diário humanizado (integrar com IA)
- [ ] Implementar sistema de consentimento LGPD para assistidos
- [ ] Mapear relacionamento assistido ↔ múltiplos contratantes (se existir)

---

**Documentado por:** CODR Studio
**Data:** 2025-10-12
**Dados reais do sistema:** Sim (186 assistidos totais, 81 ativos, 260 contratantes)

[← Voltar ao README](./README.md) | [Ver Funcionários →](./funcionarios.md) | [Referência Rápida →](./endpoints.md)
