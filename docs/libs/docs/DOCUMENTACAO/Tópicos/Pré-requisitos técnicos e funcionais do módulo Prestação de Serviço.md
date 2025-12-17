# Pré-requisitos técnicos e funcionais do módulo Prestação de Serviço

Para garantir o correto funcionamento do módulo **Prestação de Serviço**, é essencial que determinadas condições técnicas e funcionais estejam atendidas. Esses pré-requisitos asseguram que o sistema opere de forma eficiente, segura e consistente, evitando falhas no registro de orçamentos, ordens de serviço (OS) e emissão de **NFSe**
## Pré-Requisitos Técnicos

Os pré-requisitos técnicos envolvem a **configuração do ambiente** e a atualização adequada dos componentes do sistema:

- **Configuração do Ambiente**: Preparação técnica do sistema para execução da rotina.
    
- **Atualização do executável**: A aplicação deve estar devidamente atualizada para evitar incompatibilidades.
    
- **Scripts necessários**: Devem estar atualizados, incluindo:
    
    - `vw_ft_nfe_servico_infrps`
        
    - `SP_FT_GERA_RETENCOES_IMPOSTOS_SAIDA`
        
- **Parâmetro 4780**: Deve estar configurado como **Sim**, garantindo que funcionalidades essenciais sejam ativadas.
    

### Ajustes nos Formulários

- Apenas o formulário **Orçamento Modelo 2** deve estar visível no menu.
    
- O formulário de **Ordem de Serviço** deve permanecer oculto no menu, sendo acessado exclusivamente através da tela de Orçamento.
    
- A configuração pode ser validada em:
    
    - `Director > Suprimentos > Compras > Ambiente > Acessibilidade de Menus – Id: 1432`
        

## Pré-Requisitos Funcionais

Os pré-requisitos funcionais asseguram que os usuários possuam **autorizações e conhecimentos adequados** para operar o módulo:

- **Permissões de acesso**: O usuário deve possuir permissão para os módulos **Orçamento**, **OS** e **NFSe**.
    
- **Cadastro atualizado**: Cliente e veículo devem estar corretamente cadastrados.
    
- **Conhecimento prévio**: É necessário familiaridade com a interface **Pedido de Venda Id: 920**.
    

Esses pré-requisitos, quando atendidos, garantem que o módulo seja utilizado de forma eficiente, segura e alinhada às normas operacionais da empresa, promovendo confiabilidade em todos os processos de prestação de serviços.