# Prime Chats - Artifacts Viewer

## Mimetypes Suportados

O `ArtifactViewer` (`src/app/src/components/chat/artifacts/viewers/ArtifactViewer.tsx`) suporta os seguintes tipos de arquivo:

### ✅ Implementados

| Mimetype | Viewer | Descrição |
|----------|--------|-----------|
| `text/plain` | `TextViewer` | Arquivos de texto puro |
| `text/markdown` | `TextViewer` | Arquivos Markdown |
| `text/csv` | `CSVViewer` | Arquivos CSV (tabelas) |
| `image/*` | `ImageViewer` | Qualquer tipo de imagem (PNG, JPG, GIF, SVG, etc.) |

### 🚧 Em Desenvolvimento (Placeholders)

| Mimetype | Status | Funcionalidade Atual |
|----------|--------|----------------------|
| `application/pdf` | Placeholder | Exibe mensagem "em desenvolvimento" + link para abrir em nova aba |
| `text/html` | Placeholder | Exibe mensagem "em desenvolvimento" |

### ❌ Não Suportados

Qualquer mimetype não listado acima exibirá uma mensagem de "Tipo de arquivo não suportado" com o nome do arquivo e o mimetype.

## Estrutura de Viewers

```
src/app/src/components/chat/artifacts/viewers/
├── ArtifactViewer.tsx    # Roteador principal (router por mimetype)
├── TextViewer.tsx        # text/plain, text/markdown
├── ImageViewer.tsx       # image/*
├── CSVViewer.tsx         # text/csv
└── [futuros viewers]     # PDFViewer, HTMLViewer, etc.
```

## Adicionando Novos Mimetypes

Para adicionar suporte a um novo mimetype:

1. Crie um novo viewer component em `src/app/src/components/chat/artifacts/viewers/`
2. Importe o viewer no `ArtifactViewer.tsx`
3. Adicione a condição de mimetype no router do `ArtifactViewer`
4. Atualize esta documentação
