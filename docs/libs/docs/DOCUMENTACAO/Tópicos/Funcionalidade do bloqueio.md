# Funcionalidade do bloqueio

No sistema **Self Checkout**, a funcionalidade de **bloqueio do terminal** tem como principal finalidade **interromper temporariamente o uso do PDV** de maneira segura e controlada. Essa interrupção é necessária em diferentes situações operacionais, como manutenções, pausas no atendimento, além do início e fim da jornada de trabalho.

Esse recurso é exclusivo do perfil **fiscal**, que ao acionar o bloqueio garante que o terminal fique **inacessível para os clientes até que uma nova liberação, também autenticada, seja realizada**. Assim, o sistema assegura que o uso não autorizado seja evitado quando o terminal não estiver em operação.

---

## Quando e por que utilizar o bloqueio

O bloqueio do terminal é indicado em momentos estratégicos, tais como:

- **Antes da abertura da loja**, para impedir que clientes iniciem vendas antes do horário permitido.
    
- **Durante atualizações do sistema ou manutenções técnicas**, protegendo a integridade das operações.
    
- **Em pausas programadas**, como horário de almoço ou troca de turno.
    
- **Em situações de risco ou emergência**, como tentativas de uso inadequado ou comportamentos suspeitos.
    

Nessas ocasiões, o bloqueio atua como medida preventiva e corretiva, protegendo dados, equipamentos e garantindo a segurança do processo.

---

## Como aplicar o bloqueio no sistema

O bloqueio é ativado por meio de um processo simples, mas que assegura o controle e a segurança. Os passos são:

1. Acesse o botão **Menu** do sistema.
    
2. Selecione a opção **“Bloquear”**.
    
3. O sistema solicitará a autenticação do fiscal para autorizar o bloqueio.
    
4. A autenticação pode ser feita de duas formas: por leitura do crachá no leitor do terminal ou pela digitação manual das credenciais (login e senha).
    
5. Após a validação das credenciais, o PDV será bloqueado, ficando inacessível para os clientes até que seja liberado novamente por um fiscal autorizado.
    

---

## Requisitos e cuidados para o bloqueio

- **Acesso restrito**: Apenas fiscais ou profissionais autorizados podem realizar o bloqueio, reforçando a segurança do sistema.
    
- **Terminal sem vendas em andamento**: O sistema só permite o bloqueio quando não houver venda em andamento. Caso um cupom esteja aberto ou pagamento parcial registrado, é necessário concluir ou cancelar a operação antes de bloquear o terminal.
    
- **Registro da ação**: Toda ação de bloqueio é registrada automaticamente nos **logs de eventos**, contendo dados do usuário que bloqueou, data, hora e terminal utilizado. Isso garante rastreabilidade e conformidade com procedimentos internos.
    

---

## Benefícios da funcionalidade

| Benefício                 | Descrição                                                              |
| ------------------------- | ---------------------------------------------------------------------- |
| Prevenção de uso indevido | Impede o acesso do cliente fora do horário ou em momentos críticos.    |
| Apoio à manutenção        | Permite que técnicos realizem ajustes sem interferência dos usuários.  |
| Segurança operacional     | Reduz riscos de fraudes e falhas humanas durante períodos sensíveis.   |
| Controle centralizado     | Garante que apenas profissionais autorizados tenham acesso ao sistema. |