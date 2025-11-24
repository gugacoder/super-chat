---
module: funcionarios
type: requirements
category: cadastro
domain: recursos-humanos
tags:
  - funcionarios
  - cadastro
  - rh
  - documentos
  - admissao
created_at: 2025-10-24
modified_at: 2025-11-18
---

# Requisitos - Módulo Funcionários

> **Documento de Engenharia Reversa - Padrão OSD (O Sistema Deve)**
> **Módulo**: Funcionários
> **Data**: 2025-10-24
> **Sistema**: PrimeCare - Cia Cuidadores

---

## Cadastro de Funcionários

### Dados Pessoais e Identificação

- RF211: Validar Campos Obrigatórios do Funcionário: O sistema deve exigir preenchimento dos campos: nome, email, CPF, RG, data_nascimento, funcao_id, sexo, estado_civil, CEP, logradouro, cidade, estado, bairro, formacao, salario, data_admissao, escala e tenant_id.

- RF212: Validar CPF com Formato Específico: O sistema deve validar que o CPF contenha exatamente 14 caracteres (incluindo formatação).

- RF213: Validar Telefone Celular: O sistema deve validar que o número de celular contenha no máximo 15 caracteres.

- RF214: Upload de Foto do Funcionário: O sistema deve permitir upload e atualização da foto do funcionário.

- RF215: Calcular Idade Automaticamente: O sistema deve calcular automaticamente a idade do funcionário baseado na data de nascimento.

- RF216: Registrar Dados Pessoais Completos: O sistema deve permitir registro de nome, email, CPF, RG, data de nascimento, sexo, estado civil e foto.

### Endereço

- RF217: Registrar Endereço Completo: O sistema deve permitir registro de CEP, logradouro, número de residência, cidade, bairro, estado e complemento.

- RF218: Validar Campos de Endereço: O sistema deve validar limites de caracteres: logradouro (100), cidade (35), estado (2), bairro (30), complemento (45).

### Formação e Competências

- RF219: Registrar Formação Acadêmica: O sistema deve exigir registro do nível de formação do funcionário.

- RF220: Registrar Outros Cursos: O sistema deve permitir registro de outros cursos realizados (máximo 60 caracteres).

- RF221: Registrar Competências Técnicas: O sistema deve permitir registro de competências técnicas (máximo 60 caracteres).

- RF222: Registrar Curso Cia: O sistema deve permitir indicar se o funcionário tem curso da Cia Cuidadores.

### Dados Financeiros

- RF223: Registrar Salário: O sistema deve exigir registro do valor do salário do funcionário.

- RF224: Registrar Forma de Pagamento: O sistema deve permitir registro da forma de pagamento preferida.

- RF225: Registrar Dados Bancários: O sistema deve permitir registro de número da conta e agência bancária.

- RF226: Registrar Dia de Pagamento: O sistema deve permitir registro do dia preferencial de pagamento.

- RF227: Registrar Chave PIX: O sistema deve permitir registro do tipo de chave PIX e a chave propriamente dita.

- RF228: Registrar Prêmio: O sistema deve permitir registro de valor de prêmio/bonificação.

### Dados Administrativos

- RF229: Registrar Data de Admissão: O sistema deve exigir registro da data de admissão do funcionário.

- RF230: Registrar Indicação: O sistema deve permitir registro de quem indicou o funcionário (máximo 50 caracteres).

- RF231: Registrar Matrícula: O sistema deve permitir registro do número de matrícula do funcionário.

- RF232: Associar Função: O sistema deve exigir associação do funcionário a uma função cadastrada.

- RF233: Registrar Escala de Trabalho: O sistema deve exigir registro da escala de trabalho (máximo 60 caracteres).

- RF234: Controlar Status Ativo/Inativo: O sistema deve permitir marcar funcionário como ativo ou inativo.

- RF235: Registrar Contrato: O sistema deve permitir registro de informações do contrato de trabalho.

- RF236: Marcar Contrato Assinado: O sistema deve permitir indicar se o contrato foi assinado.

- RF237: Configurar Checagem de Localização: O sistema deve permitir configurar se deve checar localização do funcionário.

## Dependentes

- RF238: Cadastrar Dependentes: O sistema deve permitir cadastrar múltiplos dependentes para o funcionário.

- RF239: Registrar Dados do Dependente: O sistema deve permitir registro de nome, número de celular e grau de parentesco do dependente.

- RF240: Validar Campos Obrigatórios do Dependente: O sistema deve exigir nome, celular e grau de parentesco para cada dependente.

- RF241: Associar Dependente ao Funcionário: O sistema deve associar automaticamente o dependente ao funcionário e tenant_id.

## Documentos

- RF242: Anexar Documentos do Funcionário: O sistema deve permitir anexar múltiplos documentos ao cadastro do funcionário.

- RF243: Categorizar Documentos: O sistema deve permitir categorizar documentos por tipo.

- RF244: Armazenar Caminho do Documento: O sistema deve armazenar o caminho e nome do arquivo de cada documento.

## Ocorrências

- RF245: Registrar Ocorrências: O sistema deve permitir registrar ocorrências relacionadas ao funcionário.

- RF246: Histórico de Ocorrências: O sistema deve manter histórico completo de todas as ocorrências do funcionário.

- RF247: Categorizar Ocorrências: O sistema deve permitir categorizar diferentes tipos de ocorrências.

## Férias

- RF248: Registrar Períodos de Férias: O sistema deve permitir registrar períodos de férias do funcionário.

- RF249: Histórico de Férias: O sistema deve manter histórico de todos os períodos de férias.

## Folha de Ponto

- RF250: Gerar Folha de Ponto: O sistema deve permitir gerar folha de ponto mensal do funcionário.

- RF251: Assinar Folha de Ponto: O sistema deve permitir indicar se a folha de ponto foi assinada.

- RF252: Armazenar Documento da Folha: O sistema deve armazenar o arquivo da folha de ponto com nome, caminho e token.

## Feedbacks

- RF253: Registrar Feedbacks: O sistema deve permitir registrar feedbacks sobre o desempenho do funcionário.

- RF254: Histórico de Feedbacks: O sistema deve manter histórico completo de todos os feedbacks.

## Informações Admissionais

- RF255: Registrar Informações Admissionais: O sistema deve permitir registrar informações do processo admissional.

- RF256: Vincular ao Currículo: O sistema deve permitir vincular o funcionário ao currículo original através do curriculo_id.

## Demissão

- RF257: Registrar Demissão: O sistema deve permitir registrar informações de demissão do funcionário.

- RF258: Histórico de Demissões: O sistema deve manter histórico de demissões para casos de recontratação.

## Reclamações

- RF259: Registrar Reclamações de Assistidos: O sistema deve permitir registrar reclamações feitas por assistidos sobre o funcionário.

- RF260: Registrar Reclamações de Colegas: O sistema deve permitir registrar reclamações feitas por colegas sobre o funcionário.

## Avaliações

- RF261: Registrar Avaliações de Supervisão: O sistema deve permitir registrar avaliações realizadas pela supervisão.

- RF262: Histórico de Avaliações: O sistema deve manter histórico completo de todas as avaliações.

## Listagem e Pesquisa

- RF263: Listar Funcionários: O sistema deve exibir lista de todos os funcionários cadastrados com informações principais.

- RF264: Filtrar por Status: O sistema deve permitir filtrar funcionários por status (ativo/inativo).

- RF265: Pesquisar Funcionários: O sistema deve permitir pesquisa por nome, CPF, email ou função.

- RF266: Ordenar Lista: O sistema deve permitir ordenação por diferentes campos (nome, função, admissão, etc).

## Segurança e Multi-tenancy

- RF267: Aplicar Multi-tenancy: O sistema deve filtrar automaticamente funcionários pelo tenant_id do usuário logado.

- RF268: Validar Permissões: O sistema deve validar permissões do usuário para criar, editar ou excluir funcionários.

- RF269: Auditoria de Alterações: O sistema deve registrar data de criação e última atualização de cada registro.

---

**Total**: 59 requisitos (RF211-RF269)
**Rotas documentadas**: /criar-funcionario, /listar-funcionarios
**Última atualização**: 2025-10-24