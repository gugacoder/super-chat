# Retornar para registro de venda

Durante o processo de finalização de uma venda, pode ser necessário **interromper o pagamento** e retornar à etapa de **registro de produtos** para incluir, remover ou ajustar itens no cupom fiscal. A funcionalidade **"Voltar Venda"** foi criada exatamente para atender essa necessidade, preservando todas as informações da venda — como itens, descontos e cancelamentos — e garantindo segurança e rastreabilidade, mesmo quando já houve algum pagamento iniciado.

## Como funciona a verificação de pagamentos?

Ao solicitar o retorno à venda, o sistema automaticamente verifica se já foi efetuado algum pagamento, seja por cartão, Pix ou outras formas disponíveis. Esse passo é fundamental para evitar inconsistências fiscais e operacionais.

- Se **não houver pagamento registrado**, o sistema retorna diretamente à tela de registro de produtos, mantendo todas as informações já inseridas.
    
- Se **algum pagamento já tiver sido efetuado**, o sistema exibe uma mensagem solicitando a confirmação do consumidor para prosseguir.
    

## Confirmação do consumidor

Quando há pagamento parcial ou total registrado, o sistema exige a confirmação do cliente para autorizar o estorno da transação. Essa confirmação é essencial para garantir transparência, evitar conflitos e assegurar a autorização do consumidor antes de qualquer alteração financeira.

## Estorno e retorno ao registro

Após a confirmação do consumidor, o sistema realiza a solicitação de estorno da transação junto à operadora de pagamento. Esse processo pode levar alguns instantes, dependendo da forma de pagamento e da operadora envolvida.

Concluído o estorno, o sistema retorna automaticamente para a tela de registro de itens, mantendo:

- Todos os produtos previamente registrados;
    
- Descontos já aplicados;
    
- Itens cancelados.
    

Assim, o operador pode realizar os ajustes necessários sem perder nenhum dado já inserido, garantindo flexibilidade operacional e conformidade legal.

## Passo a passo para usar a função “Voltar Venda”

1. Acesse o **Menu** do sistema.
    
2. Selecione a opção **“Voltar Venda”**.
    
3. O sistema verifica se há pagamento registrado.
    
4. Caso haja, solicite a confirmação do consumidor para continuar.
    
5. Com a confirmação, o sistema realiza o estorno junto à operadora de pagamento.
    
6. Após o estorno, o sistema retorna para a interface de registro de produtos, com todas as informações preservadas.
    

## Observações importantes

- O estorno pode demorar alguns segundos ou minutos, dependendo da operadora e forma de pagamento utilizada.
    
- Essa funcionalidade está disponível somente enquanto o cupom fiscal não estiver finalizado.
    
- A autenticação do fiscal pode ser exigida conforme a configuração do sistema, garantindo maior controle e segurança.