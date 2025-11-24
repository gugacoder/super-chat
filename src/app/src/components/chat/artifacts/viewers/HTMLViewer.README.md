# HTMLViewer

Visualizador de conteúdo HTML para artifacts com `mimetype: 'text/html'`.

## Recursos

- **Renderização segura**: Usa iframe com sandbox para isolar o conteúdo HTML
- **Controles**: Download, refresh, fullscreen
- **Suporte a conteúdo inline e URLs externas**
- **Tratamento de erros**: Fallback para abrir em nova aba
- **Dark mode**: Suporte completo ao tema escuro

## Uso

O HTMLViewer é automaticamente selecionado pelo `ArtifactViewer` quando o artifact tem `mimetype: 'text/html'`.

### Exemplo de artifact HTML inline

```json
{
  "type": "artifact",
  "text": "<!DOCTYPE html><html><body><h1>Hello World</h1></body></html>",
  "metadata": {
    "title": "Página de Exemplo",
    "filename": "exemplo.html",
    "mimetype": "text/html",
    "createdAt": "2025-11-24T10:00:00Z"
  }
}
```

### Exemplo de artifact HTML com URL externa

```json
{
  "type": "artifact",
  "href": "https://example.com/document.html",
  "text": "",
  "metadata": {
    "title": "Documento Externo",
    "filename": "documento.html",
    "mimetype": "text/html",
    "createdAt": "2025-11-24T10:00:00Z"
  }
}
```

## Segurança

O componente usa um iframe com as seguintes permissões de sandbox:

- `allow-scripts`: Permite execução de JavaScript no HTML
- `allow-same-origin`: Permite acesso a recursos do mesmo domínio
- `allow-popups`: Permite pop-ups (para links target="_blank")
- `allow-forms`: Permite envio de formulários

**Importante**: O conteúdo HTML é renderizado em um contexto isolado, mas ainda pode executar scripts. Use apenas com conteúdo confiável.

## Controles

- **Refresh (↻)**: Recarrega o conteúdo HTML
- **Fullscreen (⛶/⛶)**: Alterna entre modo fullscreen e normal
- **Download (↓)**: Baixa o arquivo HTML para o dispositivo

## Limitações

- Conteúdo que depende de recursos externos pode não carregar corretamente devido às restrições de sandbox
- Recursos como `window.top`, `window.parent` são bloqueados por segurança
- Formulários não podem fazer POST para domínios externos sem CORS
