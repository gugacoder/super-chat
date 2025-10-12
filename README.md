# Cia Cuidadores

> Transformando o cuidado domiciliar através de tecnologia e humanização

## Sobre o Projeto

Este repositório documenta o projeto de transformação digital da **Cia Cuidadores**, empresa especializada em cuidados domiciliares em Juiz de Fora/MG. O objetivo é implementar soluções de inteligência artificial e automação para otimizar processos operacionais, melhorar a qualidade do atendimento e escalar as operações da empresa.

## Sobre a Cia Cuidadores

A Cia Cuidadores é uma empresa com 13 anos de atuação no mercado de cuidados domiciliares, reconhecida por seu diferencial competitivo de contratar todos os cuidadores sob regime CLT, garantindo profissionalismo e compromisso no atendimento.

### Dados Corporativos

- **Razão Social**: Cia Cuidadores Ltda
- **CNPJ**: 14.983.244/0001-46
- **Fundação**: 2012
- **Capital Social**: R$ 100.000,00
- **Administradora**: Rachel Christine Menezes Pereira (Enfermeira Gerontóloga)
- **Endereço**: Rua Dr. Constantino Paleta, 229 – Centro, Juiz de Fora/MG
- **Estrutura**: 150 funcionários ativos
- **Base de Clientes**: Mais de 500 famílias atendidas

### Serviços Oferecidos

- **Cuidados Domiciliares Especializados**: Atendimento focado em idosos com equipe qualificada
- **Atendimento Pós-Cirúrgico**: Suporte profissional durante recuperação
- **Guardião do Lar**: Acompanhamento e suporte nas atividades diárias
- **Prontuário Digital 24/7**: Acesso em tempo real às informações dos pacientes
- **Supervisão Profissional**: Equipe de enfermagem qualificada acompanhando todos os casos

## Desafios Identificados

### 1. Recrutamento e Seleção (Crítico)
- Processo 100% manual gerenciando 35 candidatos/dia
- Alta taxa de ausência em entrevistas por falta de interação
- Necessidade de ter cuidadores operando em até 48h
- Reentrevistas frequentes de candidatos não acionados

### 2. Gestão de Relatórios e Comunicação
- Relatórios diários repetitivos com erros de português
- Frequência de 2x ao dia, impactando a qualidade percebida pelas famílias

### 3. Controle de Ponto e Produtividade
- Gestão manual do ponto digital
- Baixa adesão ao preenchimento impactando distribuição de prêmios

### 4. Análise de Dados e Insights
- Base de dados robusta no PrimeCare sem exploração analítica
- Falta de estatísticas sobre processo seletivo e operações

## Soluções Propostas

### Fase 1: Quick Wins (Meses 1-2)

#### Automação WhatsApp para Recrutamento
- Chatbot inteligente para triagem inicial de candidatos
- Redução da taxa de ausência em entrevistas
- **Stack**: n8n + OpenAI API + WhatsApp Business API

#### Humanização de Relatórios
- IA para reescrita automática de relatórios diários
- Melhoria na comunicação com famílias
- **Stack**: GPT-4 + templates personalizados

#### Sistema de Lembretes Inteligentes
- Automação para controle de ponto com mensagens motivacionais
- Aumento na adesão ao preenchimento
- **Stack**: n8n + WhatsApp + banco de dados

**Investimento**: R$ 1.900-2.900 (setup) + R$ 450-750/mês
**Impacto Esperado**: 40-60% de redução no tempo de gestão manual

### Fase 2: Otimização (Meses 3-6)

#### Dashboard Analítico do PrimeCare
- Interface de BI com insights automatizados
- Visibilidade completa do processo seletivo e operacional
- **Stack**: Python + Streamlit + análise de dados

#### Sistema de Matching Inteligente
- IA para combinar perfil de cuidador com necessidades do cliente
- Redução do tempo de acionamento para menos de 24h
- **Stack**: Machine Learning + RAG sobre base PrimeCare

**Investimento Adicional**: R$ 5.000-8.000 (setup) + R$ 700-1.100/mês
**Impacto Esperado**: Transformação completa do processo seletivo

### Fase 3: Expansão (Meses 7-12)

- Automação de captação via redes sociais
- Plataforma integrada completa
- Treinamento da equipe em IA

## Stack Técnico

- **Automação de Workflows**: n8n
- **Inteligência Artificial**: Python, OpenAI API, Claude API
- **Análise de Dados**: Python, Streamlit
- **Comunicação**: WhatsApp Business API
- **Hospedagem**: Hostinger
- **Sistema Existente**: PrimeCare (gestão de cuidados)

## Conformidade e Segurança

- **LGPD**: Políticas de privacidade e consentimento explícito
- **Segurança**: Auditoria de sistemas e backups redundantes
- **Integração**: Manutenção de compatibilidade com PrimeCare

## Como Usar Este Repositório

Este repositório está organizado para facilitar a navegação e o desenvolvimento do projeto:

- **`+/`** - Ideias e notas recentes que ainda precisam ser organizadas
- **`atlas/`** - Base de conhecimento do projeto (consulte `atlas/maps/About.md` para entender a estrutura completa)
- **`calendar/`** - Histórico datado de ações e decisões
- **`effort/`** - Trabalhos em andamento organizados por status
- **`src/`** - Códigos-fonte dos sistemas desenvolvidos
- **`x/`** - Anexos, imagens e documentos extras

Para entender melhor a metodologia de organização utilizada neste projeto, consulte [`atlas/maps/About.md`](atlas/maps/About.md).

## ROI Esperado

| Fase | Investimento | ROI Estimado |
|------|--------------|--------------|
| Fase 1 - Quick Wins | R$ 1.900-2.900 + R$ 450-750/mês | 3-6 meses |
| Fase 2 - Otimização | R$ 5.000-8.000 + R$ 700-1.100/mês | 8-15 meses |
| Fase 3 - Expansão | A definir | 12-18 meses |

## Contato

**Cia Cuidadores Ltda**
Rua Dr. Constantino Paleta, 229 – Centro
Juiz de Fora/MG
CNPJ: 14.983.244/0001-46

---

*Este projeto está em desenvolvimento ativo. Última atualização: Outubro 2025*
