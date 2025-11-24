---
module: contratos
type: requirements
category: gestao
domain: comercial
tags:
  - contratos
  - assinatura-digital
  - zapsign
  - documentos
  - whatsapp
created_at: 2025-10-24
modified_at: 2025-11-18
---

# Requisitos - Módulo Contratos

## Cadastro de Contratos

- RF145: Validar Campos Obrigatórios: O sistema deve exigir preenchimento dos campos obrigatórios antes de salvar: Tipo de Contrato, Contratante, Assistido, Data de Início, Forma de Pagamento, Tipo de Serviço, Valor, Dias Usados, Turno e Horas de Trabalho.
- RF146: Validar Data de Renovação Condicional: O sistema deve exigir data de renovação apenas para contratos do tipo "Recorrente", e desabilitar este campo para contratos "Temporários".
- RF147: Validar Dias Usados: O sistema deve validar que o campo "Dias Usados no Mês" esteja entre 1 e 31, e para contratos temporários, deve apresentar como "Prazo do Contrato (dias)".
- RF148: Permitir Seleção de Tipo de Contrato: O sistema deve permitir selecionar entre dois tipos de contrato: "Temporário" ou "Recorrente" via radio button.
- RF149: Vincular Contratante: O sistema deve permitir selecionar um contratante cadastrado e ativo no sistema para associar ao contrato.
- RF150: Vincular Assistido: O sistema deve permitir selecionar um assistido cadastrado e ativo no sistema para associar ao contrato.
- RF151: Selecionar Forma de Pagamento: O sistema deve permitir selecionar entre as formas de pagamento: Cartão de Crédito, Boleto Bancário, Transferência Bancária, Débito Automático, Cheque, PIX e Dinheiro.
- RF152: Selecionar Tipo de Serviço: O sistema deve permitir selecionar entre os tipos de serviço: Assistência ao Idoso, Assistência ao Adulto, Assistência à Criança, Assistência Hospitalar, Assistência ao Lar, Assistência de Supervisor e Assistência ao Banho.
- RF153: Selecionar Turno: O sistema deve permitir selecionar entre os turnos: Manhã, Tarde, Noite, Manhã e Tarde, Tarde e Noite, ou Integral.
- RF154: Selecionar Horas de Trabalho: O sistema deve permitir selecionar a carga horária de trabalho entre 1 e 24 horas.
- RF155: Registrar Particularidades Acordadas: O sistema deve permitir registrar observações e particularidades acordadas no contrato através de campo de texto longo com auto-dimensionamento.
- RF156: Identificar Tenant: O sistema deve vincular automaticamente o contrato ao tenant_id (unidade) do usuário logado, exceto para administradores (role 1) que podem selecionar manualmente a unidade.

## Geração de Documentos

- RF157: Gerar Arquivo de Contrato Automaticamente: O sistema deve gerar automaticamente o arquivo PDF do contrato após salvar os dados, diferenciando entre contrato "Padrão" e "Doméstico" baseado no tipo de serviço selecionado.
- RF158: Gerar Contrato Padrão: O sistema deve gerar contrato no formato padrão para todos os tipos de serviço exceto "Assistência ao Lar" (código 6).
- RF159: Gerar Contrato Doméstico: O sistema deve gerar contrato no formato doméstico especificamente para o tipo de serviço "Assistência ao Lar" (código 6).
- RF160: Armazenar Link do Contrato: O sistema deve armazenar o link do arquivo PDF gerado no campo "arquivo_contrato" para acesso posterior.
- RF161: Permitir Visualização do Contrato: O sistema deve permitir abrir e visualizar o contrato PDF gerado através de botão "VISUALIZAR" habilitado apenas quando houver arquivo.
- RF162: Reutilizar Contrato Existente: O sistema deve permitir regenerar o contrato através do botão "GERAR CONTRATO" mesmo após já ter sido gerado anteriormente.

## Assinaturas Digitais

- RF163: Solicitar Assinaturas via Zapsign: O sistema deve integrar com Zapsign para solicitar assinaturas digitais do contrato, criando documento com 2 signatários (Unidade e Contratante).
- RF164: Posicionar Assinaturas Automaticamente: O sistema deve posicionar automaticamente 6 rubricas e 1 assinatura para cada parte em páginas específicas do contrato PDF.
- RF165: Configurar Autenticação do Contratante: O sistema deve configurar autenticação por "assinaturaTela" para o contratante, exigindo CPF e foto do documento.
- RF166: Registrar Tokens de Assinatura: O sistema deve registrar os tokens do documento e do signatário na tabela "zapsign_retorno" para acompanhamento.
- RF167: Assinar Automaticamente pela Unidade: O sistema deve assinar automaticamente pela unidade para as unidades ID 1 e 8 usando o token do usuário configurado.
- RF168: Enviar Links de Assinatura via WhatsApp: O sistema deve enviar automaticamente os links de assinatura para o contratante e para a unidade via WhatsApp após solicitar assinaturas.
- RF169: Usar Templates WhatsApp para Unidades Meta: O sistema deve usar templates do Meta WhatsApp Business API para envio de contratos nas unidades ID 1 e suas filhas.
- RF170: Usar Instância Personalizada para Outras Unidades: O sistema deve usar instância própria de WhatsApp da unidade para envio de contratos em unidades que não sejam ID 1 ou filhas.

## Envio de Boas-Vindas

- RF171: Enviar Arquivo de Boas-Vindas: O sistema deve gerar e enviar PDF personalizado de boas-vindas para o contratante através do botão "ENVIAR BOAS-VINDAS".
- RF172: Gerar PDF com Dados da Configuração: O sistema deve gerar o PDF de boas-vindas usando dados da configuração de contatos (ConfigContatosBoasVindas): nomes e números comercial e supervisor.
- RF173: Incluir Imagem no PDF: O sistema deve incluir a imagem de boas-vindas armazenada em "storage/public/boasVindas/" no PDF gerado.
- RF174: Enviar via Template para Unidade Meta: O sistema deve usar template "boas_vindas_contratante" do Meta WhatsApp para unidades ID 1 e filhas.
- RF175: Enviar via Instância Própria: O sistema deve enviar PDF via instância de WhatsApp própria da unidade para outras unidades.
- RF176: Validar Configuração de Contatos: O sistema deve validar que existe configuração de contatos de boas-vindas cadastrada antes de enviar.

## Listagem e Gerenciamento

- RF177: Listar Contratos: O sistema deve exibir lista paginada de todos os contratos do tenant com informações: Nome do Contratante, Nome do Assistido, Data de Início e Valor.
- RF178: Carregar Relacionamentos: O sistema deve carregar automaticamente os dados do contratante e assistido vinculados ao listar contratos.
- RF179: Pesquisar Contratos: O sistema deve permitir pesquisa de contratos por texto livre aplicando filtro em todos os campos visíveis da tabela.
- RF180: Ordenar Colunas: O sistema deve permitir ordenação crescente/decrescente em todas as colunas da listagem.
- RF181: Paginar Resultados: O sistema deve paginar os resultados da listagem permitindo navegação entre páginas.
- RF182: Editar Contrato: O sistema deve permitir editar cadastro do contrato existente carregando todos os dados para o formulário.
- RF183: Excluir Contrato: O sistema deve permitir excluir contrato do sistema (soft delete) após confirmação.
- RF184: Visualizar Contrato (Somente Leitura): O sistema deve permitir visualizar contrato em modo consulta com todos os campos desabilitados.
- RF185: Formatar Datas na Listagem: O sistema deve formatar datas de início e renovação no formato brasileiro (dd/mm/yyyy) ao exibir.

## Controle de Acesso

- RF186: Restringir por Perfil: O sistema deve permitir acesso ao módulo de contratos apenas para perfis autorizados: 1 (Administrador), 2, 6, 8 e 13.
- RF187: Validar Permissões CRUD: O sistema deve validar permissões específicas de criar, visualizar, atualizar e excluir contratos usando políticas de autorização (ContratoPolicy).
- RF188: Aplicar Filtro Multi-Tenancy: O sistema deve aplicar automaticamente filtro por tenant_id em todas as consultas de contratos (trait BelongsTenantScope).
- RF189: Validar Criação de Contrato: O sistema deve autorizar criação de contrato apenas para usuários com permissão "create" no subject "Contratos".
- RF190: Validar Visualização de Contrato: O sistema deve autorizar visualização de contrato apenas para usuários com permissão "view" no subject "Contratos".
- RF191: Validar Atualização de Contrato: O sistema deve autorizar atualização de contrato apenas para usuários com permissão "update" no subject "Contratos".
- RF192: Validar Exclusão de Contrato: O sistema deve autorizar exclusão de contrato apenas para usuários com permissão "delete" no subject "Contratos".

## Auditoria e Logs

- RF193: Registrar Log de Criação: O sistema deve registrar log completo no canal "assistencia" ao criar contrato incluindo usuário, dados enviados e resposta.
- RF194: Registrar Log de Atualização: O sistema deve registrar log completo no canal "assistencia" ao atualizar contrato incluindo usuário, ID do contrato e dados alterados.
- RF195: Registrar Log de Exclusão: O sistema deve registrar log completo no canal "assistencia" ao excluir contrato incluindo usuário e ID do contrato.
- RF196: Registrar Log de Geração de Documento: O sistema deve registrar log ao gerar contratos padrão e domésticos incluindo dados do contrato e resposta.
- RF197: Registrar Log de Envio: O sistema deve registrar log ao enviar contratos e boas-vindas via WhatsApp incluindo destinatário e status.
- RF198: Registrar Erros Detalhados: O sistema deve registrar erros com nível crítico incluindo stack trace completo e dados contextuais.
- RF199: Usar Transações para Integridade: O sistema deve usar transações de banco de dados (DB::beginTransaction) para operações críticas de criação, atualização e envio.

## Validações de Negócio

- RF200: Validar Tenant Obrigatório: O sistema deve validar que o tenant_id está presente em todas as operações de contrato.
- RF201: Validar Relacionamentos Existentes: O sistema deve validar que o contratante_id e assistido_id informados existem e estão ativos no sistema.
- RF202: Validar Tipo de Serviço para Geração: O sistema deve identificar automaticamente se deve gerar contrato "padrão" ou "doméstico" baseado no tipo_servico selecionado.
- RF203: Validar Arquivo de Boas-Vindas: O sistema deve validar que o arquivo de boas-vindas existe em storage antes de gerar PDF.
- RF204: Retornar 404 para Contrato Inexistente: O sistema deve retornar status 404 com mensagem apropriada ao buscar contrato que não existe.
- RF205: Usar UUID como Chave Primária: O sistema deve usar UUID como identificador único dos contratos ao invés de incremento numérico.

---

**Total**: 61 requisitos (RF145-RF205)
**Rotas documentadas**: `/criar-contrato`, `/listar-contratos`
