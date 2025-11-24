---
module: contratantes
type: user_stories
domain: gestao_clientes
tags:
  - contratantes
  - cadastro
  - clientes
  - gestao
created_at: 2025-11-18
modified_at: 2025-11-18
---

# User Stories - Módulo Contratantes

## US019: Cadastrar Contratante

**Como** profissional de RH ou gestor
**Quero** cadastrar contratantes (pessoas físicas ou jurídicas)
**Para** registrar clientes que contratam serviços de cuidadores

### Critérios de Sucesso
- Sistema organizado em 2 abas: DADOS PESSOAIS e ENDEREÇO
- Sistema permite escolher entre CPF ou CNPJ via radio buttons
- Sistema calcula idade automaticamente a partir da data de nascimento
- Sistema oferece seletor de unidade com valor padrão "Unidade Matriz"
- Sistema possui switch para status Ativo/Inativo (padrão: Ativo)
- Sistema oferece seletor de calendário para data de nascimento
- Validação em tempo real dos campos obrigatórios
- Busca automática de endereço por CEP (assumido pelo padrão do sistema)

### Campos Identificados

#### Aba: DADOS PESSOAIS

**Obrigatórios (*):**
- Nome
- E-mail
- CPF ou CNPJ (alternativo via radio button)
- RG
- Data de Nascimento
- Sexo (combobox: Masculino/Feminino)
- Telefone

**Opcionais:**
- Ativo (switch - padrão: true)
- Idade (auto-calculada)
- Unidade (combobox - padrão: Unidade Matriz)

**Opções de Sexo:**
1. Masculino
2. Feminino

#### Aba: ENDEREÇO

**Obrigatórios (*):**
- CEP
- Logradouro
- Nº da Residência
- Cidade
- Bairro
- Estado (combobox com 27 estados brasileiros)

**Opcionais:**
- Complemento

**Estados Disponíveis (27 opções):**
1. Acre
2. Alagoas
3. Amapá
4. Amazonas
5. Bahia
6. Ceará
7. Distrito Federal
8. Espírito Santo
9. Goiás
10. Maranhão
11. Mato Grosso
12. Mato Grosso do Sul
13. Minas Gerais
14. Pará
15. Paraíba
16. Paraná
17. Pernambuco
18. Piauí
19. Rio de Janeiro
20. Rio Grande do Norte
21. Rio Grande do Sul
22. Rondônia
23. Roraima
24. Santa Catarina
25. São Paulo
26. Sergipe
27. Tocantins

### Rota
`/criar-contratante`

---

## US020: Listar e Gerenciar Contratantes

**Como** profissional de RH ou gestor
**Quero** visualizar lista completa de contratantes cadastrados
**Para** consultar, editar ou excluir contratantes

### Critérios de Sucesso
- Sistema exibe lista com nome, status, CPF, localidade e data de criação
- Campo de pesquisa para filtrar contratantes
- Botão "NOVO CONTRATANTE" para criar novo cadastro
- Colunas ordenáveis (NOME, STATUS, CPF, LOCALIDADE, CRIADO EM)
- Menu de ações por contratante com 2 opções
- Paginação com controle de itens por página
- Total de registros exibido
- Exibição de status visual (Ativo/Inativo)

### Ações Disponíveis por Contratante
1. **Editar** (ícone edit) - Modificar cadastro
2. **Excluir** (ícone delete) - Remover contratante

### Colunas da Listagem
- **NOME**: ID e nome do contratante
- **STATUS**: Ativo ou Inativo
- **CPF**: CPF do contratante
- **LOCALIDADE**: Cidade, Estado
- **CRIADO EM**: Data de criação do registro
- **AÇÕES**: Menu de ações

### Rota
`/listar-contratantes`

---

## Observações Técnicas

### Diferença: Contratantes vs Assistidos
- **Contratantes**: Pessoa que contrata o serviço (cliente/responsável financeiro)
- **Assistidos**: Pessoa que recebe o cuidado
- **Relação**: Um contratante pode ter múltiplos assistidos

### Flexibilidade CPF/CNPJ
- Sistema permite cadastrar tanto pessoas físicas (CPF) quanto jurídicas (CNPJ)
- Campo muda dinamicamente baseado na seleção do radio button

---

**Total**: 2 user stories (US019-US020)
**Rotas documentadas**: /criar-contratante, /listar-contratantes
