---
entity: control_whatsapp
type:
  - entity
  - entidade
table_name: control_whatsapp
related_to:
  - unidades
domain: comunicacao
tags:
  - whatsapp
  - mensageria
  - integracao
  - autenticacao
  - api
created_at: 2025-11-17
modified_at: 2025-11-17
---

# Table control_whatsapp

## Descrição Semântica

- CTW-DS-001: A tabela control_whatsapp é responsável por armazenar configurações de controle e autenticação de instâncias de WhatsApp integradas ao sistema
- CTW-DS-002: A tabela control_whatsapp possui chave primária varchar representada pelo campo instanceName
- CTW-DS-003: A tabela control_whatsapp armazena dados sobre nome da instância, número do WhatsApp associado e token JWT para autenticação na API
- CTW-DS-004: A tabela control_whatsapp possui controles de auditoria via campos created_at e updated_at
- CTW-DS-005: A tabela control_whatsapp garante unicidade através do campo instanceName (chave primária)
- CTW-DS-006: A tabela control_whatsapp suporta multi-tenancy através do campo tenant_id **[MULTI-TENANCY]**
- CTW-DS-007: A tabela control_whatsapp mantém tokens JWT para autenticação em APIs de WhatsApp permitindo integração automatizada
- CTW-DS-008: A tabela control_whatsapp permite múltiplas instâncias de WhatsApp por unidade através de nomes únicos de instância

## Sinônimos

- CTW-SN-001: A tabela control_whatsapp é sinônimo de: controle whatsapp, configurações de WhatsApp, instâncias de mensageria, controle de integração WhatsApp, credenciais WhatsApp
- CTW-SN-002: O campo instanceName da tabela control_whatsapp é sinônimo de: nome da instância, identificador da conexão, ID da sessão WhatsApp
- CTW-SN-003: O campo numero da tabela control_whatsapp é sinônimo de: número WhatsApp, telefone conectado, linha ativa
- CTW-SN-004: O campo jwt da tabela control_whatsapp é sinônimo de: token de autenticação, credencial de API, chave de acesso, bearer token

## Campos

### Identificação (CP-ID)
- CTW-CP-ID-001: O campo instanceName da tabela control_whatsapp é a chave primária do tipo varchar(191) que identifica unicamente cada instância de WhatsApp
- CTW-CP-ID-002: O campo tenant_id da tabela control_whatsapp é chave estrangeira bigint unsigned obrigatória com valor padrão 1 que referencia a unidade em unidades(id)

### Contato (CP-CT)
- CTW-CP-CT-001: O campo numero da tabela control_whatsapp é varchar(15) opcional que armazena o número de telefone WhatsApp conectado à instância

### Outros (CP-OT)
- CTW-CP-OT-001: O campo jwt da tabela control_whatsapp é text obrigatório que armazena o token JWT para autenticação na API de WhatsApp

### Sistema (CP-SY)
- CTW-CP-SY-001: O campo tenant_id da tabela control_whatsapp é a referência à unidade para isolamento multi-tenant com valor padrão 1
- CTW-CP-SY-002: O campo created_at da tabela control_whatsapp é timestamp opcional que registra a data e hora de criação do registro
- CTW-CP-SY-003: O campo updated_at da tabela control_whatsapp é timestamp opcional que registra a data e hora da última atualização do registro

## Relacionamentos

- CTW-RL-001: A tabela control_whatsapp se relaciona com unidades através do campo tenant_id para isolamento multi-tenant
- CTW-RL-002: A tabela control_whatsapp possui índice control_whatsapp_tenant_id_foreign para otimizar consultas por unidade
- CTW-RL-003: A tabela control_whatsapp possui constraint control_whatsapp_tenant_id_foreign com foreign key para unidades(id)

## Valores possíveis

- CTW-VP-001: O campo instanceName da tabela control_whatsapp aceita até 191 caracteres para identificação única da instância como: "unidade1_atendimento", "principal", "vendas_sp"
- CTW-VP-002: O campo numero da tabela control_whatsapp aceita até 15 caracteres para números WhatsApp no formato internacional: "5511987654321"
- CTW-VP-003: O campo jwt da tabela control_whatsapp armazena tokens JWT completos que podem ter centenas de caracteres no formato: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
- CTW-VP-004: O campo tenant_id da tabela control_whatsapp tem valor padrão 1 e pode referenciar qualquer unidade válida

## Regras de Negócio

- CTW-RN-001: A tabela control_whatsapp permite gerenciar múltiplas instâncias de WhatsApp por unidade para diferentes finalidades
- CTW-RN-002: A tabela control_whatsapp armazena tokens JWT necessários para autenticação em APIs de integração com WhatsApp
- CTW-RN-003: A tabela control_whatsapp identifica cada instância de forma única através do campo instanceName
- CTW-RN-004: A tabela control_whatsapp permite associar número de telefone WhatsApp à instância através do campo numero
- CTW-RN-005: A tabela control_whatsapp possui isolamento por unidade através de tenant_id com valor padrão 1
- CTW-RN-007: A tabela control_whatsapp é fundamental para módulo de comunicação via WhatsApp permitindo envio automatizado de mensagens
- CTW-RN-008: A tabela control_whatsapp mantém credenciais atualizadas através do campo updated_at quando tokens são renovados
