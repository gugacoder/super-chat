# 📦 Usando Mock Database (Sem MongoDB)

Como o MongoDB remoto está indisponível e não há MongoDB local instalado, criamos uma solução alternativa: **mock-database.json** - um arquivo JSON com todos os dados que pode ser usado diretamente pela aplicação.

---

## ✅ Validação dos Dados

```bash
python test-mock-data.py
```

**Resultado:**
```
✓ Collections com dados: 17/17
✓ Total de documentos: 32
✓ Dados mock validados com sucesso!
```

**Todos os relacionamentos estão corretos:**
- ✅ candidato → entrevista
- ✅ funcionário → candidato
- ✅ assistido → relatório
- ✅ funcionário → relatório

---

## 📖 Como Usar em Python

### Opção 1: Carregar JSON Diretamente

```python
import json
from pathlib import Path

# Carregar dados mock
mock_file = Path(__file__).parent / "mock-database.json"
with open(mock_file, 'r', encoding='utf-8') as f:
    db = json.load(f)

# Usar como se fosse MongoDB
candidatos = db["candidatos"]
entrevistas = db["entrevistas"]

# Buscar candidato por score
candidatos_aprovados = [c for c in candidatos if c["score_confianca"] >= 80]

print(f"Encontrados {len(candidatos_aprovados)} candidatos aprovados")
for c in candidatos_aprovados:
    print(f"  - {c['nome']}: {c['score_confianca']}%")
```

---

### Opção 2: Classe Helper (Simula MongoDB)

```python
import json
from typing import List, Dict, Any, Optional

class MockDatabase:
    """Simula operações básicas de MongoDB usando JSON"""

    def __init__(self, json_file: str):
        with open(json_file, 'r', encoding='utf-8') as f:
            self._data = json.load(f)

    def collection(self, name: str):
        """Retorna uma collection (lista de documentos)"""
        return MockCollection(self._data.get(name, []))

class MockCollection:
    """Simula uma collection do MongoDB"""

    def __init__(self, data: List[Dict]):
        self._data = data

    def find(self, query: Optional[Dict] = None) -> List[Dict]:
        """Busca documentos que correspondem ao query"""
        if query is None:
            return self._data

        result = []
        for doc in self._data:
            if self._matches(doc, query):
                result.append(doc)
        return result

    def find_one(self, query: Dict) -> Optional[Dict]:
        """Retorna o primeiro documento que corresponde"""
        results = self.find(query)
        return results[0] if results else None

    def _matches(self, doc: Dict, query: Dict) -> bool:
        """Verifica se documento corresponde ao query"""
        for key, value in query.items():
            if "." in key:  # Nested field (ex: "endereco.bairro")
                parts = key.split(".")
                doc_value = doc
                for part in parts:
                    doc_value = doc_value.get(part, {})
                    if not isinstance(doc_value, dict):
                        break
            else:
                doc_value = doc.get(key)

            if doc_value != value:
                return False
        return True

# Usar
db = MockDatabase("mock-database.json")

# Buscar candidatos por bairro
candidatos = db.collection("candidatos")
do_centro = candidatos.find({"endereco.bairro": "Centro"})

print(f"Candidatos do Centro: {len(do_centro)}")
for c in do_centro:
    print(f"  - {c['nome']}")

# Buscar relatórios com alertas
relatorios = db.collection("relatorios")
com_alertas = [r for r in relatorios.find() if r.get("alertas_detectados")]

print(f"\nRelatórios com alertas: {len(com_alertas)}")
for r in com_alertas:
    print(f"  Data: {r['data_plantao']}")
    for alerta in r["alertas_detectados"]:
        print(f"    - {alerta['tipo']} ({alerta['severidade']})")
```

---

### Opção 3: Integração com Streamlit

```python
import streamlit as st
import json
from pathlib import Path

@st.cache_data
def load_mock_db():
    """Carrega dados mock (com cache para performance)"""
    mock_file = Path(__file__).parent / "mock-database.json"
    with open(mock_file, 'r', encoding='utf-8') as f:
        return json.load(f)

# Usar na aplicação
db = load_mock_db()

st.title("Dashboard CiaPrime")

# Mostrar candidatos
candidatos = db["candidatos"]
st.header(f"📋 Candidatos ({len(candidatos)})")

for c in candidatos:
    with st.expander(f"{c['nome']} - Score: {c['score_confianca']}%"):
        col1, col2 = st.columns(2)
        with col1:
            st.write(f"**Status:** {c['status']}")
            st.write(f"**Convocado:** {'✅ Sim' if c['convocado'] else '⏳ Não'}")
        with col2:
            st.write(f"**Experiência:** {c['experiencia']['anos_total']} anos")
            st.write(f"**Canal:** {c['canal_origem']}")

# Mostrar métricas
metricas = db["metricas_dashboard"][0]
col1, col2, col3 = st.columns(3)

with col1:
    st.metric("Currículos Hoje", metricas["recrutamento"]["curriculos_cadastrados"])
with col2:
    st.metric("Entrevistas", metricas["recrutamento"]["entrevistas_realizadas"])
with col3:
    no_show = metricas["recrutamento"]["taxa_no_show"] * 100
    st.metric("Taxa No-Show", f"{no_show:.1f}%")
```

---

## 🔍 Queries Úteis

### Buscar candidatos aprovados

```python
candidatos = db["candidatos"]
aprovados = [c for c in candidatos if c["status"] == "aprovado"]
```

### Buscar relatórios com alertas críticos

```python
relatorios = db["relatorios"]
criticos = [
    r for r in relatorios
    if any(a["severidade"] == "alta" for a in r.get("alertas_detectados", []))
]
```

### Buscar guardiões em risco (nível vermelho)

```python
comportamentos = db["comportamento_guardiao"]
em_risco = [c for c in comportamentos if c["nivel"] == "vermelho"]

for comp in em_risco:
    print(f"{comp['funcionario_id']}: {comp['pct_falha']}% falha")
```

### Buscar insights não visualizados

```python
insights = db["insights_ia"]
nao_visualizados = [i for i in insights if not i["visualizado"]]

for insight in nao_visualizados:
    print(f"{insight['severidade']}: {insight['titulo']}")
```

### Buscar notificações não lidas

```python
notificacoes = db["notificacoes"]
nao_lidas = [n for n in notificacoes if not n.get("lida", False)]

print(f"Você tem {len(nao_lidas)} notificações não lidas")
```

---

## 🔄 Simular Inserção de Dados

### Adicionar novo candidato

```python
import json
from datetime import datetime

# Carregar
with open("mock-database.json", 'r') as f:
    db = json.load(f)

# Criar novo candidato
novo_candidato = {
    "_id": "cand_demo_002",
    "nome": "João Silva",
    "telefone": "+5532999990000",
    "email": "joao@email.com",
    "score_confianca": 85,
    "status": "aprovado",
    "convocado": True,
    "canal_origem": "Demo Web",
    "created_at": datetime.utcnow().isoformat() + "Z"
}

# Adicionar
db["candidatos"].append(novo_candidato)

# Salvar
with open("mock-database.json", 'w') as f:
    json.dump(db, f, indent=2, ensure_ascii=False)

print(f"✓ Candidato {novo_candidato['nome']} adicionado!")
```

---

## 📊 Estatísticas dos Dados Mock

| Collection | Documentos | Descrição |
|------------|------------|-----------|
| candidatos | 1 | Maria Santos (score 94%) |
| entrevistas | 1 | Entrevista realizada com análise IA |
| interacoes_whatsapp | 3 | Histórico completo de mensagens |
| assistidos | 1 | Dona Maria Silva (Alzheimer, 82 anos) |
| funcionarios | 1 | Maria Santos contratada |
| relatorios | 2 | 1 normal + 1 com alertas |
| expectativas | 2 | Ponto entrada e almoço |
| registros_expectativas | 3 | Cumprimento de expectativas |
| comportamento_guardiao | 3 | Níveis verde, amarelo e vermelho |
| analises_matching | 1 | Matching completo com justificativa |
| metricas_dashboard | 1 | Métricas do dia 13/10 |
| insights_ia | 2 | 1 crítico + 1 médio |
| conversas_chat | 1 | Conversa com 4 mensagens |
| notificacoes | 3 | Alertas variados |
| fila_aprovacoes | 3 | Itens pendentes |
| audit_logs | 2 | Logs de ações |
| usuarios | 2 | Admin + Supervisora |

**Total: 32 documentos em 17 collections**

---

## 🚀 Migrar para MongoDB Real (Futuro)

Quando o MongoDB estiver disponível, você pode migrar facilmente:

```python
from pymongo import MongoClient
import json

# Carregar mock
with open("mock-database.json", 'r') as f:
    db_mock = json.load(f)

# Conectar MongoDB real
client = MongoClient("mongodb://localhost:27017")
db_real = client.ciaprime_demo

# Migrar cada collection
for collection_name, documents in db_mock.items():
    if collection_name == "info":
        continue

    if documents:
        collection = db_real[collection_name]
        collection.insert_many(documents)
        print(f"✓ {collection_name}: {len(documents)} documentos migrados")

print("\n✓ Migração completa!")
```

---

## 🎯 Uso na Demo de Recrutamento

O arquivo mock já está pronto para ser usado na demo do formulário de recrutamento:

```python
import streamlit as st
import json

# Carregar dados
with open("mock-database.json", 'r') as f:
    db = json.load(f)

# Usar normalmente
candidatos = db["candidatos"]
interacoes = db["interacoes_whatsapp"]

# Simular interações
for msg in interacoes:
    if msg["candidato_id"] == "cand001":
        st.chat_message("assistant").write(msg["mensagem"])
```

---

## ⚙️ Configuração Alternativa: TinyDB

Se preferir uma solução mais próxima de banco de dados real:

```bash
pip install tinydb
```

```python
from tinydb import TinyDB, Query

# Criar TinyDB a partir do JSON
db = TinyDB('ciaprime.db')

# Importar dados
import json
with open("mock-database.json", 'r') as f:
    mock_data = json.load(f)

# Popular
for collection_name, documents in mock_data.items():
    if collection_name != "info" and documents:
        table = db.table(collection_name)
        table.insert_multiple(documents)

# Usar como banco
Candidato = Query()
candidatos = db.table("candidatos")

# Buscar
aprovados = candidatos.search(Candidato.status == "aprovado")
print(f"Candidatos aprovados: {len(aprovados)}")
```

---

## 📝 Notas Importantes

1. **Performance**: O arquivo JSON tem apenas 32 documentos - adequado para demos
2. **Persistência**: Modificações no JSON são salvas localmente
3. **Concorrência**: Não há locks - apenas um processo deve escrever por vez
4. **Produção**: Esta solução é para **demo e desenvolvimento** apenas

---

**Resumo:**
✅ Dados mock prontos e validados
✅ 32 documentos em 17 collections
✅ Todos os relacionamentos corretos
✅ Pronto para uso em demos e desenvolvimento
✅ Migração futura para MongoDB é simples

---

**Arquivo gerado**: `mock-database.json` (117 KB)
**Teste**: `python test-mock-data.py` ✅ PASSOU
**Última validação**: 2025-10-14
