---
module: assistencia
type: requirements
category: assistencia
domain: assistidos
tags:
  - assistencia
  - assistidos
  - cadastro
  - cuidado
  - saude
created_at: 2025-10-24
modified_at: 2025-11-18
---

# Requisitos - Módulo Assistência

## Cadastro de Assistidos

- RF005: Validar Campos Obrigatórios: O sistema deve exigir preenchimento dos campos obrigatórios antes de salvar: Nome, RG, CPF, Data de Nascimento, Sexo, Plano de saúde, Estado Civil, Profissão, Reside, Unidade, Contratante, Diagnóstico, Tem alergia, Tipo sanguíneo, Peso, Altura, O paciente anda, Usa fralda, Via de alimentação, Como o assistido toma banho, e Religião.
- RF006: Calcular Idade Automaticamente: O sistema deve calcular automaticamente a idade do assistido com base na data de nascimento informada.
- RF007: Gerenciar Status do Assistido: O sistema deve permitir marcar assistido como Ativo ou Inativo através de um switch.
- RF008: Upload de Foto do Assistido: O sistema deve permitir upload e atualização da foto do assistido.

## Organização por Dimensões de Cuidado

- RF009: Organizar em 4 Dimensões: O sistema deve organizar o cadastro de assistido em 4 dimensões principais: CUIDADO, AUTONOMIA, HISTÓRIA e PLENITUDE.
- RF010: Subdividir Dimensão CUIDADO: O sistema deve subdividir a dimensão CUIDADO em 8 sub-seções: Dados Pessoais, Endereço, Comunicação, Contatos de Emergência, Prescrições, Histórico de Saúde, Rotina e Documentos.
- RF011: Navegar Entre Dimensões: O sistema deve permitir navegação por abas entre as 4 dimensões principais.
- RF012: Navegar Entre Sub-seções: O sistema deve permitir navegação por abas entre as 8 sub-seções da dimensão CUIDADO.
- RF013: Navegação Sequencial: O sistema deve oferecer botões ANTERIOR e PRÓXIMO para navegação sequencial entre seções.

## Dados Pessoais

- RF014: Registrar Identificação Completa: O sistema deve permitir registro de Nome, Apelido, RG, CPF, Data de Nascimento e Sexo do assistido.
- RF015: Registrar Contatos: O sistema deve permitir registro de E-mail, Celular e Telefone residencial do assistido.
- RF016: Selecionar Origem de Telefones: O sistema deve permitir selecionar origem dos telefones entre Brasil e EUA.
- RF017: Registrar Informações de Saúde Básicas: O sistema deve permitir registro de Hospital de referência, Plano de saúde e Número da carteira do plano.
- RF018: Registrar Dados Sociais: O sistema deve permitir registro de Estado Civil, Profissão e tipo de Residência (Reside).
- RF019: Associar Unidade e Contratante: O sistema deve exigir associação do assistido a uma Unidade e um Contratante.

## Endereço

- RF020: Buscar Endereço por CEP: O sistema deve buscar automaticamente o endereço completo ao informar o CEP.
- RF021: Registrar Endereço Completo: O sistema deve permitir registro de CEP, Logradouro, Número, Cidade, Bairro, Estado e Complemento.
- RF022: Registrar Instruções de Localização: O sistema deve permitir registro de campo "Como chegar" com instruções detalhadas de acesso ao local.
- RF023: Registrar Coordenadas GPS: O sistema deve permitir registro de Latitude e Longitude para localização precisa.

## Comunicação

- RF024: Adicionar Canais de Comunicação: O sistema deve permitir adicionar múltiplos canais de comunicação preferidos do assistido.

## Contatos de Emergência

- RF025: Cadastrar Múltiplos Contatos de Emergência: O sistema deve permitir cadastrar múltiplos contatos de emergência com informações completas.

## Prescrições

- RF026: Organizar Prescrições por Tipo: O sistema deve organizar prescrições em 3 categorias: Enfermagem, Médicas e Dieta.
- RF027: Adicionar Múltiplas Prescrições: O sistema deve permitir adicionar múltiplas prescrições em cada categoria.
- RF028: Navegar Entre Tipos de Prescrição: O sistema deve permitir navegação por abas entre os 3 tipos de prescrição.

## Histórico de Saúde

- RF029: Registrar Diagnóstico Principal: O sistema deve exigir registro do diagnóstico médico principal do assistido.
- RF030: Avaliar Lucidez do Paciente: O sistema deve permitir registrar se o paciente é lúcido.
- RF031: Definir Tipo de Evolução: O sistema deve permitir selecionar tipo de evolução entre Normal e Evolução aberta.
- RF032: Gerenciar Alergias: O sistema deve exigir informação se o assistido tem alergias e, em caso positivo, habilitar campo para especificar quais alergias.
- RF033: Registrar Tipo Sanguíneo: O sistema deve exigir registro do tipo sanguíneo do assistido.
- RF034: Registrar Dados Antropométricos: O sistema deve exigir registro de Peso e Altura do assistido.
- RF035: Avaliar Mobilidade: O sistema deve exigir informação se o paciente anda.
- RF036: Registrar Uso de Fralda: O sistema deve exigir informação se o assistido usa fralda.
- RF037: Definir Via de Alimentação: O sistema deve exigir especificação da via de alimentação do assistido.
- RF038: Registrar Tipo de Dieta: O sistema deve permitir registro do tipo de dieta do assistido.
- RF039: Gerenciar Diabetes: O sistema deve permitir registrar se o paciente é diabético, se usa insulina, se faz glicemia capilar diariamente e em quais horários.
- RF040: Avaliar Necessidade de Auxílio Alimentar: O sistema deve permitir registrar se o assistido precisa de ajuda para se alimentar.
- RF041: Definir Responsabilidades do Guardião na Alimentação: O sistema deve permitir registrar se o guardião prepara a refeição e se precisa levar refeição.
- RF042: Registrar Uso de Dispositivos Médicos: O sistema deve permitir registro de uso de dispositivos médicos.
- RF043: Definir Forma de Banho: O sistema deve exigir especificação de como o assistido toma banho.
- RF044: Registrar Acompanhamento Terapêutico: O sistema deve permitir registro se o assistido faz terapia.

## Rotina

- RF045: Documentar Rotina Diária: O sistema deve permitir documentar a rotina diária completa do assistido estruturada em períodos (assumir plantão, refeições, banho, tarde, preparar para dormir, noite).

## Documentos

- RF046: Anexar Documentos: O sistema deve permitir anexar múltiplos documentos digitais relacionados ao assistido.

## Autonomia Funcional

- RF047: Avaliar Capacidade de Alimentação: O sistema deve permitir avaliar se o assistido consegue se alimentar sozinho.
- RF048: Avaliar Capacidade de Locomoção: O sistema deve permitir avaliar se o assistido caminha sem auxílio.
- RF049: Avaliar Capacidade de Higiene: O sistema deve permitir avaliar se o assistido toma banho sem ajuda.
- RF050: Avaliar Capacidade de Vestir-se: O sistema deve permitir avaliar se o assistido é capaz de vestir roupa sozinho.
- RF051: Definir Plano de Estimulação: O sistema deve permitir definir se o assistido deve ser estimulado em suas capacidades funcionais.

## História de Vida

- RF052: Registrar Composição Familiar: O sistema deve permitir registrar se o assistido tem filhos e netos.
- RF053: Documentar Origem: O sistema deve permitir registrar onde o assistido nasceu e cresceu.
- RF054: Registrar Histórico Profissional: O sistema deve permitir registrar qual foi a profissão do assistido.
- RF055: Identificar Relações Importantes: O sistema deve permitir registrar quem são as pessoas mais importantes na vida do paciente.
- RF056: Registrar Crença Religiosa: O sistema deve exigir registro da religião do assistido.
- RF057: Documentar Preferências Musicais: O sistema deve permitir registrar quais são as músicas favoritas do assistido.
- RF058: Registrar Preferências Alimentares: O sistema deve permitir registrar comidas e alimentos preferidos do assistido.
- RF059: Identificar Estilo de Comunicação: O sistema deve permitir registrar se o assistido gosta de conversar ou prefere momentos de silêncio.
- RF060: Mapear Fontes de Felicidade: O sistema deve permitir registrar quais atividades trazem mais felicidade para o assistido.

## Plenitude e Bem-Estar

- RF061: Identificar Fontes de Felicidade: O sistema deve permitir registrar o que deixa o paciente feliz.
- RF062: Avaliar Humor Predominante: O sistema deve permitir avaliar como é o humor do idoso na maior parte do tempo.
- RF063: Rastrear Sinais de Depressão: O sistema deve permitir registrar se o assistido apresenta sinais de tristeza ou depressão.
- RF064: Identificar Gatilhos de Irritação: O sistema deve permitir registrar o que deixa o paciente irritado.
- RF065: Mapear Preferências de Entretenimento: O sistema deve permitir registrar se o assistido gosta de assistir TV e ouvir música.
- RF066: Avaliar Interesse em Passeios: O sistema deve permitir registrar se o assistido gosta de passear e aonde gosta de passear.
- RF067: Avaliar Disposição para Visitas: O sistema deve permitir registrar se o assistido gosta de receber visitas.
- RF068: Avaliar Interesse em Socialização: O sistema deve permitir registrar se o assistido tem interesse em participar de eventos sociais ou passeios.

## Persistência de Dados

- RF069: Salvar Cadastro Completo: O sistema deve permitir salvar todas as informações do assistido através do botão SALVAR.
- RF070: Limpar Formulário: O sistema deve permitir limpar todos os campos do formulário através do botão LIMPAR.
- RF071: Retornar à Listagem: O sistema deve permitir retornar à tela de listagem de assistidos através do botão LISTAR sem salvar.

---

_Rota explorada: /criar-assistido_

## Listagem e Gerenciamento

- RF072: Exibir Lista de Assistidos: O sistema deve exibir lista de todos os assistidos cadastrados com foto, ID, nome e e-mail.
- RF073: Pesquisar Assistidos: O sistema deve permitir pesquisa de assistidos por texto livre.
- RF074: Aplicar Filtros Avançados: O sistema deve permitir aplicar filtros avançados através do botão FILTROS.
- RF075: Gerar Relatório de Assistidos: O sistema deve permitir gerar relatório impresso da lista de assistidos.
- RF076: Criar Novo Assistido via Listagem: O sistema deve permitir navegar para tela de criação de assistido através do botão NOVO ASSISTIDO.
- RF077: Ordenar Lista: O sistema deve permitir ordenar lista por coluna USUÁRIO ou AÇÕES.
- RF078: Visualizar Detalhes do Assistido: O sistema deve permitir visualizar detalhes completos do assistido.
- RF079: Editar Assistido: O sistema deve permitir editar cadastro do assistido.
- RF080: Gerenciar Tarefas do Assistido: O sistema deve permitir gerenciar tarefas ou aprovações relacionadas ao assistido.
- RF081: Duplicar Assistido: O sistema deve permitir copiar/duplicar registro de assistido.
- RF082: Excluir Assistido: O sistema deve permitir excluir assistido do sistema.
- RF083: Controlar Paginação: O sistema deve permitir navegar entre páginas e controlar quantidade de itens por página (padrão: 30).
- RF084: Exibir Total de Registros: O sistema deve exibir total de registros e intervalo atual (ex: "1 - 10 de 10").

---

**Total**: 79 requisitos (RF005-RF084)
**Rotas documentadas**: /criar-assistido, /listar-assistidos
