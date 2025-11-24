---
module: insumos
type: requirements
category: cadastro
domain: cuidados
tags:
  - insumos
  - materiais
  - higiene
  - estoque
created_at: 2025-10-24
modified_at: 2025-11-18
---

# Requisitos - Módulo Insumos

## Cadastro de Insumos

- RF102: Validar Campos Obrigatórios: O sistema deve exigir preenchimento dos campos obrigatórios antes de salvar: Nome e Categoria.
- RF103: Registrar Informações Básicas do Insumo: O sistema deve permitir registro de Nome e Categoria do insumo.
- RF104: Adicionar Descrição Complementar: O sistema deve permitir registro de descrição adicional sobre o insumo.
- RF105: Oferecer Categorias Padronizadas: O sistema deve oferecer 5 categorias padronizadas: Medicamentos, Materiais de Uso, Material de Higiene, Fralda e Luva Descartável.
- RF106: Validar em Tempo Real: O sistema deve exibir mensagens de validação em tempo real quando campos obrigatórios não são preenchidos.
- RF107: Retornar à Listagem: O sistema deve permitir retornar à tela de listagem de insumos através do botão LISTAR.
- RF108: Cancelar Cadastro: O sistema deve permitir cancelar o cadastro através do botão CANCELAR.
- RF109: Enviar Formulário: O sistema deve permitir salvar o insumo através do botão ENVIAR.

## Listagem e Gerenciamento

- RF110: Exibir Lista de Insumos: O sistema deve exibir lista de todos os insumos cadastrados com nome e categoria.
- RF111: Pesquisar Insumos: O sistema deve permitir pesquisa de insumos por texto livre.
- RF112: Criar Novo Insumo via Listagem: O sistema deve permitir navegar para tela de criação de insumo através do botão NOVO INSUMO.
- RF113: Ordenar Lista: O sistema deve permitir ordenar lista por colunas NOME ou CATEGORIA.
- RF114: Editar Insumo: O sistema deve permitir editar cadastro do insumo.
- RF115: Duplicar Insumo: O sistema deve permitir copiar/duplicar registro de insumo.
- RF116: Excluir Insumo: O sistema deve permitir excluir insumo do sistema.
- RF117: Controlar Paginação: O sistema deve permitir navegar entre páginas e controlar quantidade de itens por página (padrão: 30).
- RF118: Exibir Total de Registros: O sistema deve exibir total de registros e intervalo atual (ex: "1 - 5 de 5").

---

**Total**: 17 requisitos (RF102-RF118)
**Rotas documentadas**: /criar-insumo, /listar-insumos
