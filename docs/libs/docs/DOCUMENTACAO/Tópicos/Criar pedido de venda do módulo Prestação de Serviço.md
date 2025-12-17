# Criar pedido de venda do módulo Prestação de Serviço

A rotina **Criar Pedido de Venda** formaliza a revenda vinculada ao orçamento, garantindo que todos os itens de venda sejam registrados corretamente antes da geração da **Ordem de Serviço (OS)**. Essa etapa assegura rastreabilidade, consistência e conformidade com o fluxo da empresa.

---

## Orçamento (Prestação de Serviço) e Geração de Pedido de Venda

O processo de criação de orçamento no módulo **Prestação de Serviço** é essencial para registrar formalmente as solicitações de serviço, garantindo rastreabilidade, consistência e praticidade no acompanhamento de cada etapa.

## Pré-requisitos
- Operador **precisa ter conhecimento prévio da interface Pedido de Venda – Id: 920**.
- Permissões de acesso aos módulos envolvidos.

## Passo a Passo para criar um Orçamento

### 1. Acesso ao Sistema
Para iniciar o registro de um orçamento no módulo **Prestação de Serviço**, o primeiro passo é acessar corretamente o sistema Director. Comece realizando o **login** utilizando suas credenciais de usuário, garantindo que você tenha permissão para acessar os módulos de orçamento e OS.
Em seguida, navegue pelo menu principal até `Movimentações > Orçamento Modelo 2`, localizando a opção que permite iniciar a criação de um novo orçamento. Ao selecionar esta opção, abra o formulário **Cadastro de Orçamento – Id: 4835**, que será utilizado para inserir todas as informações necessárias, desde dados do cliente e veículo até a inclusão de itens de serviço ou revenda.
Seguindo essa sequência, você garante que o orçamento seja registrado corretamente e que todos os dados estejam prontos para as etapas seguintes do fluxo operacional.

### 2. Preenchimento das Informações Principais
Após acessar o formulário de cadastro do orçamento, o próximo passo é informar os dados principais que identificam o cliente e o veículo atendido.
Comece selecionando o **cliente** correspondente à solicitação de serviço. Ao realizar essa escolha, o sistema automaticamente preencherá os campos de **Plano de Pagamento** e **Tabela de Preços** previamente configurados no cadastro do cliente, garantindo que os valores e condições comerciais estejam corretos sem necessidade de ajustes manuais.
Em seguida, escolha o **veículo** que será atendido. É importante que o veículo já esteja cadastrado no sistema, acessível em `Logística > Frota > Cadastro > Veículo`. A seleção correta do veículo assegura que o orçamento seja vinculado à frota correta e que todas as etapas de serviço ou manutenção possam ser monitoradas de forma organizada.
Com essas informações preenchidas, o orçamento já está preparado para a inclusão de itens de serviço ou revenda, permitindo prosseguir para a etapa seguinte com segurança e consistência.

### 3. Inclusão de Itens
Após preencher as informações do cliente e do veículo, o próximo passo é adicionar os **itens** que compõem o orçamento. Estes itens podem ser **serviços** prestados ou **itens de revenda** que fazem parte da execução do serviço solicitado.
O sistema identifica automaticamente o tipo de cada item com base na configuração realizada no **Item de Estoque**. Para isso, ele utiliza os parâmetros da aba _Tributação_, considerando **Tipo = Serviço**, **Gênero** e **Código do serviço**, garantindo que cada item seja classificado corretamente e evitando inconsistências no orçamento.
É fundamental seguir algumas **regras de consistência** ao incluir os itens:

- **Não é permitido inserir dois serviços diferentes no mesmo orçamento**. Caso seja necessário registrar serviços distintos, crie orçamentos separados para cada um.
    
- **Pelo menos um item de serviço é obrigatório**. Não é permitido registrar apenas itens de venda, garantindo que o orçamento represente efetivamente a prestação do serviço solicitado.
    

Seguindo essas orientações, o orçamento será consistente, permitindo o controle correto das etapas subsequentes, como a criação da Ordem de Serviço ou do Pedido de Venda.

### 4. Ajustes de Valores e Detalhes
Após adicionar os itens ao orçamento, é necessário revisar e ajustar os valores e informações adicionais de cada item para garantir que o registro esteja completo e correto.
Alguns campos são preenchidos automaticamente pelo sistema, como **Embalagem** e **Tipo de Preço**, garantindo consistência com as configurações do cadastro de itens.
Outros campos podem ser ajustados manualmente conforme a necessidade:

- **Quantidade (Qtde)**: informe a quantidade de cada item que será utilizada na execução do serviço.
    
- **Valor Unitário (Vlr. Unitário)**: revise o valor de cada item e faça ajustes se necessário, tanto para serviços quanto para itens de revenda.
    
- **Desconto**: é possível aplicar descontos em percentual (%) ou em valor fixo, conforme a política da empresa.
    
- **Qtde de Horas**: opcional, este campo permite registrar o tempo estimado para execução do serviço, auxiliando no planejamento e no controle de custos.
    
Ao preencher e ajustar esses detalhes, o orçamento estará pronto para ser confirmado, garantindo que todas as informações estejam corretas antes de prosseguir para as próximas etapas do módulo Prestação de Serviço

### 5. Confirmação e Listagem
Após revisar todos os itens e ajustar valores e detalhes, clique em **Confirmar** para salvar o orçamento no sistema. Com isso, o registro estará concluído e pronto para avançar à próxima etapa, que é a geração da **Ordem de Serviço (OS)**.
Em seguida, acesse a aba **Listagem** do formulário de Orçamentos. Nessa tela, é possível consultar todos os registros cadastrados, utilizando filtros e recursos que facilitam o acompanhamento do histórico de orçamentos. Além da consulta, a aba permite realizar ações complementares, como gerar uma **Ordem de Serviço** ou **imprimir o orçamento**. 
Quando o orçamento contém **itens de venda**, o sistema automatiza a etapa de formalização da revenda: ele **abre automaticamente** o formulário **Pedido de Venda – Id: 920** com todos os dados previamente carregados. Essa tela pode ser acessada dentro do fluxo do Orçamento ou diretamente pela ação disponível na aba _Listagem_, garantindo que todos os itens de venda sejam formalmente registrados e vinculados ao orçamento de forma correta e organizada.


---

### 6. Verificação de Itens de Venda
Após a criação do orçamento, é essencial verificar se há **itens de venda** incluídos. Essa verificação define o próximo passo no fluxo operacional.
Caso **não haja itens de venda** no orçamento, não é necessário gerar um **Pedido de Venda**; o processo pode avançar diretamente para a geração da **Ordem de Serviço (OS)**, mantendo o fluxo simplificado para serviços puros.
Se, por outro lado, **existirem itens de venda**, a criação do **Pedido de Venda** torna-se obrigatória. Esse procedimento garante que todas as revendas sejam formalmente registradas e vinculadas ao orçamento, mantendo a rastreabilidade e a consistência das informações antes de prosseguir para a etapa de geração da OS.

---

### 7. Abertura do Pedido de Venda
Quando o orçamento contém **itens de venda**, o próximo passo é formalizar a revenda por meio do **Pedido de Venda**. Esse procedimento garante que todos os produtos ou serviços adicionais ao orçamento sejam devidamente registrados antes da geração da Ordem de Serviço.
Para gerar o Pedido de Venda a partir do orçamento, siga o passo a passo:

- Acesse a aba **Listagem** do orçamento e acione a ação **Fazer Pedido** (ou equivalente disponível no sistema).
    
- O sistema abrirá automaticamente o formulário **Pedido de Venda – Id: 920**, com todos os **dados do orçamento pré-carregados**, evitando retrabalho e garantindo consistência das informações.
    
- Alternativamente, se necessário, o Pedido de Venda também pode ser acessado diretamente pelo menu: `Movimentações > Pedido – Id: 920`, permitindo flexibilidade no fluxo operacional.
    

Essa abordagem assegura que todos os itens de venda estejam formalmente incluídos e prontos para conferência, faturamento e vinculação à Ordem de Serviço subsequente.

### 8. Inclusão e Verificação de Itens
Após abrir o **Pedido de Venda**, é fundamental garantir que todos os itens de venda registrados no orçamento estejam devidamente incluídos no pedido. Esse passo assegura que a revenda seja formalizada corretamente e evita inconsistências no faturamento.
    
- Verifique que todos os **itens de venda do orçamento** constam no Pedido de Venda.
    
- Caso algum item esteja faltando, **retorne ao orçamento original e faça as correções necessárias** antes de prosseguir com a confirmação do pedido.
    
Essa verificação prévia é essencial para manter a integridade dos registros e assegurar que todas as informações estejam consistentes para as etapas seguintes, incluindo conferência, faturamento e vinculação à Ordem de Serviço.

### 9. Ajustes de Quantidade e Valores
Antes de confirmar o Pedido de Venda, é essencial revisar atentamente os detalhes de cada item para garantir que todas as informações estejam corretas e consistentes com o orçamento original.
    
- Verifique a **quantidade**, o **valor unitário** e os **descontos** aplicados a cada item do pedido.
    
- Certifique-se de que todas as alterações respeitam as **regras de consistência** do sistema, bem como os parâmetros configurados no **Item de Estoque**, como tipo, gênero e código do serviço ou produto.
    

Essa revisão garante que o pedido esteja correto e completo, evitando divergências que possam impactar a faturação ou a geração da Ordem de Serviço subsequente.

### 10. Confirmação e Seguimento
Após revisar e validar todos os itens, finalize o processo do Pedido de Venda da seguinte forma:
    
- Clique em **Confirmar** para salvar o **Pedido de Venda**, garantindo que todas as informações inseridas estejam registradas corretamente no sistema.
    
- Após a confirmação, o pedido será encaminhado automaticamente para **Conferência e Faturamento**, seguindo o fluxo padrão definido pela empresa.
    
Este passo assegura que o Pedido de Venda esteja formalmente registrado e pronto para prosseguir para as etapas subsequentes do processo de prestação de serviços, mantendo a rastreabilidade e a integridade das informações no sistema Director.

---

## 11. Consultas e Acompanhamento
O sistema permite pesquisar e validar **Orçamentos** e **Pedidos** diretamente em suas abas **Consulta**, garantindo que os registros estejam corretos antes de prosseguir com as etapas seguintes.
    
- Utilize os filtros disponíveis, como **Período**, **Cliente**, **Status**, **Item** e **Número**, para localizar rapidamente os registros desejados.
    
- A consulta é fundamental para verificar dados antes do faturamento, evitando **duplicidades** ou inconsistências.
    
Este passo assegura que todas as informações estejam corretas e conferidas, reforçando a rastreabilidade e a integridade dos processos dentro do módulo Prestação de Serviço.

---
## Fluxo Resumido 

```mermaid
flowchart TD
  A["Início: Criar Orçamento – (Id:4835)"] --> B[Confirmar Orçamento]
  B --> C[Aba Listagem do Orçamento]
  C --> D{Orçamento tem itens de venda?}
  D -- Não --> OS[Gerar OS diretamente] --> H[Fim]
  D -- Sim --> E[Acionar 'Fazer Pedido' na Listagem]
  E --> F["Abrir Pedido de Venda – (Id: 920) com dados pré-carregados"]
  F --> G[Verificar itens, ajustar quantidades/valores e Confirmar]
  G --> CF[Conferência e Faturamento] --> H[Fim]
```



## Observações Importantes

- **Pré-requisitos**:
    
    - O orçamento deve conter pelo menos um item de venda.
        
    - O usuário deve ter permissão para acessar o módulo **Pedido de Venda**.
        
- **Regras de consistência**:
    
    - Todos os itens de venda do orçamento devem estar incluídos no pedido.
        
    - Alterações no pedido só podem ser realizadas se refletirem no orçamento original.
        
- **Dicas de uso**:
    
    - Sempre confirme a consistência dos dados antes de salvar.
        
    - Utilize a aba **Consulta** para acompanhar pedidos já gerados e evitar duplicidades.