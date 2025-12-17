# DOCUMENTACAO - Base IA

> **Embeddings e Vetores Semânticos de Documentação Interna**

Esta pasta contém representações vetoriais de documentação interna processada para consumo por sistemas de IA.

## 📌 O que vai aqui

- Embeddings de POPs
- Vetores semânticos de manuais
- Índices de busca de documentação interna
- Metadados processados para RAG
- Chunks de procedimentos

## 🎯 Propósito

Permitir que sistemas de IA:
- Respondam perguntas sobre procedimentos
- Auxiliem na busca de POPs relevantes
- Recomendem documentação apropriada
- Suportem chatbots internos
- Facilitem onboarding automatizado

## 🔄 Fonte de Dados

Os embeddings são gerados a partir de:
- `30-Aprovados-para-aprovacao/DOCUMENTACAO/`
- Apenas documentos oficiais e aprovados
- Processamento via `90-Metadados/Scripts/embed.sh`

## 🤖 Uso por Sistemas IA

### Assistente Virtual Interno
```
Usuário: "Como faço para movimentar um documento na base?"
IA: [Busca em embeddings de POPs]
IA: "Conforme POP-BC-001, você deve..."
```

### Busca Semântica
```
Query: "processo aprovação documentos"
→ Retorna: POP-BC-001, seção sobre aprovação
```

## 📊 Estrutura

```
50-Base-IA-para-IA/DOCUMENTACAO/
├── embeddings/
│   ├── pops-embeddings.json
│   └── indices/
├── chunks/
│   └── pops-chunks/
└── metadata/
    └── documentacao-registry.json
```

## 🔄 Atualização

Embeddings são regenerados:
- Automaticamente quando POPs são aprovados
- Manualmente via script de embedding
- Semanalmente (cron job)

---

**Para gerar embeddings:**
```bash
cd 90-Metadados/Scripts
./embed.sh --source=30-Aprovados/DOCUMENTACAO
```
