---
module: candidatos
type: requirements
category: gestao
domain: candidatos
tags:
  - candidatos
  - assistidos
  - contratantes
  - cadastro
  - conversao
created_at: 2025-10-24
modified_at: 2025-11-18
---

# Requisitos - Módulo Candidatos

> **Documento de Engenharia Reversa - Padrão OSD (O Sistema Deve)**
> **Módulo**: Candidatos
> **Data**: 2025-10-24
> **Sistema**: PrimeCare - Cia Cuidadores

---

## Candidatos a Assistidos

### Cadastro de Candidato Assistido

- RF183: Validar Campos Obrigatórios do Candidato Assistido: O sistema deve exigir preenchimento dos campos: nome, sexo, data_nascimento, rg, estado_civil, cep, cidade, estado, bairro, logradouro, num_residencia, profissao, religiao, reside, origem_telefone, rotina, peso, altura, tipo_sanguineo, plano_saude, tem_alergia, usa_fralda, deambula, alimentacao, banho, candidato_contratante_id e tenant_id.

- RF184: Validar CPF Único: O sistema deve validar que o CPF do candidato assistido seja único no sistema.

- RF185: Associar ao Contratante: O sistema deve exigir associação do candidato assistido a um candidato contratante existente.

- RF186: Registrar Informações Médicas: O sistema deve permitir registro de informações médicas incluindo diagnóstico, alergias, tipo sanguíneo, peso e altura.

- RF187: Registrar Informações de Internação: O sistema deve permitir registro opcional de dados de internação (hospital, apartamento, motivo, procedimentos necessários).

- RF188: Registrar Necessidades de Cuidado: O sistema deve permitir registro de necessidades específicas como uso de fralda, capacidade de deambular, tipo de alimentação e autonomia para banho.

- RF189: Registrar Preferências Pessoais: O sistema deve permitir registro de preferências pessoais como atividades de lazer, habilidades, gostos (animais, plantas, música, leitura).

- RF190: Registrar Informações Comportamentais: O sistema deve permitir registro de informações sobre alterações de comportamento e como lidar com elas.

### Listagem de Candidatos Assistidos

- RF191: Listar Candidatos Assistidos: O sistema deve exibir lista de todos os candidatos a assistidos cadastrados com informações principais.

- RF192: Filtrar por Status: O sistema deve permitir filtrar candidatos por status (ativo/inativo).

- RF193: Pesquisar Candidatos: O sistema deve permitir pesquisa por nome, CPF ou outros campos relevantes.

- RF194: Visualizar Detalhes do Candidato: O sistema deve permitir visualizar todos os detalhes do candidato em tela específica.

## Candidatos a Contratantes

### Cadastro de Candidato Contratante

- RF195: Validar Campos Obrigatórios do Contratante: O sistema deve exigir preenchimento dos campos: nome, sexo, data_nascimento, email, cep, cidade, estado, bairro, logradouro, num_residencia e tenant_id.

- RF196: Registrar Documentação: O sistema deve permitir registro de RG e CPF ou CNPJ do contratante.

- RF197: Validar Email: O sistema deve validar formato de email e limitar a 255 caracteres.

- RF198: Registrar Contato: O sistema deve permitir registro de número de celular para contato.

- RF199: Registrar Endereço Completo: O sistema deve permitir registro completo do endereço incluindo complemento opcional.

### Listagem de Candidatos Contratantes

- RF200: Listar Candidatos Contratantes: O sistema deve exibir lista de todos os candidatos a contratantes cadastrados.

- RF201: Pesquisar Contratantes: O sistema deve permitir pesquisa por nome, email, CPF/CNPJ.

- RF202: Visualizar Candidatos Associados: O sistema deve permitir visualizar candidatos assistidos associados ao contratante.

- RF203: Editar Candidato Contratante: O sistema deve permitir edição dos dados do candidato contratante.

## Validações e Regras de Negócio

- RF204: Calcular Idade Automaticamente: O sistema deve calcular idade automaticamente baseado na data de nascimento.

- RF205: Validar Formato de Telefone: O sistema deve validar formato de telefone conforme origem selecionada (Brasil/EUA).

- RF206: Aplicar Multi-tenancy: O sistema deve filtrar candidatos automaticamente pelo tenant_id do usuário logado.

- RF207: Registrar Tipo de Formulário: O sistema deve permitir identificar o tipo de formulário utilizado no cadastro.

## Conversão de Candidatos

- RF208: Converter Candidato em Assistido: O sistema deve permitir converter candidato assistido aprovado em assistido oficial.

- RF209: Converter Candidato em Contratante: O sistema deve permitir converter candidato contratante aprovado em contratante oficial.

- RF210: Manter Histórico de Candidatura: O sistema deve manter histórico da candidatura mesmo após conversão.

---

**Total**: 28 requisitos (RF183-RF210)
**Rotas documentadas**: /listar-candidatos-contratante, /listar-candidatos-assistido
**Última atualização**: 2025-10-24