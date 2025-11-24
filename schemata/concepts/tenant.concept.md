---
concept: tenant
type: concept
domain: sistema
related_modules:
  - todos
tags:
  - isolamento
  - seguranca
  - multitenancy
created_at: 2025-11-18
modified_at: 2025-11-18
---

# Tenant

O tenant representa o mecanismo fundamental de isolamento e segregação de dados que permite a operação simultânea e segura de múltiplas unidades ou franquias dentro da mesma infraestrutura tecnológica, garantindo que cada organização mantenha completa privacidade, autonomia e controle sobre suas informações sem riscos de vazamento ou acesso indevido. Este conceito implementa-se através de um identificador único (tenant_id) que permeia todas as camadas do sistema, desde o banco de dados até a interface do usuário, criando barreiras lógicas intransponíveis que asseguram que dados de assistidos, contratos, funcionários, operações financeiras e configurações de uma unidade jamais sejam visíveis ou acessíveis por outra, mesmo compartilhando a mesma aplicação e infraestrutura. Através desta arquitetura multi-tenant, o sistema consegue oferecer economias de escala significativas ao permitir que dezenas ou centenas de franquias utilizem a mesma base de código e recursos computacionais, enquanto cada uma mantém a experiência de ter um sistema dedicado e personalizado, com suas próprias configurações, integrações, relatórios e processos operacionais. Consequentemente, o conceito de tenant torna-se o alicerce técnico que viabiliza o modelo de negócio de franquias, permitindo expansão rápida e eficiente sem multiplicação proporcional de custos de infraestrutura, enquanto mantém os mais altos padrões de segurança, conformidade e governança de dados exigidos pelo setor de saúde e cuidados domiciliares.