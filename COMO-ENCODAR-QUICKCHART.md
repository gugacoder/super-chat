# Como Encodar URLs do QuickChart

Este guia mostra **3 métodos** para transformar uma configuração JSON do Chart.js em uma URL válida do QuickChart.

---

## 🎯 O Que Você Precisa Entender

**Entrada (JSON):**
```json
{
  "type": "line",
  "data": {
    "labels": ["Jan", "Fev"],
    "datasets": [{
      "data": [10, 20]
    }]
  }
}
```

**Saída (URL):**
```
https://quickchart.io/chart?c=%7Btype%3A%27line%27%2Cdata%3A...
```

O JSON é **URL-encoded** (caracteres especiais viram códigos como `%27` para `'`).

---

## 📋 Método 1: Usar o Script Node.js (Recomendado)

### Passo 1: Edite o arquivo `.tmp/encode-quickchart.js`

Altere a configuração do gráfico:

```javascript
const chartConfig = {
  type: 'bar',  // Mude o tipo: line, bar, pie, etc.
  data: {
    labels: ['A', 'B', 'C'],  // Seus labels
    datasets: [{
      label: 'Vendas',
      data: [10, 20, 30],  // Seus dados
      backgroundColor: 'rgba(54, 162, 235, 0.5)'
    }]
  }
}
```

### Passo 2: Execute

```bash
cd .tmp
node encode-quickchart.js
```

### Resultado:

```
================================================================================
📊 QUICKCHART URL ENCODER
================================================================================

📝 Configuração Original (JSON):
--------------------------------------------------------------------------------
{
  "type": "bar",
  "data": {
    "labels": ["A", "B", "C"],
    ...
  }
}

🔗 URL Encodada:
--------------------------------------------------------------------------------
https://quickchart.io/chart?width=800&height=400&c=%7Btype%3A%27bar%27...

📋 Copie e cole em:
   - Navegador (para visualizar)
   - curl -o grafico.png "URL"
   - <img src="URL">
================================================================================
```

---

## 🐍 Método 2: Usar o Script Python

### Passo 1: Edite o arquivo `.tmp/encode-quickchart.py`

```python
chart_config = {
    "type": "pie",
    "data": {
        "labels": ["Produto A", "Produto B"],
        "datasets": [{
            "data": [30, 70],
            "backgroundColor": ["red", "blue"]
        }]
    }
}
```

### Passo 2: Execute

```bash
cd .tmp
python encode-quickchart.py
```

Mesmo resultado formatado do Método 1.

---

## 💻 Método 3: Linha de Comando (Rápido)

### No Bash/Git Bash:

```bash
# Crie o JSON (sem quebras de linha!)
CONFIG='{"type":"line","data":{"labels":["A","B"],"datasets":[{"data":[1,2]}]}}'

# Encode com Python
ENCODED=$(python -c "import urllib.parse; print(urllib.parse.quote('$CONFIG'))")

# Gere a URL
echo "https://quickchart.io/chart?width=800&height=400&c=$ENCODED"
```

### No PowerShell:

```powershell
# Crie o JSON
$config = '{"type":"line","data":{"labels":["A","B"],"datasets":[{"data":[1,2]}]}}'

# Encode
$encoded = [System.Web.HttpUtility]::UrlEncode($config)

# Gere a URL
Write-Host "https://quickchart.io/chart?width=800&height=400&c=$encoded"
```

---

## 🌐 Método 4: Online (Sem Programação)

Use um URL encoder online:

1. Acesse: https://www.urlencoder.org/
2. Cole seu JSON:
   ```json
   {"type":"line","data":{"labels":["A","B"],"datasets":[{"data":[1,2]}]}}
   ```
3. Clique em "Encode"
4. Copie o resultado
5. Monte a URL:
   ```
   https://quickchart.io/chart?c=RESULTADO_AQUI
   ```

---

## 📝 Exemplos de Configurações Prontas

### Gráfico de Linha

```json
{
  "type": "line",
  "data": {
    "labels": ["Jan", "Fev", "Mar", "Abr"],
    "datasets": [{
      "label": "Vendas",
      "data": [10, 20, 15, 30],
      "borderColor": "rgb(75, 192, 192)",
      "fill": false
    }]
  }
}
```

### Gráfico de Barras

```json
{
  "type": "bar",
  "data": {
    "labels": ["Produto A", "Produto B", "Produto C"],
    "datasets": [{
      "label": "Vendas 2024",
      "data": [120, 190, 300],
      "backgroundColor": "rgba(54, 162, 235, 0.5)"
    }]
  }
}
```

### Gráfico de Pizza

```json
{
  "type": "pie",
  "data": {
    "labels": ["Red", "Blue", "Yellow"],
    "datasets": [{
      "data": [300, 50, 100],
      "backgroundColor": [
        "rgb(255, 99, 132)",
        "rgb(54, 162, 235)",
        "rgb(255, 205, 86)"
      ]
    }]
  }
}
```

---

## 🔧 Parâmetros Adicionais da URL

Além do `c=` (configuração), você pode adicionar:

```
https://quickchart.io/chart?
  width=800              # Largura em pixels
  &height=400            # Altura em pixels
  &c={...}               # Configuração (encodada)
  &backgroundColor=white # Cor de fundo
  &devicePixelRatio=2    # Para telas retina
```

---

## ⚡ Dicas Rápidas

### ✅ Boas Práticas

1. **Minifique o JSON**: Remova espaços e quebras de linha
   ```json
   {"type":"line","data":{"labels":["A"]}}
   ```

2. **Teste antes de encodar**: Cole o JSON em https://jsonlint.com/

3. **Use aspas simples no JavaScript**: Evita escape desnecessário
   ```javascript
   {type: 'line'}  // ✅ Melhor
   {"type": "line"}  // ⚠️ Funciona, mas gera mais %
   ```

### ❌ Erros Comuns

1. **JSON inválido**: Vírgula extra, falta de aspas
2. **Encodar duas vezes**: Não encode uma URL já encodada!
3. **Quebras de linha no JSON**: Remova antes de encodar

---

## 🚀 Uso em Código

### JavaScript/TypeScript

```typescript
function generateQuickChartUrl(config: object, width = 800, height = 400): string {
  const configJSON = JSON.stringify(config)
  const encoded = encodeURIComponent(configJSON)
  return `https://quickchart.io/chart?width=${width}&height=${height}&c=${encoded}`
}

// Uso
const chartConfig = {type: 'line', data: {...}}
const url = generateQuickChartUrl(chartConfig)
```

### Python

```python
import json
import urllib.parse

def generate_quickchart_url(config: dict, width=800, height=400) -> str:
    config_json = json.dumps(config)
    encoded = urllib.parse.quote(config_json)
    return f"https://quickchart.io/chart?width={width}&height={height}&c={encoded}"

# Uso
chart_config = {"type": "line", "data": {...}}
url = generate_quickchart_url(chart_config)
```

---

## 📚 Recursos Úteis

- 📖 Documentação QuickChart: https://quickchart.io/documentation/
- 📖 Chart.js (tipos de gráfico): https://www.chartjs.org/docs/
- 🔧 JSON Validator: https://jsonlint.com/
- 🔧 URL Encoder: https://www.urlencoder.org/

---

**Criado em**: 2025-01-23
**Localização**: `.tmp/COMO-ENCODAR-QUICKCHART.md`
