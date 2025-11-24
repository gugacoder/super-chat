---
module: aniversariantes
type: requirements
category: recursos-humanos
domain: funcionarios
tags:
  - aniversariantes
  - funcionarios
  - recursos-humanos
  - datas-comemorativas
created_at: 2025-10-24
modified_at: 2025-11-18
---

# Requisitos - Módulo Aniversariantes

> **Documento de Engenharia Reversa - Padrão OSD (O Sistema Deve)**
> **Módulo**: Aniversariantes
> **Data**: 2025-10-24
> **Sistema**: PrimeCare - Cia Cuidadores

---

## Visualização de Aniversariantes

- RF145: Listar Funcionários Ativos: O sistema deve buscar e exibir apenas funcionários com status ativo (ativo = 1) para visualização de aniversariantes.

- RF146: Exibir Dados do Aniversariante: O sistema deve exibir os seguintes dados de cada funcionário: nome, e-mail, foto de perfil, data de nascimento, dia do nascimento e idade atual.

- RF147: Calcular Idade Automaticamente: O sistema deve calcular automaticamente a idade do funcionário baseado no ano de nascimento e ano atual.

- RF148: Exibir Foto de Perfil: O sistema deve exibir a foto do funcionário se disponível, caso contrário deve mostrar uma imagem padrão (foto_perfil.png).

## Filtros e Ordenação

- RF149: Filtrar por Mês: O sistema deve permitir filtrar os aniversariantes por mês selecionado (01 a 12).

- RF150: Filtro Padrão por Mês Atual: O sistema deve aplicar automaticamente o filtro para o mês atual ao carregar a tela.

- RF151: Selecionar Mês: O sistema deve permitir a seleção do mês através de um dropdown com os nomes dos meses em português (Janeiro a Dezembro).

- RF152: Ordenar Resultados: O sistema deve permitir ordenação dos resultados por qualquer coluna da tabela (nome, data de nascimento, dia, idade).

## Segurança e Performance

- RF153: Aplicar Multi-tenancy: O sistema deve filtrar automaticamente os funcionários pelo tenant_id do usuário logado, garantindo isolamento de dados entre unidades.

- RF154: Autorização de Acesso: O sistema deve verificar se o usuário possui permissão para visualizar funcionários através da política de autorização (viewAny).

- RF155: Exibir Indicador de Carregamento: O sistema deve exibir um spinner de carregamento enquanto busca os dados dos funcionários.

- RF156: Tratar Erros de API: O sistema deve exibir mensagem de erro via snackbar quando houver falha na comunicação com a API.

---

**Total**: 12 requisitos (RF145-RF156)
**Rotas documentadas**: /aniversariantes
**Última atualização**: 2025-10-24