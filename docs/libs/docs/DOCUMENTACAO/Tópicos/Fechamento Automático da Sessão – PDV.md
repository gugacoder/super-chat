# Fechamento Automático da Sessão – PDV

O **PDV (Ponto de Venda)** é o sistema utilizado nos caixas para registrar as vendas, emitir cupons fiscais e controlar as operações do dia a dia. Ele é o coração do atendimento, pois garante que cada transação seja registrada de forma correta e segura.
O sistema permite configurar o **fechamento automático da sessão do PDV** à meia-noite, garantindo que o **movimento diário seja encerrado corretamente**, sem interromper operações em andamento. Essa funcionalidade agiliza o processo de fechamento, mantendo a **rastreabilidade** e a **continuidade do atendimento**.
Todo o processo é **automático**, mas, em alguns casos, pode ser necessária a intervenção do operador ou fiscal para autenticação com credenciais.

## Pré-Requisitos


- O sistema deve estar com **sessão aberta**.
    
- Não pode haver **cupom ou operação em andamento** no momento da virada da meia-noite.
    
- O parâmetro **“Fechar e iniciar movimento diário automaticamente à meia-noite”** deve estar configurado como **true** no Concentrador:
    
    - Cadastros ➔ Ponto de Venda ➔ Perfil de Ponto de Venda ➔ Caixa.
    
- Versão Mercadologic 15.2.0

- Versão CentralMercadologic 15.2.0


## Configuração do Fechamento Automático

Para habilitar a funcionalidade, configure o **perfil do fechamento automático** no Concentrador:

`Cadastros ➔ Ponto de Venda ➔ Perfil de ponto de venda ➔ Caixa ➔ Fechar e iniciar movimento diário automaticamente à meia-noite = true`

- Caso o parâmetro esteja **falso**, o sistema mantém o fluxo atual, obrigando o **fechamento manual** da sessão na virada do dia.
    
- Caso esteja **verdadeiro**, o sistema verifica se alguma venda está em andamento:
    
    - Se houver venda em andamento, **não interrompe o fluxo**; o fechamento será realizado **após a conclusão da venda**.
        
    - Se não houver operação em andamento, o sistema exibe a mensagem **“Fechamento diário”** e realiza o fechamento automaticamente.
        
Observação: O sistema só reinicia o movimento diário à meia-noite se a configuração estiver marcada como **true** e a sessão estiver **aberta**. Caso um cupom esteja aberto ou qualquer outra operação esteja em andamento, o sistema aguardará a conclusão antes de reiniciar o movimento.

## Como Funciona o Fechamento Automático

À meia-noite, o sistema realiza uma verificação para confirmar se a opção de **fechamento automático** está habilitada.
Quando essa configuração está ativa e todos os pré-requisitos foram atendidos, o processo acontece de forma automática:

- A sessão atual é encerrada.
    
- Um novo movimento diário é iniciado imediatamente.
    

Se, no momento da virada, houver um cupom em aberto ou alguma operação em andamento, o sistema não interrompe a atividade. Ele aguarda a conclusão para, então, finalizar a sessão e iniciar o novo movimento.
Em alguns casos, pode ser necessária a **intervenção de um operador ou fiscal**, que deverá inserir suas credenciais para validar o procedimento.


## Fluxo do Processo

### Ações Automáticas do Sistema

- **Verificação de operação em andamento:** O sistema checa se há venda aberta ou outra operação antes de iniciar o fechamento automático.   
    
- **Fechamento da sessão:** O sistema encerra a sessão **sem solicitar conferência de dinheiro, sangria ou suprimento**, enviando o **movimento diretamente para o Concentrador**.   
      
- **Reinício do movimento:** O movimento diário é reiniciado automaticamente à meia-noite **somente se a configuração estiver marcada como true**.       
    
- O sistema aguarda o término de qualquer operação em andamento antes de reiniciar o movimento.       

- **Intervenção do operador/fiscal (se necessário):** Embora o processo seja automático, o sistema poderá solicitar **credenciais** do operador ou fiscal para prosseguir.
---

