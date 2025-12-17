---
titulo: "Operação no Self Checkout – Manual do Usuário"
descricao: "Procedimento para utilização do terminal de autoatendimento (Self Checkout) no sistema Mercadologic, incluindo registro de produtos, formas de pagamento, suporte do fiscal e funcionalidades do menu."
status: aprovado
tags:
  - self_checkout
  - mercadologic
  - pdv
  - autoatendimento
  - fiscal
  - movimento_diario
  - relatorio
autor:
  - "Joel César"
criacao: 2025-07-29
relacao: []
codigo: POP-MLOGIC-007
versao: "1.0"
tipo: "Procedimento Operacional Padrão"
proxima_revisao: 2026-08-11
sistema:
  - Mercadologic
  - CentralMercadologic
  - versao "15.2.0"
acesso: externo
classificacao: publico
perfil: usuario
ultima_revisao:
  responsavel: "Aline Vieira"
  cargo: "Analista de Processos e Qualidade"
  data: 2025-08-01
aprovacao:
  responsavel: "Aline Vieira"
  cargo: "Analista de Processos e Qualidade"
  data: 2025-08-11
publicacao:
  responsavel: "Aline Vieira"
  cargo: "Analista de Processos e Qualidade"
  data: 2025-08-11
---

# Visão Geral do Self Checkout
#VisãoGeral

## Introdução

Este documento apresenta uma visão detalhada do sistema **Self Checkout**, destacando o projeto, seu escopo e as funcionalidades desenvolvidas para proporcionar uma experiência ágil e intuitiva ao cliente durante o processo de compra.

O objetivo desta documentação é descrever o fluxo operacional do sistema e sua usabilidade, oferecendo uma referência clara para usuários e equipes de suporte, além de servir como base para treinamentos e melhorias contínuas.

Serão abordados os principais módulos e funcionalidades do sistema, tais como:

- Processo de identificação do cliente via CPF ou CNPJ;
    
- Registro e conferência dos produtos durante a compra;
    
- Seleção e confirmação das formas de pagamento;
    
- Solicitação de ajuda e suporte ao cliente em tempo real;
    
- Controle de operações avançadas por meio do menu fiscal, mediante autenticação;
    
- Funcionalidade de bloqueio e desbloqueio do terminal;
    
- Cancelamento de cupons e itens;
    
- Reimpressão de comprovantes;
    
- Finalização do movimento diário;
    
- Aplicação de descontos por item;
    
- Retorno ao registro de venda após o início do pagamento;
    
- Histórico de atualizações da documentação.

## Apresentação do sistema Self Checkout

O sistema Self Checkout foi desenvolvido com o objetivo de permitir que o cliente realize a compra de forma autônoma, proporcionando maior agilidade e oferecendo suporte para situações específicas que possam surgir durante o processo. A documentação abrange todas as etapas, desde o início da compra até o pagamento e o suporte do fiscal, incluindo funcionalidades como a leitura de código de barras, autenticação do usuário e emissão de cupons fiscais. Entre os principais objetivos do sistema estão ações como iniciar a compra ao toque na tela, solicitar ajuda quando necessário, registrar produtos por meio da leitura de código de barras e finalizar a compra utilizando diferentes formas de pagamento, garantindo assim uma experiência prática e eficiente para o cliente.
[[Apresentação do sistema Self Checkout]]

## Objetivo da documentação

Este documento tem como propósito detalhar o funcionamento do sistema Self Checkout, apresentando seus fluxos operacionais e as interações realizadas tanto pelo consumidor quanto pelo fiscal. A intenção é oferecer uma visão clara e objetiva sobre a usabilidade do sistema, facilitando a compreensão de suas etapas e funcionalidades principais. O processo tem início com a interação do cliente no terminal de autoatendimento, quando ele toca na tela do PDV. Nesse momento, o sistema exibe uma mensagem de boas-vindas com o texto “Toque na tela para iniciar a compra”. A partir dessa ação, é aberta a interface de identificação do cliente, permitindo que ele se reconheça ou prossiga para as próximas etapas da compra de forma simples e intuitiva.
[[Objetivo da documentação 1]]

## Pré-requisitos técnicos

Para o funcionamento adequado do sistema Self Checkout, é necessário atender aos pré-requisitos técnicos definidos. As versões compatíveis do sistema incluem a Mercadologic 15.2.0 e a CentralMercadologic 15.2.0, garantindo que todas as funcionalidades estejam disponíveis e operando conforme o planejado.
[[ Pré-requisitos técnicos]]

## Iniciar a compra

Para começar uma nova compra no terminal de Self Checkout, o sistema apresenta na tela principal a mensagem:  **“Toque na tela para iniciar a compra.”**
Ao tocar na tela, o sistema apresenta uma interface dedicada à identificação do consumidor
Essa ação simples e intuitiva é o primeiro passo para que o cliente possa escanear os itens, aplicar descontos, realizar pagamentos e concluir a venda de forma autônoma.
O sistema permanece em estado de espera até que o cliente interaja tocando na tela, garantindo que a compra só seja iniciada quando desejado, evitando registros involuntários.
[[Iniciar a compra]]

## Identificação do cliente

Após o cliente iniciar a compra no terminal de Self Checkout, o sistema apresenta uma interface dedicada à identificação do consumidor. Nessa etapa, é exibida uma **mensagem orientativa na parte superior da tela**, solicitando que o cliente informe seu **CPF ou CNPJ**. Essa informação é importante tanto para a emissão do cupom fiscal quanto para outras funcionalidades que podem estar associadas ao cadastro do consumidor, como programas de fidelidade, emissão de notas com identificação e controle de vendas. Em determinados cenários fiscais ou operacionais, essa identificação pode ser **obrigatória**, conforme legislação vigente ou regras internas do estabelecimento.
A interface é intuitiva e oferece ao cliente um **campo de digitação acompanhado por um teclado numérico virtual**, que aceita apenas dígitos, evitando caracteres inválidos e garantindo a correta validação dos dados antes de prosseguir. Essa abordagem torna o processo simples, rápido e acessível, mesmo para usuários com pouca familiaridade com tecnologia.
Caso o cliente não deseje informar o CPF ou CNPJ, o sistema pode seguir com a compra normalmente, desde que a política do estabelecimento permita esse comportamento. Essa flexibilidade é **totalmente configurável** de acordo com as necessidades da operação.

[[## Identificação do cliente]]

## Registro de produtos

O sistema permite que os produtos sejam registrados por meio da leitura automática do código de barras ou pela inserção manual, garantindo flexibilidade no processo. **A leitura dos produtos é feita de forma rápida por meio do leitor de código de barras integrado, com limite de até 15 itens por compra, otimizando o fluxo de atendimento e evitando filas.**
Na sequência, o cliente deve passar os produtos com os códigos de barras voltados para o leitor óptico, que realiza a leitura automaticamente. Após a leitura, o item deve ser colocado no cesto ao lado, sobre a balança de conferência. O sistema aguarda a colocação do produto na balança para validar o peso e, se estiver de acordo, libera o registro do próximo item. ****
Caso ocorra alguma falha na leitura automática, o código de barras do produto pode ser digitado manualmente pelo cliente, utilizando o teclado virtual. Cada item registrado é incluído no cupom fiscal com as seguintes informações: descrição do produto, quantidade e valor unitário.
Ao concluir o registro de todos os produtos, o cliente deve acionar o botão **“Efetuar Pagamento”** para seguir para a etapa de finalização da compra.
[[Registro de produtos]]

## Efetuar pagamento

Após registrar todos os produtos, o cliente vê na tela o valor total da compra, os descontos aplicados e o valor final a pagar.
Ele deve escolher a forma de pagamento entre **cartão de crédito (à vista ou parcelado), cartão de débito ou Pix**.
O sistema permite dividir o valor total entre diferentes formas de pagamento, atualizando o saldo restante até que a compra seja totalmente paga.
Se optar por cartão de crédito, o cliente escolhe se pagará à vista ou parcelado, informando a quantidade de parcelas.
Para pagamentos via POS (PinPad), o fiscal deve autorizar o uso do equipamento digitando sua senha no sistema, garantindo segurança antes de liberar a operação para o cliente.
[[Efetuar pagamento]]

## Solicitação de ajuda

Durante o uso do sistema Self Checkout, o cliente pode acionar o botão “Solicitar Ajuda” para chamar o fiscal em caso de dúvidas ou dificuldades. Ao ativar esse chamado, o fiscal é imediatamente alertado por meio de notificações visuais na tela e sinais sonoros, garantindo rápida atenção. Enquanto aguarda a intervenção do fiscal, o sistema exibe uma mensagem na interface orientando o cliente a permanecer no local até que o suporte seja prestado.
[[Solicitação de ajuda]]

## Acesso ao menu do fiscal

O acesso ao menu fiscal no sistema **Self Checkout** é restrito e protegido para garantir a segurança das operações e evitar acessos não autorizados. Para entrar nesse menu, o fiscal precisa se autenticar, o que pode ser feito de duas maneiras: aproximando o crachá do leitor ou digitando manualmente suas credenciais, como login e senha.
Quando o fiscal aproxima o crachá do leitor, o sistema realiza a leitura e verifica se as informações são válidas. Caso a leitura falhe ou o crachá não seja reconhecido, o sistema solicita que as credenciais sejam inseridas manualmente. Se as credenciais digitadas estiverem incorretas, uma nova tentativa será solicitada até que o acesso seja autorizado.
Assim que a autenticação é confirmada, o sistema libera o acesso ao menu do fiscal, que oferece diversas funcionalidades importantes para o suporte e controle da compra. Entre essas opções estão o bloqueio do terminal, cancelamento de itens, reimpressão de comprovantes, aplicação de descontos e outras operações específicas que impactam as vendas e o estoque.
Esse processo de autenticação é fundamental para garantir que apenas pessoas autorizadas possam realizar ações críticas no sistema, protegendo a integridade das vendas e o controle dos produtos.
[[## Acesso ao menu do fiscal]]

## Funcionalidade de bloqueio

O sistema Self Checkout possui uma função essencial de bloqueio que impede o uso do terminal quando ele não está em operação. Essa funcionalidade é fundamental para garantir a segurança do equipamento, evitando acessos não autorizados durante os períodos em que o ponto de venda está inativo.
Para realizar o bloqueio do terminal, o usuário deve acessar o menu do sistema. Após abrir o menu, é necessário selecionar a opção “Bloquear” para iniciar o processo. Nesse momento, o sistema solicitará que o fiscal se autentique para autorizar o bloqueio. Essa autenticação pode ser feita de duas maneiras: aproximando o crachá do leitor ou digitando manualmente o login e a senha do fiscal.
Uma vez que as credenciais sejam confirmadas como válidas, o sistema bloqueia o terminal, tornando-o inacessível para uso até que um fiscal autorizado realize o desbloqueio. Esse procedimento assegura que somente pessoas autorizadas possam controlar o acesso ao terminal, protegendo o sistema contra usos indevidos e garantindo a segurança do ponto de venda.
[[Funcionalidade de bloqueio]]

## Cancelamento de cupom

No sistema Self Checkout, o cancelamento de cupom é uma operação que pode ser feita apenas pelo fiscal autorizado, garantindo segurança e controle nas vendas. Essa função permite cancelar somente o último cupom fiscal emitido, evitando que transações antigas sejam alteradas e assegurando a rastreabilidade das operações.
Para realizar o cancelamento do último cupom, siga o passo a passo:
Primeiro, acesse o Menu do sistema e selecione a opção “Cancelar Cupom”.
O sistema então solicitará a autenticação do fiscal, que pode ser feita por meio da leitura do crachá ou pela digitação do login e senha, para garantir que apenas pessoas autorizadas possam realizar essa ação.
Após a autenticação, o sistema mostrará uma lista de motivos para o cancelamento do cupom. O fiscal deve escolher o motivo que melhor justifique a anulação da venda.
Em seguida, basta confirmar a operação para que o cancelamento seja concluído.
É importante lembrar que essa funcionalidade só pode ser usada para cancelar o último cupom emitido, e o cancelamento deve ser feito antes do fechamento do caixa no final do dia. Uma vez cancelado, o cupom é invalidado no sistema, e o valor da venda não será contabilizado.
Esse procedimento é fundamental para garantir a integridade das vendas, manter o controle das operações e evitar erros ou fraudes no sistema.
[[Cancelamento de cupom]]

## Reimpressão do último cupom

O sistema Self Checkout disponibiliza, no menu do fiscal, a opção de reimpressão do último cupom fiscal emitido, permitindo que o cliente ou operador obtenha uma segunda via do comprovante. Após a conclusão da reimpressão, o sistema retorna automaticamente ao menu principal, facilitando a continuidade das operações sem necessidade de intervenção adicional.
[[Reimpressão do último cupom]]

## Finalização do movimento diário

Ao final do expediente, o sistema Self Checkout realiza a finalização do movimento diário, que inclui o fechamento das vendas e o envio dos dados consolidados para o servidor central. Após essa etapa, o ponto de venda (PDV) é automaticamente bloqueado, impedindo a realização de novas vendas até que o sistema seja reativado no próximo período de operação.
[[Finalização do movimento diário]]

## Cancelamento de item

O sistema Self Checkout permite o cancelamento de itens enquanto o cupom ainda está em aberto. Para isso, são exibidos na tela todos os produtos registrados até o momento, possibilitando ao fiscal a seleção daquele que deverá ser excluído. Após informar a quantidade a ser cancelada e selecionar o motivo correspondente, o fiscal confirma a operação, e o item é removido do cupom de forma controlada e registrada.
[[Cancelamento de item]]

## Aplicação de desconto por item

No sistema Self Checkout, o fiscal pode aplicar descontos individuais aos itens do cupom em aberto. Para isso, é necessário selecionar o produto desejado diretamente na listagem do cupom. Em seguida, o sistema permite a escolha do tipo de desconto a ser aplicado, podendo ser um valor fixo ou um percentual sobre o preço do item. Para concluir a operação, o fiscal deve selecionar no sistema o motivo do desconto, garantindo que a concessão esteja registrada com a devida justificativa.
[[Aplicação de desconto por item]]

## Retornar para registro de venda

O sistema Self Checkout permite a reabertura do processo de venda após o início do pagamento, mediante verificação prévia dos valores já pagos. Caso o sistema identifique que houve um pagamento parcial, é solicitada a confirmação expressa do cliente para prosseguir. Após a autorização, o sistema realiza o estorno do valor pago e retorna à tela de registro de venda, mantendo todos os dados previamente inseridos para continuidade da operação.
[[Retornar para registro de venda]]

## Histórico de atualizações Self Checkout

A documentação do sistema Self Checkout mantém um controle rigoroso das versões, registrando cada modificação com um número de versão e a indicação dos tópicos alterados. Além disso, um campo específico detalha as alterações aplicadas, garantindo transparência e facilitando o acompanhamento da evolução do conteúdo ao longo do tempo.
[[Histórico de atualizações Self Checkout]]