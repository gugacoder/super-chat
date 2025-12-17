# Rendição – Troca Rápida de Operador


A funcionalidade de **Troca Rápida de Operador** permite realizar a **substituição de um operador sem encerrar a sessão atual**, mantendo o movimento em andamento. Esse recurso agiliza o processo de troca, garantindo que o novo operador possa iniciar suas atividades imediatamente, sem interrupções no fluxo de vendas.

Todo o processo é **automático**, incluindo:

- Sangria do valor em dinheiro da gaveta.
    
- Fechamento da sessão do operador atual.
    
- Autenticação do novo operador.
    
- Suprimento com o mesmo valor da sangria.
    
- Abertura da nova sessão.

Além disso, o sistema **envia o movimento do operador anterior em paralelo**, garantindo maior velocidade no processamento, e **registra log detalhado** para rastreabilidade

## Pré-requisito: 

Para realizar a **Troca Rápida de Sessão de Operador**, o operador deve ter **permissão liberada no sistema**.  
Se não tiver, será exibida uma tela para que o **fiscal confirme a operação** antes de continuar.

Versão Mercadologic: 15.2.0;
Versão CentralMercadologic: 15.2.0.
## Configuração Necessária no Concentrador

Para habilitar a funcionalidade, configure o **papel de fiscal** no Concentrador:  
"Cadastros ➔ Usuário ➔ Papel ➔ Troca Rápida de Operador"`
![[Figura 1 - Troca rapida de operador.jpg]]
Figura 1 – Troca rápida de operador

Essa configuração garante que apenas usuários autorizados possam realizar a troca rápida, mantendo a **segurança** e a **rastreabilidade** da operação.

## Como Funciona a Troca Rápida de Operador

Para realizar a troca rápida, o operador deve acessar o menu Caixa pressionando a tecla **F2** , em seguida selecionar a opção **Fechamento** e depois **Troca Rápida**. A partir desse momento, o sistema executa automaticamente uma série de ações que garantem a continuidade do movimento, a segurança do processo e a rastreabilidade das operações.

## Fluxo do Processo

### **Ações do Usuário**

1. Acessar **Menu Caixa (F2)**.
    
2. Selecionar **Fechamento**.
    
3. Escolher **Troca Rápida de Operador**.
    
4. Caso solicitado, inserir login e senha do novo operador.
    

### **Ações Automáticas do Sistema**

- **Verificação de permissão:** Se o operador **possuir permissão**, o sistema prossegue automaticamente com a troca de operador. Caso **não possua**, será exibida uma solicitação para que o **fiscal confirme a operação** antes de continuar.
    
- Sangria: O sistema **encerra a sessão do operador atual** e realiza automaticamente a **sangria do valor em dinheiro** presente na gaveta. Em seguida, efetua um **suprimento automático no mesmo valor**, garantindo que a gaveta inicie a nova sessão com o saldo correto. O processo inclui **autenticação do novo operador**, **abertura automática da nova sessão**, **registro no log para rastreabilidade** e **disponibilização imediata para vendas**, sem interrupção no atendimento.
    
-  **Fechamento da sessão atual:** O sistema **encerra a sessão do operador atual** e, em seguida, **realiza automaticamente a sangria** do valor em dinheiro presente na gaveta.
    
- **Autenticação do novo operador:**O sistema **solicita o login e a senha do novo operador**, garantindo que apenas usuários autorizados assumam a nova sessão.
    
-  **Suprimento automático:**O sistema **realiza automaticamente um suprimento** no mesmo valor da sangria efetuada, garantindo que a gaveta inicie a nova sessão com o saldo correto.
    
-  **Abertura da nova sessão:** O sistema **cria automaticamente a nova sessão** do operador e **envia, em paralelo, o movimento do operador anterior**, agilizando o processo e evitando interrupções no fluxo de trabalho.
    
-  **Registro no log:**O sistema **registra no log** a data, a hora, o operador atual e o novo operador, garantindo **rastreabilidade e controle** da operação.
    
-  **Disponibilização imediata:**O **novo operador** já pode **iniciar vendas imediatamente**, sem qualquer **interrupção no fluxo** de atendimento.
    
