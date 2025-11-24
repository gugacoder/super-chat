---
module: comercial
type: user_stories
domain: vendas
tags:
  - propostas
  - whatsapp
  - vendas
  - crm
  - pipeline
created_at: 2025-10-24
modified_at: 2025-11-18
---

# User Stories - Módulo Comercial

## US055: Criar e Enviar Proposta Comercial

**Como** vendedor ou coordenador comercial
**Quero** criar propostas personalizadas de serviços
**Para** apresentar soluções aos clientes potenciais de forma profissional

### Critérios de Sucesso

- Formulário completo com dados do cliente
- Seleção de múltiplos serviços cadastrados
- Possibilidade de adicionar serviços personalizados
- Cálculo automático do valor total
- Definição de validade da proposta
- Anexo de documentos (fotos, laudos)
- Geração automática de PDF formatado
- Envio direto por WhatsApp ou Email
- Rastreamento de status da proposta

### Fluxo de Criação

1. Selecionar unidade responsável
2. Informar dados do cliente (nome, telefone, email, endereço)
3. Adicionar serviços da lista ou criar personalizados
4. Sistema calcula total automaticamente
5. Definir data de validade
6. Adicionar observações relevantes
7. Anexar documentos se necessário
8. Gerar PDF da proposta
9. Enviar por WhatsApp ou Email
10. Proposta fica com status "Enviada"

### Status Possíveis

- **Rascunho**: Em elaboração
- **Enviada**: Aguardando resposta do cliente
- **Aprovada**: Cliente aceitou
- **Recusada**: Cliente declinou
- **Expirada**: Passou da validade

---

## US056: Acompanhar Propostas no Pipeline

**Como** gestor comercial
**Quero** visualizar e gerenciar todas as propostas em andamento
**Para** acompanhar o funil de vendas e taxa de conversão

### Critérios de Sucesso

- Lista completa de propostas com paginação
- Filtros por status, período, cliente
- Pesquisa por nome ou telefone
- Visualização detalhada de cada proposta
- Edição de propostas não aprovadas
- Ações rápidas: aprovar, recusar, reenviar
- Conversão para contrato facilitada
- Clonagem de propostas
- Histórico completo de alterações

### Ações Disponíveis

- **Visualizar**: Ver proposta completa
- **Editar**: Alterar dados (somente se não aprovada)
- **Aprovar**: Marcar como aprovada
- **Recusar**: Registrar motivo da recusa
- **Reenviar**: Enviar novamente por WhatsApp/Email
- **Converter**: Criar contrato a partir da proposta
- **Clonar**: Duplicar para novo cliente

---

## US057: Registrar Ações de Acompanhamento

**Como** vendedor
**Quero** registrar todas as interações com o cliente
**Para** manter histórico e garantir follow-up adequado

### Critérios de Sucesso

- Registro de múltiplos tipos de ação
- Agendamento de ações futuras
- Vinculação a usuário responsável
- Notificações de ações agendadas
- Registro de resultado da ação
- Timeline visual das interações
- Filtros por tipo e data

### Tipos de Ação

- **Contato**: Ligação telefônica, WhatsApp
- **Visita**: Visita presencial ao cliente
- **Negociação**: Discussão de valores e condições
- **Follow-up**: Acompanhamento pós-envio
- **Reunião**: Encontro agendado
- **Apresentação**: Demonstração de serviços

---

## US058: Integrar com WhatsApp Business

**Como** equipe comercial
**Quero** gerenciar conversas do WhatsApp dentro do sistema
**Para** centralizar comunicação e facilitar acompanhamento

### Critérios de Sucesso

- Conexão com Meta WhatsApp Business API
- Múltiplas instâncias por unidade
- Lista de conversas ativas
- Histórico completo de mensagens
- Envio de texto, áudio, imagem, documento
- Templates aprovados do WhatsApp
- Mensagens em massa
- Agendamento de envios
- Marcação de lidas/não lidas
- Atribuição de conversas a usuários

### Recursos do Chat

- Interface similar ao WhatsApp
- Indicador de digitação
- Status de entrega e leitura
- Busca em mensagens
- Filtros por período e status
- Anotações internas
- Transferência de conversas
- Respostas rápidas

---

## US059: Gerenciar Templates de Mensagens

**Como** coordenador comercial
**Quero** criar modelos de mensagem reutilizáveis
**Para** padronizar comunicação e ganhar agilidade

### Critérios de Sucesso

- Criação de templates personalizados
- Uso de variáveis dinâmicas
- Categorização por tipo
- Lista de todos os templates
- Ativação/desativação
- Preenchimento automático ao enviar
- Estatísticas de uso
- Aprovação Meta para templates oficiais

### Variáveis Disponíveis

- `{nome}`: Nome do cliente
- `{data}`: Data atual
- `{valor}`: Valor da proposta
- `{validade}`: Data de validade
- `{unidade}`: Nome da unidade
- `{vendedor}`: Nome do vendedor
- `{servicos}`: Lista de serviços

### Exemplos de Templates

**Boas-Vindas:**
```
Olá {nome}! 👋
Obrigado pelo interesse em nossos serviços.
Sou {vendedor} da {unidade} e estou aqui para ajudar!
```

**Envio de Proposta:**
```
{nome}, preparei uma proposta personalizada para você!
📋 Valor: R$ {valor}
📅 Válida até: {validade}
Dúvidas? Estou à disposição!
```

---

## US060: Configurar Automações de Mensagens

**Como** administrador comercial
**Quero** configurar envios automáticos de mensagens
**Para** garantir comunicação consistente sem esforço manual

### Critérios de Sucesso

- Boas-vindas automáticas a novos clientes
- Confirmação automática ao enviar proposta
- Lembretes de propostas pendentes
- Alertas de vencimento próximo
- Follow-up programado (ex: 3 dias após envio)
- Agradecimento após aprovação
- Configuração por unidade
- Ativação/desativação individual

### Triggers Automáticos

1. **Cliente Novo**: Envia boas-vindas
2. **Proposta Enviada**: Confirma recebimento
3. **Sem Resposta 3 Dias**: Envia follow-up
4. **Proposta 2 Dias da Validade**: Alerta de vencimento
5. **Proposta Aprovada**: Envia agradecimento

---

## US061: Analisar Performance Comercial

**Como** gestor ou diretor
**Quero** visualizar métricas e relatórios do comercial
**Para** tomar decisões baseadas em dados

### Critérios de Sucesso

- Dashboard com indicadores principais
- Taxa de conversão de propostas
- Tempo médio de resposta
- Ranking de serviços mais vendidos
- Desempenho por vendedor
- Análise de motivos de recusa
- Funil de vendas visual
- Comparativo entre períodos
- Exportação em PDF/Excel

### Indicadores Principais

- **Taxa de Conversão**: % propostas aprovadas
- **Ticket Médio**: Valor médio das propostas
- **Tempo de Resposta**: Tempo até aprovação/recusa
- **Propostas por Mês**: Volume ao longo do tempo
- **Serviços Mais Vendidos**: Top 10
- **Motivos de Recusa**: Principais razões
- **Desempenho por Vendedor**: Comparativo individual

---

## US062: Gerenciar Contatos do WhatsApp

**Como** analista comercial
**Quero** organizar e categorizar contatos do WhatsApp
**Para** segmentar comunicação e facilitar buscas

### Critérios de Sucesso

- Lista completa de contatos
- Importação da lista do WhatsApp Business
- Adição manual de contatos
- Sistema de tags e categorias
- Pesquisa avançada
- Histórico de interações
- Exportação para CSV
- Gestão de bloqueios

### Categorias Sugeridas

- Cliente Ativo
- Ex-Cliente
- Lead Qualificado
- Lead Frio
- Parceiro
- Fornecedor
- VIP
- Bloqueado

---

## US063: Configurar Números Remetentes

**Como** administrador técnico
**Quero** gerenciar números WhatsApp Business
**Para** controlar canais de comunicação por unidade

### Critérios de Sucesso

- Cadastro de múltiplos números
- Validação com Meta API
- Vinculação a unidades
- Nome de display configurável
- Monitoramento de quota
- Controle de ativação
- Renovação de tokens
- Logs de uso

### Configurações por Número

- Número do WhatsApp
- Nome de exibição
- Token de acesso Meta API
- Unidade vinculada
- Status (ativo/inativo)
- Limite de mensagens/mês
- Última sincronização