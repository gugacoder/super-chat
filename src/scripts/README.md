# Scripts de Documentação Help Docs

Scripts Python para extrair documentação das páginas React e popular a coleção `help_docs` no MongoDB.

## 📋 Pré-requisitos

- Python 3.8+
- MongoDB rodando e acessível
- Acesso ao banco de dados da Cia Cuidadores

## 🚀 Instalação

### 1. Criar ambiente virtual

```bash
cd src/scripts
python3 -m venv .venv
source .venv/bin/activate  # Linux/Mac
# ou
.venv\Scripts\activate  # Windows
```

### 2. Instalar dependências

```bash
pip install -r requirements.txt
```

## 📖 Uso

### Passo 1: Extrair documentação das páginas

```bash
python extract-help-docs.py
```

Este script:
- Varre todos os arquivos `.tsx` em `src/dashboard/src/pages/`
- Extrai títulos, descrições, seções e conteúdo
- Gera keywords automaticamente
- Salva resultado em `src/.tmp/help_docs_extracted.json`

**Saída esperada:**
```
🔍 Extraindo documentação das páginas React...
📄 Encontradas 18 páginas
  ➜ Processando Home.tsx...
  ➜ Processando RecrutamentoAutomatizado.tsx...
  ...
✅ Extração concluída!
📊 Total de documentos: 18
💾 Arquivo salvo em: src/.tmp/help_docs_extracted.json
```

### Passo 2: Popular MongoDB

```bash
# Configurar variáveis de ambiente (opcional)
export MONGO_URI="mongodb://user:pass@host:27017/"
export MONGO_DB="ciacuidadores"

# Executar script
python populate-help-docs.py
```

**Variáveis de ambiente:**

| Variável | Descrição | Padrão |
|----------|-----------|--------|
| `MONGO_URI` | URI de conexão MongoDB | `mongodb://localhost:27017/` |
| `MONGO_DB` | Nome do banco de dados | `ciacuidadores` |

**Saída esperada:**
```
🚀 POPULANDO HELP_DOCS NO MONGODB
✅ Conectado ao MongoDB: mongodb://...
📊 Criando índices...
📝 Inserindo 18 documentos...
✅ 18 documentos inseridos com sucesso!
🔍 Verificando dados...
```

## 📊 Estrutura dos Documentos

Cada documento na coleção `help_docs` contém:

```json
{
  "_id": "help_home",
  "titulo": "Proposta de Automação Inteligente",
  "descricao": "8 soluções de IA integradas...",
  "conteudo": "# Título\n\n## Seção...",
  "keywords": ["recrutamento", "ia", "dashboard"],
  "categoria": "funcionalidade",
  "url": "/",
  "secao": "Nossa Proposta",
  "created_at": "2025-10-16T...",
  "updated_at": "2025-10-16T..."
}
```

## 🔍 Testando Buscas

### Busca por keywords

```javascript
db.help_docs.find({ keywords: "recrutamento" })
```

### Busca full-text

```javascript
db.help_docs.find({
  $text: { $search: "candidato entrevista" }
})
```

### Busca por categoria

```javascript
db.help_docs.find({ categoria: "dashboard" })
```

## 🔗 Próximos Passos

Após popular o MongoDB, adicione a tool `help_search_tool` no workflow n8n:

1. Criar nova tool workflow no n8n
2. Adicionar action `help_search` no switch
3. Configurar busca MongoDB usando `$text` search ou `$regex`

Exemplo de payload da tool:
```json
{
  "action": "help_search",
  "payload": {
    "query": "como funciona recrutamento",
    "limit": 3
  }
}
```

## 📝 Notas

- Os scripts **não modificam** as páginas React originais
- A extração é **read-only**
- Keywords são geradas automaticamente baseadas no conteúdo
- Índices de texto permitem busca semântica eficiente

## 🐛 Troubleshooting

### Erro: `ModuleNotFoundError: No module named 'pymongo'`

Certifique-se de ativar o ambiente virtual:
```bash
source .venv/bin/activate
pip install -r requirements.txt
```

### Erro: `Connection refused` ao conectar MongoDB

Verifique se o MongoDB está rodando:
```bash
# Linux/Mac
sudo systemctl status mongod

# Docker
docker ps | grep mongo
```

### Arquivo `help_docs_extracted.json` não encontrado

Execute primeiro o script de extração:
```bash
python extract-help-docs.py
```

## 📞 Suporte

Para dúvidas ou problemas, consulte a documentação do projeto em `/CLAUDE.md`.
