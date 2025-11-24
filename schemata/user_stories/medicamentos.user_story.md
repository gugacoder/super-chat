---
module: medicamentos
type: user_stories
domain: gestao_saude
tags:
  - medicamentos
  - farmacia
  - dosagem
  - via_administracao
created_at: 2025-11-18
modified_at: 2025-11-18
---

# User Stories - Módulo Medicamentos

## US015: Cadastrar Medicamento

**Como** profissional de saúde ou enfermeiro
**Quero** cadastrar medicamentos com suas informações básicas
**Para** ter um catálogo padronizado de medicamentos utilizados nos cuidados

### Critérios de Sucesso
- Sistema exige preenchimento de campos obrigatórios: Nome, Dosagem, Via Administração
- Sistema oferece 13 opções de vias de administração
- Sistema permite adicionar observações complementares
- Validação em tempo real dos campos obrigatórios
- Botões ENVIAR e CANCELAR para controle do formulário
- Botão LISTAR para retornar à listagem

### Campos Identificados

**Obrigatórios (*):**
- Nome
- Dosagem
- Via Administração (combobox com 13 opções)

**Opcionais:**
- Observação

### Vias de Administração Disponíveis
1. Oral
2. Sonda
3. Nasal
4. Subcutânea
5. Ocular
6. Otologica
7. Retal
8. Vaginal
9. Sublingual
10. Inalação
11. Nebulização
12. Tópico
13. Transdermico

### Rota
`/criar-medicamento`

---

## US016: Listar e Gerenciar Medicamentos

**Como** profissional de saúde
**Quero** visualizar lista completa de medicamentos cadastrados
**Para** consultar, editar, duplicar ou excluir medicamentos

### Critérios de Sucesso
- Sistema exibe lista com nome, via de administração e data de criação
- Campo de pesquisa para filtrar medicamentos
- Botão "NOVO MEDICAMENTO" para criar novo cadastro
- Colunas ordenáveis (NOME, VIA, CRIADO EM)
- Menu de ações por medicamento com 3 opções
- Paginação com controle de itens por página
- Total de registros exibido

### Ações Disponíveis por Medicamento
1. **Editar** (ícone edit) - Modificar cadastro
2. **Copiar/Duplicar** (ícone content_paste) - Duplicar registro
3. **Excluir** (ícone delete) - Remover medicamento

### Colunas da Listagem
- **NOME**: Nome do medicamento
- **VIA**: Via de administração
- **CRIADO EM**: Data de criação do registro
- **AÇÕES**: Menu de ações

### Rota
`/listar-medicamentos`

---

**Total**: 2 user stories (US015-US016)
**Rotas documentadas**: /criar-medicamento, /listar-medicamentos
