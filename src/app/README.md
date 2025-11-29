# CiaPrime Chat - Frontend App

Dashboard e Chat Analítico com IA para Cia Cuidadores.

## Scripts Disponíveis

```bash
npm run dev          # Inicia frontend + API em modo desenvolvimento
npm run build        # Build de produção (incrementa patch automaticamente)
npm run build:minor  # Build + incrementa versão minor (1.0.0 → 1.1.0)
npm run build:major  # Build + incrementa versão major (1.0.0 → 2.0.0)
npm run build:only   # Build sem incrementar versão
npm run start        # Inicia em modo produção
```

## Versionamento

A versão é incrementada automaticamente no build:

| Comando | Exemplo | Quando usar |
|---------|---------|-------------|
| `npm run build` | 1.0.0 → 1.0.1 | Correções, ajustes menores |
| `npm run build:minor` | 1.0.0 → 1.1.0 | Novas funcionalidades |
| `npm run build:major` | 1.0.0 → 2.0.0 | Breaking changes |
| `npm run build:only` | 1.0.0 → 1.0.0 | Rebuild sem mudar versão |

## Checklist de Deploy

1. **Antes do build:**
   - [ ] Testar localmente (`npm run dev`)
   - [ ] Verificar se não há erros de TypeScript
   - [ ] Commitar alterações

2. **Build:**
   ```bash
   npm run build        # para patches/fixes
   npm run build:minor  # para features novas
   ```

3. **Após o build:**
   - [ ] Commitar a nova versão: `git add package.json && git commit -m "chore: bump version"`
   - [ ] Deploy para produção

## Estrutura

```
src/app/
├── api/           # Backend Express (proxy para n8n)
├── src/           # Frontend React
│   ├── components/
│   ├── contexts/
│   ├── hooks/
│   ├── pages/
│   ├── services/
│   └── types/
├── dist/          # Build de produção (gitignored)
└── package.json
```
