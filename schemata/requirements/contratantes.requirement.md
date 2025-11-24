---
module: contratantes
type: requirements
category: cadastro
domain: comercial
tags:
  - contratantes
  - cadastro
  - clientes
  - responsaveis
created_at: 2025-10-24
modified_at: 2025-11-18
---

# Requisitos - Módulo Contratantes

## Cadastro de Contratantes

- RF119: Organizar em Abas: O sistema deve organizar o cadastro de contratante em 2 abas: DADOS PESSOAIS e ENDEREÇO.
- RF120: Validar Campos Obrigatórios: O sistema deve exigir preenchimento dos campos obrigatórios antes de salvar.
- RF121: Alternar entre CPF e CNPJ: O sistema deve permitir escolha entre CPF ou CNPJ através de radio buttons, alterando o campo dinamicamente.
- RF122: Registrar Dados Pessoais: O sistema deve permitir registro de Nome, E-mail, CPF/CNPJ, RG, Data de Nascimento, Sexo e Telefone.
- RF123: Calcular Idade Automaticamente: O sistema deve calcular automaticamente a idade do contratante com base na data de nascimento informada.
- RF124: Gerenciar Status do Contratante: O sistema deve permitir marcar contratante como Ativo ou Inativo através de um switch (padrão: Ativo).
- RF125: Selecionar Unidade: O sistema deve permitir associar o contratante a uma unidade (padrão: Unidade Matriz).
- RF126: Oferecer Seletor de Data: O sistema deve oferecer seletor de calendário para campo Data de Nascimento.
- RF127: Oferecer Opções de Sexo: O sistema deve oferecer 2 opções de sexo: Masculino e Feminino.
- RF128: Registrar Endereço Completo: O sistema deve permitir registro de CEP, Logradouro, Nº da Residência, Cidade, Bairro, Estado e Complemento.
- RF129: Buscar Endereço por CEP: O sistema deve buscar automaticamente o endereço completo ao informar o CEP.
- RF130: Oferecer Estados Brasileiros: O sistema deve oferecer os 27 estados brasileiros no combobox de Estado.
- RF131: Validar em Tempo Real: O sistema deve exibir mensagens de validação em tempo real quando campos obrigatórios não são preenchidos.
- RF132: Navegar Entre Abas: O sistema deve permitir navegação entre as 2 abas principais.
- RF133: Retornar à Listagem: O sistema deve permitir retornar à tela de listagem de contratantes através do botão LISTAR.
- RF134: Cancelar Cadastro: O sistema deve permitir cancelar o cadastro através do botão CANCELAR.
- RF135: Enviar Formulário: O sistema deve permitir salvar o contratante através do botão ENVIAR.

## Listagem e Gerenciamento

- RF136: Exibir Lista de Contratantes: O sistema deve exibir lista de todos os contratantes cadastrados com nome, status, CPF, localidade e data de criação.
- RF137: Pesquisar Contratantes: O sistema deve permitir pesquisa de contratantes por texto livre.
- RF138: Criar Novo Contratante via Listagem: O sistema deve permitir navegar para tela de criação de contratante através do botão NOVO CONTRATANTE.
- RF139: Ordenar Lista: O sistema deve permitir ordenar lista por colunas NOME, STATUS, CPF, LOCALIDADE ou CRIADO EM.
- RF140: Exibir Status Visual: O sistema deve exibir status do contratante de forma visual (Ativo/Inativo).
- RF141: Editar Contratante: O sistema deve permitir editar cadastro do contratante.
- RF142: Excluir Contratante: O sistema deve permitir excluir contratante do sistema.
- RF143: Controlar Paginação: O sistema deve permitir navegar entre páginas e controlar quantidade de itens por página (padrão: 30).
- RF144: Exibir Total de Registros: O sistema deve exibir total de registros e intervalo atual (ex: "1 - 10 de 10").

---

**Total**: 26 requisitos (RF119-RF144)
**Rotas documentadas**: /criar-contratante, /listar-contratantes
