
---

# Pré-requisitos Técnicos

Este tópico detalha as **condições técnicas essenciais** para o correto funcionamento e implantação do sistema **Self Checkout**, abrangendo versões mínimas de software, hardware necessário e funcionalidades técnicas fundamentais para uma operação ágil, segura e integrada.

---

## 1. Introdução Técnica

O sistema **Self Checkout** foi desenvolvido para proporcionar autonomia ao cliente durante o processo de compra, garantindo rapidez, segurança e suporte eficiente, inclusive na comunicação com o fiscal sempre que necessário. Para isso, é imprescindível atender a certos pré-requisitos técnicos que asseguram compatibilidade e estabilidade da solução.

---

## 2. Versões e Requisitos de Software

Para que todas as funcionalidades sejam plenamente suportadas, é obrigatório o uso das seguintes versões dos sistemas:

|Sistema|Versão Mínima Requerida|
|---|---|
|Mercadologic|15.2.0|
|CentralMercadologic|15.2.0|

Estas versões garantem que os componentes do Self Checkout funcionem integrados e sem incompatibilidades, evitando falhas no processo.

---

## 3. Requisitos de Hardware

Além do software, o hardware empregado deve atender a especificações técnicas que assegurem uma operação fluida e eficiente:

|Equipamento|Função Principal|Observações|
|---|---|---|
|Terminal PDV|Tela sensível ao toque para interação com o cliente|Deve ser responsivo e de alta precisão|
|Leitor de Código de Barras|Captura rápida e precisa dos códigos de barras|Deve permitir entrada manual alternativa|
|Balança de Conferência|Validação do peso dos produtos|Integrada e sincronizada com o sistema|
|Dispositivos de Notificação|Avisos visuais e sonoros para comunicação com fiscal|Para atendimento imediato ao cliente|
|Terminal POS|Pagamentos via cartão com autenticação fiscal|Exige senha do fiscal para liberações|

Esses equipamentos trabalham em conjunto para garantir a exatidão e agilidade durante toda a experiência de compra.

---

## 4. Funcionalidades Técnicas Essenciais

A seguir, as funcionalidades técnicas indispensáveis que o sistema deve oferecer, alinhando a experiência do consumidor com as exigências fiscais e operacionais.

### 4.1 Início da Compra

- O sistema deve permitir iniciar uma nova compra mediante toque na tela do PDV.
    
- Ao aguardar a interação, deve exibir claramente a mensagem:  
    **"Toque na tela para iniciar a compra"**.
    

### 4.2 Identificação do Cliente

- Disponibilizar campo para entrada do **CPF ou CNPJ** através de teclado numérico na tela.
    
- Realizar validação automática do formato informado para garantir dados corretos.
    

|Requisito|Detalhes|
|---|---|
|Interface|Campo para CPF ou CNPJ|
|Método de entrada|Teclado numérico touchscreen|
|Validação|Formato correto obrigatório (CPF/CNPJ)|

### 4.3 Registro dos Produtos

- Permitir leitura ágil dos códigos de barras via leitor integrado.
    
- Oferecer alternativa de entrada manual caso a leitura falhe.
    
- Validar o peso dos produtos por meio da balança de conferência.
    
- Registrar automaticamente no cupom fiscal a quantidade e o valor unitário.
    
- Disponibilizar botão para o cliente finalizar a compra ao selecionar **"Efetuar Pagamento"**.
    

### 4.4 Pagamento

- Exibir o valor total da compra, já com descontos aplicados.
    
- Permitir seleção entre formas de pagamento: cartão de crédito, débito e Pix.
    
- Possibilitar pagamento parcelado no cartão de crédito, com escolha do número de parcelas.
    
- Exigir autenticação fiscal para pagamentos realizados via terminal POS.
    

|Função|Descrição|
|---|---|
|Exibir valor total|Mostrar o valor final a pagar, incluindo descontos|
|Formas de pagamento aceitas|Cartão crédito, débito, Pix|
|Pagamento parcelado|Disponível para cartão de crédito com seleção de parcelas|
|Autenticação do fiscal|Necessária para pagamento com cartão via POS|

### 4.5 Solicitação de Ajuda

- Incluir botão para que o cliente possa solicitar auxílio do fiscal a qualquer momento.
    
- Acionar notificações sonoras e visuais que alertem o fiscal imediatamente.
    
- Exibir mensagem orientativa para o consumidor aguardar atendimento.
    
- Fiscal confirma atendimento por meio do botão **OK**.
    

### 4.6 Menu Administrativo (Fiscal)

- Acesso mediante autenticação via crachá ou credenciais manuais.
    
- Validação das credenciais para liberar acesso ao menu.
    
- Disponibilizar opções administrativas como:
    
    - Bloquear PDV
        
    - Cancelar cupom
        
    - Reimprimir cupom
        
    - Finalizar movimento diário
        
    - Identificar cliente
        
    - Cancelar item
        
    - Conceder desconto por item
        
    - Voltar venda
        

|Acesso|Descrição|
|---|---|
|Autenticação|Crachá ou credenciais manuais|
|Validação|Confirmação da validade das credenciais|
|Opções do Menu|Funções administrativas essenciais para o fiscal|

---

## 5. Considerações Técnicas Finais

Para garantir o desempenho ideal do sistema, é fundamental que:

- O sistema responda de forma rápida e estável durante todas as interações, evitando atrasos que possam comprometer a experiência do cliente.
    
- Todos os eventos, desde o início até o fim da compra, sejam devidamente registrados para fins de auditoria, suporte e controle interno.
    
- Haja tratamento robusto para erros, especialmente nas leituras dos códigos de barras e na comunicação com dispositivos externos como balança e terminal POS, garantindo assim a continuidade da operação mesmo em situações adversas.
    

