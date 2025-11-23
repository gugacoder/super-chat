# ==========================================
# Multi-stage Dockerfile para Dashboard Cia Cuidadores
# ==========================================

# ==========================================
# Stage 1: Base com dependências
# ==========================================
FROM node:20-alpine AS base

# Metadados
LABEL maintainer="CODR Studio"
LABEL project="cia.codr.studio"
LABEL description="Dashboard analítico para Cia Cuidadores"

# Instalar dependências do sistema
RUN apk add --no-cache \
    python3 \
    make \
    g++ \
    curl

# Definir diretório de trabalho
WORKDIR /app

# ==========================================
# Stage 2: Instalar dependências
# ==========================================
FROM base AS dependencies

# Copiar package files
COPY src/app/package*.json ./

# Instalar todas as dependências (dev + prod)
RUN npm ci

# ==========================================
# Stage 3: Build do frontend (produção)
# ==========================================
FROM dependencies AS builder

# Copiar código fonte
COPY src/app/ .

# Build do frontend
RUN npm run build

# ==========================================
# Stage 4: Desenvolvimento (hot-reload)
# ==========================================
FROM dependencies AS development

# Copiar código fonte
COPY src/app/ .

# Criar symlink /model -> /app/model para compatibilidade
RUN ln -s /app/model /model

# Expor portas (Vite dev server e API)
EXPOSE 5173 5005

# Variáveis de ambiente padrão
ENV NODE_ENV=development
# API_PORT vem do .env via docker-compose
ENV VITE_API_URL=http://localhost:5005

# Comando para desenvolvimento (hot-reload)
CMD ["sh", "-c", "npm run dev:api & npm run dev:vite -- --host 0.0.0.0"]

# ==========================================
# Stage 5: Produção (otimizado)
# ==========================================
FROM node:20-alpine AS production

WORKDIR /app

# Instalar wget para healthcheck
RUN apk add --no-cache wget

# Copiar apenas as dependências de produção
COPY src/app/package*.json ./
RUN npm ci --only=production && npm cache clean --force

# Copiar build do frontend do stage builder
COPY --from=builder /app/dist ./dist

# Copiar código do backend/API
COPY src/app/api ./api
COPY src/app/model ./model
COPY src/app/tsconfig.json ./tsconfig.json

# Criar symlink /model -> /app/model para compatibilidade
RUN ln -s /app/model /model

# Instalar tsx globalmente para executar TypeScript
RUN npm install -g tsx

# Criar usuário não-root
RUN addgroup --system --gid 1001 dashgroup && \
    adduser --system --uid 1001 --ingroup dashgroup dashuser

# Ajustar permissões
RUN chown -R dashuser:dashgroup /app

# Mudar para usuário não-root
USER dashuser

# Expor porta da API
EXPOSE 5005

# Variáveis de ambiente padrão
ENV NODE_ENV=production
# API_PORT vem do .env via docker-compose

# Health check (usar variável de ambiente para porta)
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:${API_PORT:-5005}/api/health || exit 1

# Comando para produção (apenas API, frontend já está em dist/)
CMD ["tsx", "api/server.ts"]
