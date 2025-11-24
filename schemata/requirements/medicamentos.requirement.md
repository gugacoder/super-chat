---
module: medicamentos
type: requirements
category: cadastro
domain: cuidados
tags:
  - medicamentos
  - prescricoes
  - saude
  - administracao
created_at: 2025-10-24
modified_at: 2025-11-18
---

# Requisitos - Módulo Medicamentos

## Cadastro de Medicamentos

- RF085: Validar Campos Obrigatórios: O sistema deve exigir preenchimento dos campos obrigatórios antes de salvar: Nome, Dosagem e Via Administração.
- RF086: Registrar Informações Básicas do Medicamento: O sistema deve permitir registro de Nome, Dosagem e Via de Administração do medicamento.
- RF087: Adicionar Observações Complementares: O sistema deve permitir registro de observações adicionais sobre o medicamento.
- RF088: Oferecer Vias de Administração Padronizadas: O sistema deve oferecer 13 vias de administração padronizadas: Oral, Sonda, Nasal, Subcutânea, Ocular, Otologica, Retal, Vaginal, Sublingual, Inalação, Nebulização, Tópico e Transdermico.
- RF089: Validar em Tempo Real: O sistema deve exibir mensagens de validação em tempo real quando campos obrigatórios não são preenchidos.
- RF090: Retornar à Listagem: O sistema deve permitir retornar à tela de listagem de medicamentos através do botão LISTAR.
- RF091: Cancelar Cadastro: O sistema deve permitir cancelar o cadastro através do botão CANCELAR.
- RF092: Enviar Formulário: O sistema deve permitir salvar o medicamento através do botão ENVIAR.

## Listagem e Gerenciamento

- RF093: Exibir Lista de Medicamentos: O sistema deve exibir lista de todos os medicamentos cadastrados com nome, via de administração e data de criação.
- RF094: Pesquisar Medicamentos: O sistema deve permitir pesquisa de medicamentos por texto livre.
- RF095: Criar Novo Medicamento via Listagem: O sistema deve permitir navegar para tela de criação de medicamento através do botão NOVO MEDICAMENTO.
- RF096: Ordenar Lista: O sistema deve permitir ordenar lista por colunas NOME, VIA ou CRIADO EM.
- RF097: Editar Medicamento: O sistema deve permitir editar cadastro do medicamento.
- RF098: Duplicar Medicamento: O sistema deve permitir copiar/duplicar registro de medicamento.
- RF099: Excluir Medicamento: O sistema deve permitir excluir medicamento do sistema.
- RF100: Controlar Paginação: O sistema deve permitir navegar entre páginas e controlar quantidade de itens por página (padrão: 30).
- RF101: Exibir Total de Registros: O sistema deve exibir total de registros e intervalo atual (ex: "1 - 10 de 10").

---

**Total**: 17 requisitos (RF085-RF101)
**Rotas documentadas**: /criar-medicamento, /listar-medicamentos
