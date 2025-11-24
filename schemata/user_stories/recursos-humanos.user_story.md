---
module: recursos-humanos
type: user_stories
domain: gestao_pessoas
tags:
  - recrutamento
  - selecao
  - curriculos
  - testes_praticos
  - entrevistas
  - admissao
  - ponto_digital
  - performance
created_at: 2025-10-24
modified_at: 2025-11-18
---

# User Stories - Módulo Recursos Humanos

> **Documento de Engenharia Reversa**
> **Módulo**: Recursos Humanos
> **Data**: 2025-10-24
> **Sistema**: PrimeCare - Cia Cuidadores

---

## US033: Cadastrar Currículo de Candidato

**Como** recrutador ou profissional de RH
**Quero** cadastrar currículos de candidatos interessados
**Para** formar banco de talentos para futuras contratações

### Critérios de Sucesso
- Sistema valida CPF e RG únicos
- Permite upload de foto do candidato (até 5MB)
- Registra dados pessoais e familiares completos
- Captura situação atual de trabalho
- Documenta habilidades técnicas em saúde
- Registra formação e cursos na área
- Avalia capacidade de leitura/escrita
- Verifica aptidão para prontuários
- Aplica multi-tenancy automático

### Campos Identificados

**Dados Pessoais (*obrigatórios)**:
- Nome* (máx 60 caracteres)
- CPF* (único)
- RG (único, máx 20 caracteres)
- Data de Nascimento*
- Estado Civil*
- Telefone* (máx 20 caracteres)
- Foto (upload opcional)

**Dados Familiares**:
- Nome da Mãe (máx 60 caracteres)
- Nome do Pai (máx 60 caracteres)
- Tem Filhos* (sim/não)
- Quantos Filhos
- Idade dos Filhos (máx 60 caracteres)

**Endereço**:
- CEP* (máx 10 caracteres)
- Endereço* (máx 100 caracteres)
- Número
- Bairro* (máx 80 caracteres)
- Cidade* (máx 35 caracteres)
- Estado* (2 caracteres)
- Complemento (máx 120 caracteres)

**Situação de Trabalho**:
- Está Trabalhando* (sim/não)
- Onde Trabalha (máx 100 caracteres)
- Horário de Trabalho (máx 60 caracteres)
- Disponibilidade de Horário*
- Disponibilidade para Início Imediato* (Sim/Não)

**Competências Técnicas**:
- Sonda de Alimentação
- Traqueostomia
- Cuidados com Acamado
- Banho no Leito
- Aferição de Pressão
- Aplicação de Insulina
- Glicemia Capilar
- Cuidados com Alzheimer

**Formação e Experiência**:
- Formação Acadêmica
- Tem Curso* (sim/não)
- Tem Curso Cia* (sim/não)
- Curso de Enfermagem (sim/não/estudando)
- Outros Cursos em Saúde (sim/não/estudando)
- Sabe Ler e Escrever* (Sim/Não)
- Aptidão para Prontuário* (Sim/Não)
- Tem Experiência Cuidando* (Sim/Não)
- Aceita Vínculo CLT* (Sim/Não)

### Rota
`/listar-curriculos`

---

## US034: Aplicar Teste Prático

**Como** avaliador técnico
**Quero** aplicar e registrar resultado de teste prático
**Para** avaliar competências técnicas dos candidatos

### Critérios de Sucesso
- Apenas perfis autorizados podem aplicar teste
- Vincula teste ao currículo do candidato
- Avalia 3 competências principais
- Usa escala de 0 a 5 para cada questão
- Registra 6 questões por competência
- Permite observações detalhadas
- Suporta múltiplas versões de teste
- Calcula pontuação total automaticamente

### Competências Avaliadas

**1. Posicionamento de Paciente**:
- Q1: Conhecimento teórico
- Q2: Técnica de movimentação
- Q3: Uso de equipamentos
- Q4: Segurança do paciente
- Q5: Ergonomia
- Q6: Comunicação com paciente

**2. Troca de Fralda**:
- Q1: Higienização das mãos
- Q2: Preparação do material
- Q3: Técnica de remoção
- Q4: Limpeza e higiene
- Q5: Colocação correta
- Q6: Descarte adequado

**3. Aferição de Pressão Arterial**:
- Q1: Preparação do equipamento
- Q2: Posicionamento do paciente
- Q3: Localização do pulso
- Q4: Técnica de aferição
- Q5: Leitura correta
- Q6: Registro adequado

### Campos do Teste
- Currículo Candidato ID*
- Versão do Teste
- Respostas (array com pontuações)*
- Observações (máx 5000 caracteres)
- Data/Hora da Aplicação
- Avaliador Responsável

### Rotas
- `/criar-teste-pratico`
- `/listar-testes-praticos`

---

## US035: Conduzir Entrevista

**Como** profissional de RH ou gestor
**Quero** conduzir e registrar entrevistas com candidatos
**Para** avaliar aspectos comportamentais e alinhamento cultural

### Critérios de Sucesso
- Agenda entrevista com candidatos aprovados no teste
- Registra participantes da entrevista
- Documenta perguntas e respostas
- Avalia competências comportamentais
- Registra resultado (aprovado/reprovado)
- Permite feedback detalhado
- Mantém histórico de entrevistas
- Notifica candidato do resultado

### Informações da Entrevista
- Data e Hora
- Entrevistadores
- Formato (presencial/online)
- Competências Avaliadas
- Pontos Fortes
- Pontos de Melhoria
- Resultado Final
- Próximos Passos
- Observações

### Rota
`/listar-candidatos` (para entrevista)

---

## US036: Gerenciar Processo Admissional

**Como** profissional de RH
**Quero** gerenciar todo o processo de admissão
**Para** garantir conformidade e completude da contratação

### Critérios de Sucesso
- Inicia processo para candidatos aprovados
- Define checklist de documentos necessários
- Rastreia status de cada etapa
- Valida documentação completa
- Agenda exames admissionais
- Programa treinamentos obrigatórios
- Converte candidato em funcionário
- Gera contrato de trabalho

### Etapas do Processo
1. Aprovação final
2. Solicitação de documentos
3. Recebimento e validação
4. Agendamento de exames
5. Resultado dos exames
6. Assinatura de contrato
7. Programação de treinamento
8. Ativação como funcionário

### Documentos Típicos
- RG e CPF
- Comprovante de Residência
- Carteira de Trabalho
- Título de Eleitor
- Certificado Militar
- Certidão de Casamento
- Certidão de Nascimento (filhos)
- Diplomas e Certificados
- Exame Admissional
- Conta Bancária

### Rota
`/listar-admitidos`

---

## US037: Configurar Documentação Admissional

**Como** administrador de RH
**Quero** configurar tipos e grupos de documentos
**Para** padronizar processo admissional por função

### Critérios de Sucesso
- Cria tipos de documentos customizados
- Define documentos obrigatórios por função
- Agrupa documentos por categoria
- Configura templates de documentos
- Define prazos para apresentação
- Configura lembretes automáticos
- Permite versionamento de templates

### Configurações
- Tipos de Documento
- Grupos por Função
- Templates Padrão
- Prazos e Alertas
- Validações Específicas
- Documentos Condicionais

### Rotas
- `/criar-documento-admissao`
- `/criar-grupo-documentos`

---

## US038: Gerenciar Ponto Digital

**Como** gestor de RH ou supervisor
**Quero** gerenciar e validar registros de ponto digital
**Para** controlar jornada de trabalho e calcular pagamentos

### Critérios de Sucesso
- Visualiza marcações de ponto em tempo real
- Valida marcações conforme regras
- Identifica inconsistências automaticamente
- Gerencia intervalos e exceções
- Calcula horas trabalhadas
- Gera relatórios para folha de pagamento
- Exporta dados em múltiplos formatos
- Permite ajustes autorizados

### Funcionalidades
- Relatório de marcações
- Validação automática
- Gestão de intervalos
- Cálculo de horas extras
- Banco de horas
- Abonos e justificativas
- Exportação de dados
- Auditoria de alterações

### Rotas
- `/relatorio-ponto`
- `/gerenciar-ponto`

---

## US039: Visualizar Dashboard de Performance

**Como** gestor de RH ou coordenador
**Quero** visualizar indicadores de performance e conduta
**Para** tomar decisões baseadas em dados sobre a equipe

### Critérios de Sucesso
- Exibe métricas individuais e coletivas
- Mostra evolução temporal
- Compara períodos
- Identifica top performers
- Sinaliza problemas de conduta
- Gera rankings por critério
- Permite drill-down nos dados
- Exporta relatórios visuais

### Indicadores Principais
- Taxa de presença
- Pontualidade
- Avaliações recebidas
- Ocorrências registradas
- Metas alcançadas
- Feedbacks positivos
- Reclamações
- Evolução de performance

### Rota
`/dashboard-performance-conduta`

---

## US040: Analisar Funil de Recrutamento

**Como** gestor de RH
**Quero** analisar métricas do processo de recrutamento
**Para** otimizar seleção e reduzir tempo de contratação

### Critérios de Sucesso
- Visualiza funil completo de recrutamento
- Calcula taxas de conversão por etapa
- Identifica gargalos no processo
- Mede tempo médio por fase
- Analisa retenção pós-contratação
- Compara períodos e metas
- Segmenta por função/unidade
- Gera insights automáticos

### Métricas do Funil
- Total de candidatos
- Taxa de aprovação em teste
- Taxa de aprovação em entrevista
- Tempo médio de contratação
- Custo por contratação
- Taxa de desistência
- Taxa de retenção (30/60/90 dias)
- Turnover por período

### Rota
`/dashboard-recrutamento-selecao-retencao`

---

**Total**: 8 user stories (US033-US040)
**Rotas documentadas**: 17 rotas do módulo RH
**Última atualização**: 2025-10-24