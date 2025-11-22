---
entity: push_subscriptions
type:
  - entity
  - entidade
table_name: push_subscriptions
related_to:
  - users
domain: notificacao
tags:
  - notificacao
  - push
  - webpush
  - pwa
  - subscricao
  - laravel
created_at: 2025-11-17
modified_at: 2025-11-21
---

# Table push_subscriptions

## Descrição Semântica

- PSU-DS-001: A tabela push_subscriptions é responsável por armazenar inscrições de notificações push para navegadores e dispositivos
- PSU-DS-002: A tabela push_subscriptions possui chave primária auto-incremental representada pelo campo id
- PSU-DS-003: A tabela push_subscriptions armazena dados sobre endpoints de push, chaves públicas, tokens de autenticação e codificação
- PSU-DS-004: A tabela push_subscriptions possui controles de auditoria via campos created_at e updated_at
- PSU-DS-005: A tabela push_subscriptions garante unicidade através do campo id e constraint unique em endpoint
- PSU-DS-006: A tabela push_subscriptions implementa padrão polimórfico através de subscribable_type e subscribable_id
- PSU-DS-007: A tabela push_subscriptions é utilizada para implementação de notificações push web (Web Push API)
- PSU-DS-008: A tabela push_subscriptions suporta Progressive Web App (PWA) através de service workers
- PSU-DS-009: A tabela push_subscriptions garante que cada endpoint seja registrado apenas uma vez através de constraint unique

## Sinônimos

- PSU-SN-001: A tabela push_subscriptions é sinônimo de: inscrição push, inscrições push, subscriptions web push, registros de notificações, assinaturas de push
- PSU-SN-002: O campo endpoint é sinônimo de: URL de push, destino da notificação, endereço do service worker
- PSU-SN-003: O campo public_key é sinônimo de: chave pública VAPID, p256dh, chave de criptografia
- PSU-SN-004: O campo auth_token é sinônimo de: token de autenticação, auth secret, chave de autenticação
- PSU-SN-005: O campo subscribable_type é sinônimo de: tipo de entidade, modelo inscrito, classe do subscriber
- PSU-SN-006: O campo subscribable_id é sinônimo de: ID da entidade, identificador do inscrito, referência do subscriber

## Campos

### Identificação (CP-ID)

- PSU-CP-ID-001: O campo id da tabela push_subscriptions é do tipo bigint unsigned, chave primária auto-incremental, obrigatório, que identifica unicamente cada inscrição push
- PSU-CP-ID-002: O campo subscribable_type da tabela push_subscriptions é do tipo varchar(191), obrigatório com índice, que define o tipo de entidade inscrita (modelo polimórfico)
- PSU-CP-ID-003: O campo subscribable_id da tabela push_subscriptions é do tipo char(36) UUID, obrigatório, que identifica a entidade específica inscrita

### Push Notification (CP-PN)

- PSU-CP-PN-001: O campo endpoint da tabela push_subscriptions é do tipo varchar(500), obrigatório com constraint unique, que armazena a URL do endpoint de push fornecida pelo navegador
- PSU-CP-PN-002: O campo public_key da tabela push_subscriptions é do tipo varchar(191), opcional, que armazena a chave pública p256dh para criptografia de mensagens
- PSU-CP-PN-003: O campo auth_token da tabela push_subscriptions é do tipo varchar(191), opcional, que armazena o token de autenticação para validação de origem
- PSU-CP-PN-004: O campo content_encoding da tabela push_subscriptions é do tipo varchar(191), opcional, que define o tipo de codificação de conteúdo suportado

### Sistema (CP-SY)

- PSU-CP-SY-001: O campo created_at da tabela push_subscriptions é do tipo timestamp, opcional, que registra a data e hora de criação da inscrição
- PSU-CP-SY-002: O campo updated_at da tabela push_subscriptions é do tipo timestamp, opcional, que registra a data e hora da última atualização

## Relacionamentos

- PSU-RL-001: A tabela push_subscriptions implementa relacionamento polimórfico através de subscribable_type e subscribable_id
- PSU-RL-002: A tabela push_subscriptions tipicamente se relaciona com users, mas pode se relacionar com outros modelos através do padrão polimórfico
- PSU-RL-003: A tabela push_subscriptions possui índice em subscribable_type para otimizar consultas polimórficas
- PSU-RL-004: A tabela push_subscriptions não possui chaves estrangeiras explícitas devido ao padrão polimórfico

## Valores possíveis

- PSU-VP-001: O campo subscribable_type da tabela push_subscriptions pode conter valores como: 'App\\Models\\User', 'App\\Models\\Admin', etc
- PSU-VP-002: O campo endpoint da tabela push_subscriptions contém URLs de push fornecidas por navegadores (ex: https://fcm.googleapis.com/...)
- PSU-VP-003: O campo content_encoding da tabela push_subscriptions pode ter valores como: 'aesgcm', 'aes128gcm'
- PSU-VP-004: O campo endpoint da tabela push_subscriptions deve ser único para evitar duplicação de inscrições
- PSU-VP-005: Os campos public_key e auth_token da tabela push_subscriptions contêm strings codificadas em base64

## Regras de Negócio

- PSU-RN-001: A tabela push_subscriptions implementa constraint unique em endpoint para garantir que cada endpoint seja registrado apenas uma vez
- PSU-RN-002: Registros da tabela push_subscriptions são criados quando um usuário autoriza notificações push no navegador
- PSU-RN-003: A tabela push_subscriptions utiliza padrão polimórfico permitindo múltiplos tipos de entidades se inscreverem para notificações
- PSU-RN-004: A tabela push_subscriptions armazena credenciais necessárias para envio seguro de notificações através da Web Push API
- PSU-RN-005: A tabela push_subscriptions suporta Progressive Web Apps (PWA) permitindo notificações mesmo quando o app está fechado
- PSU-RN-006: A tabela push_subscriptions pode ter registros automaticamente removidos quando endpoints expiram ou são revogados
- PSU-RN-007: A tabela push_subscriptions é essencial para engajamento de usuários através de notificações em tempo real
- PSU-RN-008: A tabela push_subscriptions utiliza padrão VAPID (Voluntary Application Server Identification) para autenticação
- PSU-RN-009: A tabela push_subscriptions permite que usuários recebam notificações em múltiplos dispositivos/navegadores
- PSU-RN-010: A tabela push_subscriptions é parte da infraestrutura de notificações do Laravel e pode integrar com pacotes como laravel-notification-channels/webpush
