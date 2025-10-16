# Docker Setup - Cia Cuidadores Dashboard

Instruções para executar o Dashboard Cia Cuidadores usando Docker.

## 📦 Estrutura

```
.
├── docker/
│   ├── Dockerfile              # Multi-stage Dockerfile
│   └── README.md              # Este arquivo
├── docker-compose.yml         # Configuração de desenvolvimento
├── docker-compose.prod.yml    # Override para produção
└── .dockerignore              # Arquivos ignorados no build
```

## 🚀 Quick Start

### 1. Configurar variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```bash
# Copiar o exemplo
cp .env.example .env

# Editar com suas credenciais
nano .env
```

Variáveis obrigatórias:
```env
# CiaPrime API
CIAPRIME_TOKEN=seu_token_aqui

# MongoDB (opcional, usa defaults)
MONGO_ROOT_USER=admin
MONGO_ROOT_PASSWORD=cia2024secure

# n8n (opcional)
N8N_CHAT_URL=https://n8n.codrstudio.dev/webhook/ciacuidadores.com.br/v1/chat/completions
```

### 2. Executar em Desenvolvimento

```bash
# Subir todos os serviços
docker-compose up -d

# Ver logs
docker-compose logs -f dashboard

# Parar serviços
docker-compose down
```

Acessar:
- **Frontend**: http://localhost:5173
- **API**: http://localhost:5000
- **MongoDB**: mongodb://localhost:27017

### 3. Executar com Mongo Express (Interface Web)

```bash
# Subir com ferramentas de debug
docker-compose --profile tools up -d

# Acessar Mongo Express
open http://localhost:8081
# Usuário: admin
# Senha: admin
```

### 4. Executar em Produção

```bash
# Build e start com configurações de produção
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d --build

# Ver status
docker-compose ps

# Ver logs
docker-compose -f docker-compose.yml -f docker-compose.prod.yml logs -f
```

## 🔧 Comandos Úteis

### Desenvolvimento

```bash
# Rebuild após mudanças no Dockerfile
docker-compose up -d --build

# Restart apenas um serviço
docker-compose restart dashboard

# Ver logs de um serviço específico
docker-compose logs -f mongodb

# Entrar no container
docker-compose exec dashboard sh

# Limpar volumes (CUIDADO: apaga dados!)
docker-compose down -v
```

### Produção

```bash
# Pull das imagens mais recentes
docker-compose pull

# Restart graceful (zero downtime)
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d --force-recreate --no-deps dashboard

# Ver uso de recursos
docker stats

# Backup do MongoDB
docker-compose exec mongodb mongodump --out=/data/backup
```

## 📊 Serviços

### Dashboard (Frontend + API)

**Desenvolvimento:**
- Hot-reload habilitado
- Source code montado como volume
- Vite dev server na porta 5173
- API Express na porta 5000

**Produção:**
- Build otimizado do frontend
- Apenas API rodando (frontend servido como estático)
- Resource limits configurados

### MongoDB

- Versão: 7.0
- Porta: 27017
- Dados persistidos em volume Docker
- Health check configurado

### Mongo Express (Opcional)

- Interface web para MongoDB
- Porta: 8081
- Ativado apenas com `--profile tools`

## 🏗️ Multi-Stage Build

O Dockerfile usa 5 stages:

1. **base**: Imagem Node.js base com dependências do sistema
2. **dependencies**: Instalação das dependências npm
3. **builder**: Build do frontend (Vite)
4. **development**: Ambiente de desenvolvimento com hot-reload
5. **production**: Imagem otimizada para produção

## 🔒 Segurança

- Credenciais via variáveis de ambiente (`.env`)
- Arquivo `.env` no `.gitignore`
- `.dockerignore` otimizado (não inclui arquivos sensíveis)
- MongoDB com autenticação
- Network isolada entre serviços

## 🐛 Troubleshooting

### Container não inicia

```bash
# Ver logs detalhados
docker-compose logs dashboard

# Verificar health checks
docker-compose ps
```

### Erro de conexão com MongoDB

```bash
# Verificar se MongoDB está healthy
docker-compose ps mongodb

# Testar conexão manual
docker-compose exec mongodb mongosh -u admin -p cia2024secure
```

### Hot-reload não funciona

```bash
# Verificar se o volume está montado corretamente
docker-compose exec dashboard ls -la /app

# Restart do serviço
docker-compose restart dashboard
```

### Limpar tudo e recomeçar

```bash
# Para todos os containers, remove volumes e imagens
docker-compose down -v --rmi all

# Rebuild from scratch
docker-compose up -d --build
```

## 📝 Notas

- **Hot-reload**: Funciona apenas no modo desenvolvimento
- **Volumes**: Dados do MongoDB persistem em volumes Docker
- **Network**: Todos os serviços na mesma network `ciacuidadores-network`
- **Health Checks**: Dashboard e MongoDB têm health checks configurados
- **Resource Limits**: Apenas em produção (via docker-compose.prod.yml)

## 🔗 Links Úteis

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [MongoDB Docker Hub](https://hub.docker.com/_/mongo)
- [Node.js Docker Best Practices](https://github.com/nodejs/docker-node/blob/main/docs/BestPractices.md)

---

**Última atualização**: 2025-10-16
**Mantido por**: CODR Studio para Cia Cuidadores
