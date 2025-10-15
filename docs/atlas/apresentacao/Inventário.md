# Inventário: Mapa de Recursos

## O que é

Mapa de todos os componentes a serem construídos: 6 processos, 3 assistentes, 6 agentes e 4 módulos de plataforma.

Implementamos IA em três níveis: **Processos** (workflows orquestrados), **Assistentes** (sistemas passivos que agem por prompt), **Agentes** (autônomos com raciocínio complexo).

---

## 🔄 Processos (6)

Workflows orquestrados (n8n) com regras fixas.

1. **Recrutamento Automatizado** - Usado em: Recrutamento Automatizado
2. **Captura e Processamento de Entrevistas** - Usado em: Memória de Entrevista
3. **Humanização e Envio de Relatórios** - Usado em: Humanização de Relatórios
4. **Assistente de Expectativas** - Usado em: Assistente de Expectativas Inteligente
5. **Sincronização PrimeCare** - Usado em: Dashboard Analítico, Chat Analítico
6. **Sistema de Notificações Multi-Canal** - Usado em: Plataforma de Gestão

---

## 💬 Assistentes (3)

Sistemas passivos que agem mediante instrução do usuário.

1. **Chat Analítico** - Interface conversacional que usa Agente Analista
2. **Assistente de Configuração de Expectativas** - Formulário para criar expectativas
3. **Interface de Solicitação de Match** - Formulário que usa Agente Matcher

---

## 🤖 Agentes (6)

Sistemas autônomos que rodam sozinhos.

1. **🧠 Estrategista** - Detecta anomalias e formula perguntas (roda às 8h diariamente)
2. **💬 Analista** - Responde perguntas com análise profunda (usa 6 ferramentas)
3. **🎯 Matcher** - Analisa 4.487 candidatos → Top 5 (2-5 min assíncrono)
4. **✍️ Reescritor** - Humaniza relatórios mecânicos → 2 formatos
5. **✅ Validador** - Garante qualidade (94% aprovação automática)
6. **🎙️ Analisador de Entrevistas** - Extrai 8 categorias de dados (15-30s)

---

## 🏗️ Plataforma (4 módulos)

Infraestrutura comum reutilizada por todas as soluções.

1. **📊 Dashboards** - Visualização de métricas em tempo real
2. **🔔 Notificações** - Alertas multi-canal (WhatsApp, Email, Push)
3. **💬 Insights + Chat** - Interface conversacional com IA
4. **✅ Fila de Aprovações** - Área operacional para validação humana
