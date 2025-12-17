---
titulo: "Visão Geral Prestação de Serviço"
descricao: "Guia detalhado sobre o funcionamento do módulo Prestação de Serviço no sistema Director, abrangendo criação de orçamento, pedido de venda, ordem de serviço e emissão de NFSe."
status: aprovado
tags:
  - prestação_de_serviço
  - orçamento
  - ordem_de_serviço
  - nfse
  - director
  - guia_do_usuario
autor:
  - "Raphaela Venâncio"
criacao: "04-08-2025"
relacao:
  - POP-ATAC-VAR-010
  - POP-ATAC-VAR-011
codigo: 
versao: "1.0"
tipo: 
sistema:
  - Director
  - Versao_atualizada
acesso: interno
classificacao: publico
perfil: usuario
ultima_revisao:
  responsavel: "Aline Vieira"
  cargo: "Analista de Processos e Qualidade"
  data:"25-08-2025"
aprovacao:
  responsavel: "Aline Vieira"
  cargo: "Analista de Processos e Qualidade"
  data: "26-08-2025"
publicacao:
  responsavel: "Aline Vieira"
  cargo: "Analista de Processos e Qualidade"
  data: "03-09-2025"

---
# Apresentação do módulo Prestação de Serviço
#VisãoGeral

## Visão geral módulo Prestação de Serviço

O módulo **Prestação de Serviço** foi desenvolvido para empresas que atuam com serviços, licitações e contratos com órgãos públicos, permitindo registrar, acompanhar e concluir solicitações de forma organizada. Ele facilita a gestão das operações ao possibilitar o registro de orçamentos, a geração e o acompanhamento de ordens de serviço (OS) e o controle de todas as etapas até a emissão da **Nota Fiscal de Serviço Eletrônica (NFSe)**, incluindo o **Documento Auxiliar (DANFSE)**. Por meio das telas de Orçamento e Ordem de Serviço, o sistema oferece praticidade, segurança e rastreabilidade em todo o fluxo, desde a solicitação inicial até a conclusão do serviço.

Serão abordados os principais módulos e funcionalidades do sistema, tais como:

- Fluxo operacional do módulo
    
- Criar Orçamento: Registro inicial da solicitação de serviço
    
- Criar Pedido de Venda: Formalização da revenda vinculada ao orçamento
    
- Gerar Ordem de Serviço: Formalização da execução aprovada
    
- Emissão e Transmissão de NFSe: Finalização do processo fiscal**
    
- Conclusões: Benefícios da rotina implantada**
    
- Histórico de Atualizações: Registro de alterações na rotina**

[[Visão geral módulo Prestação de Serviço]]
## Objetivo do módulo Prestação de Serviço

O objetivo do módulo **Prestação de Serviço** é orientar o usuário na correta utilização de suas funcionalidades dentro do sistema Director. Este documento detalha o funcionamento da rotina inicialmente implementada para o cliente Águia Diesel, servindo também como referência para outras empresas que utilizam o sistema. Entre as principais ações contempladas estão a criação de orçamentos, a geração de ordens de serviço (OS) e o gerenciamento completo até a emissão da **Nota Fiscal de Serviço Eletrônica (NFSe)**, garantindo padronização, eficiência e segurança nos processos de prestação de serviços.
[[Objetivo do módulo Prestação de Serviço]]


---
## Público-alvo do módulo Prestação de Serviço

Este procedimento aplica-se a todos os usuários da **Processa Sistemas** que utilizam o módulo **Prestação de Serviço**, abrangendo especificamente as interfaces de **Orçamento** e **Ordem de Serviço**, garantindo que todos sigam as mesmas diretrizes no uso dessas funcionalidades.

[[Público-alvo do módulo Prestação de Serviço]]

---

## Pré-requisitos técnicos e funcionais do módulo Prestação de Serviço

Para o uso adequado do módulo **Prestação de Serviço**, é necessário garantir alguns pré-requisitos técnicos. O ambiente deve estar devidamente configurado, com o executável da aplicação atualizado e todos os scripts essenciais em dia, incluindo **vw_ft_nfe_servico_infrps** e **SP_FT_GERA_RETENCOES_IMPOSTOS_SAIDA**. Além disso, a opção **4780** precisa estar parametrizada como **Sim**. No que se refere aos ajustes de interface, apenas o formulário **Orçamento Modelo 2** deve estar disponível no menu, enquanto o formulário de **Ordem de Serviço** deve permanecer oculto, sendo acessado apenas por meio da tela de Orçamento. A configuração pode ser validada em: **Director > Suprimentos > Compras > Ambiente > Acessibilidade de Menus – Id: 1432**.
Já os pré-requisitos funcionais envolvem a garantia de que o usuário tenha as permissões adequadas para operar os módulos de **Orçamento**, **Ordem de Serviço (OS)** e **NFSe**. É fundamental que os cadastros de **Cliente** e **Veículo** estejam atualizados, de forma a evitar inconsistências no fluxo de trabalho. Além disso, recomenda-se que o usuário possua conhecimento prévio da interface **Pedido de Venda – Id: 920**, assegurando maior agilidade e segurança na utilização das rotinas disponíveis.
[[ Pré-requisitos técnicos e funcionais do módulo Prestação de Serviço]]


---
## Fluxo operacional do módulo Prestação de Serviço

O fluxo operacional do módulo **Prestação de Serviço** contempla todas as etapas necessárias para o atendimento de solicitações, desde o registro inicial até a emissão da **NFSe**, passando por aprovações e adequações de informações. Esse processo é especialmente aplicado a contratos provenientes de licitação, nos quais a prefeitura destina uma verba anual para serviços solicitados ao longo do período. Embora o sistema não controle diretamente o saldo dessa verba, cada solicitação registrada passa por aprovação, garantindo **rastreabilidade e organização**. A execução padrão segue a seguinte sequência: **criar orçamento, criar pedido de venda(se for o caso), gerar ordem de serviço, envio para aprovação do órgão público, recebimento do empenho (com ajustes na OS, se necessário) e, por fim, emissão e transmissão da NFSe**.
[[Fluxo operacional do módulo Prestação de Serviço]]

---

## Criar orçamento no módulo Prestação de Serviço 
O processo de criação de orçamento no módulo Prestação de Serviço ocorre no formulário de cadastro, organizado em abas **Cadastro**, **Consulta** e **Listagem**, que permitem inserir, localizar e gerenciar registros de forma prática. É obrigatório selecionar o **cliente** e o **veículo**, enquanto os itens podem ser serviços ou serviços combinados com itens de venda, respeitando regras de consistência: pelo menos um serviço deve ser incluído e não é permitido duplicar serviços no mesmo orçamento. Campos como **embalagem** e **tipo de preço** são preenchidos automaticamente, enquanto quantidade, valor, descontos e horas estimadas podem ser ajustados manualmente. A aba **Consulta** facilita localizar orçamentos específicos e a **Listagem** oferece visão geral dos registros. Em casos de reprovação, o botão **Reprovar Orçamento** permite informar o motivo, bloqueando o registro para futuras alterações. 
Após a etapa de **Criação de Orçamento**, o sistema permite prosseguir conforme o tipo de itens incluídos: caso o orçamento contenha **itens de venda**, deve-se **criar um Pedido de Venda**; caso contrário, o fluxo segue diretamente para a etapa de **Geração da Ordem de Serviço**.
[[Criar orçamento no módulo Prestação de Serviço]]

---

## Criar pedido de venda do módulo Prestação de Serviço

Quando o orçamento inclui **itens de venda**, torna-se obrigatório criar um **Pedido de Venda** antes da emissão da Ordem de Serviço (OS). O sistema abre automaticamente o formulário **Pedido – Id: 920**, já com os dados pré-carregados a partir do orçamento. Todos os itens de venda presentes no orçamento devem ser incluídos no pedido; caso algum item esteja faltando, é necessário corrigir o orçamento antes de prosseguir. Após a inclusão completa e a confirmação dos dados, o pedido segue para **Conferência e Faturamento**, seguindo o fluxo operacional definido pela empresa, garantindo que a revenda esteja formalmente registrada e preparada para a etapa seguinte do procedimento, que é a **Geração da Ordem de Serviço**.
[[Criar pedido de venda do módulo Prestação de Serviço]]

---
## Gerar ordem de serviço do módulo Prestação de Serviço

Após a **aprovação do orçamento**, a OS é criada pelo botão **Ordem de Serviço** no formulário de Orçamento (Id: 4835), permanecendo oculta no menu principal para garantir o fluxo correto. Os dados do orçamento são preenchidos automaticamente, e o usuário deve indicar o **Técnico responsável** e o **Representante**, podendo também registrar serviços já finalizados.
A aba **Itens** lista todos os produtos e serviços, permitindo detalhar cada item no campo **Discriminação do Serviço**, com registro na tabela **TBdiscriminacao_item_servico_os_ps**. A aba **Listagem** apresenta os registros da OS e possibilita a impressão do orçamento vinculado, facilitando o acompanhamento completo do serviço.
Com todos os registros devidamente conferidos e a OS formalizada, o próximo passo do processo é a **Emissão e Transmissão da NFSe**, garantindo que a prestação do serviço seja oficialmente documentada e enviada aos órgãos competentes.
[[Gerar ordem de serviço do módulo Prestação de Serviço]]

---

## Emissão e transmissão de NFSe do módulo Prestação de Serviço

A etapa final do módulo de Prestação de Serviços envolve a **emissão, transmissão e impressão da NFSe**. Para emitir a nota, acesse **Prestação de Serviços > Movimentações > Nota Fiscal > Emissão NFSe**, localize a OS, informe os parâmetros e confirme a emissão.
A **transmissão** é feita em **Prestação de Serviços > Movimentações > Nota Fiscal > Gerenciamento de NFSe – Id: 4197**, selecionando a nota e acionando **Transmitir**. Por fim, o **DANFSE** pode ser impresso pelo mesmo menu, garantindo que o comprovante seja entregue ao cliente ou órgão público, assegurando rastreabilidade e conformidade fiscal.
[[ Emissão e transmissão de NFSe do módulo Prestação de Serviço]]

---

## Conclusões do módulo Prestação de Serviço

A rotina de **Prestação de Serviços** proporciona benefícios significativos ao centralizar e integrar o controle de **orçamentos**, **ordens de serviço** e **emissão de NFSe**, garantindo maior organização e rastreabilidade. Com a utilização do **Orçamento Modelo 2** e a correta configuração do ambiente, o processo se torna mais **ágil, seguro e alinhado** às exigências fiscais e aos procedimentos de órgãos públicos, facilitando a gestão e o acompanhamento completo das operações.   
[[Conclusões do módulo Prestação de Serviço]]

---

## Histórico de Atualizações do módulo Prestação de Serviço

O **Histórico de Atualizações** registra todas as alterações realizadas na rotina, garantindo rastreabilidade e transparência no acompanhamento das modificações. Por exemplo, na **Versão 2 – Tópico 5.2**, houve alteração na descrição xxxx, permitindo que usuários e gestores identifiquem rapidamente o que foi modificado e o impacto da mudança no processo.
[[Histórico de Atualizações do módulo Prestação de Serviço]]