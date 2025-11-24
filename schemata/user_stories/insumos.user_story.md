---
module: insumos
type: user_stories
domain: gestao_materiais
tags:
  - insumos
  - materiais
  - suprimentos
  - categorias
created_at: 2025-11-18
modified_at: 2025-11-18
---

# User Stories - Módulo Insumos

## US017: Cadastrar Insumo

**Como** profissional de saúde ou administrativo
**Quero** cadastrar insumos com suas informações básicas
**Para** ter um catálogo organizado de materiais e suprimentos utilizados nos cuidados

### Critérios de Sucesso
- Sistema exige preenchimento de campos obrigatórios: Nome e Categoria
- Sistema oferece 5 categorias predefinidas de insumos
- Sistema permite adicionar descrição complementar
- Validação em tempo real dos campos obrigatórios
- Botões ENVIAR e CANCELAR para controle do formulário
- Botão LISTAR para retornar à listagem

### Campos Identificados

**Obrigatórios (*):**
- Nome
- Categoria (combobox com 5 opções)

**Opcionais:**
- Descrição

### Categorias Disponíveis
1. Medicamentos
2. Materiais de Uso
3. Material de Higiene
4. Fralda
5. Luva Descartável

### Rota
`/criar-insumo`

---

## US018: Listar e Gerenciar Insumos

**Como** profissional de saúde ou administrativo
**Quero** visualizar lista completa de insumos cadastrados
**Para** consultar, editar, duplicar ou excluir insumos

### Critérios de Sucesso
- Sistema exibe lista com nome e categoria
- Campo de pesquisa para filtrar insumos
- Botão "NOVO INSUMO" para criar novo cadastro
- Colunas ordenáveis (NOME, CATEGORIA)
- Menu de ações por insumo com 3 opções
- Paginação com controle de itens por página
- Total de registros exibido

### Ações Disponíveis por Insumo
1. **Editar** (ícone edit) - Modificar cadastro
2. **Copiar/Duplicar** (ícone content_paste) - Duplicar registro
3. **Excluir** (ícone delete) - Remover insumo

### Colunas da Listagem
- **NOME**: Nome do insumo
- **CATEGORIA**: Categoria do insumo
- **AÇÕES**: Menu de ações

### Rota
`/listar-insumos`

---

## Observações Técnicas

### Diferença entre Insumos e Medicamentos
- **Medicamentos**: Focado em substâncias farmacêuticas com dosagem e via de administração
- **Insumos**: Categoria mais ampla incluindo materiais de uso, higiene e descartáveis
- **Sobreposição**: Categoria "Medicamentos" existe em Insumos, sugerindo que alguns itens podem ser cadastrados em ambos os módulos

---

**Total**: 2 user stories (US017-US018)
**Rotas documentadas**: /criar-insumo, /listar-insumos
