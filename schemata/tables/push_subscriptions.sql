---
entity: push_subscriptions
type: entity
table_name: push_subscriptions
related_to: []
domain: sistema
tags:
  - push-subscriptions
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: push_subscriptions
-- Banco: cia_beta
-- Total de registros: 569
-- Exportado em: 2025-10-22T22:12:36.322Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `push_subscriptions` (
    `id` bigint unsigned NOT NULL AUTO_INCREMENT,
    `subscribable_type` varchar(191) CHARACTER SET utf8mb3 COLLATE utf8mb3_unicode_ci NOT NULL,
    `endpoint` varchar(500) CHARACTER SET utf8mb3 COLLATE utf8mb3_unicode_ci NOT NULL,
    `public_key` varchar(191) CHARACTER SET utf8mb3 COLLATE utf8mb3_unicode_ci DEFAULT NULL,
    `auth_token` varchar(191) CHARACTER SET utf8mb3 COLLATE utf8mb3_unicode_ci DEFAULT NULL,
    `content_encoding` varchar(191) CHARACTER SET utf8mb3 COLLATE utf8mb3_unicode_ci DEFAULT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    `subscribable_id` char(36) CHARACTER SET utf8mb3 COLLATE utf8mb3_unicode_ci NOT NULL,
    PRIMARY KEY (`id`),
    UNIQUE KEY `push_subscriptions_endpoint_unique` (`endpoint`),
    KEY `push_subscriptions_subscribable_type_subscribable_id_index` (`subscribable_type`)
) ENGINE = InnoDB AUTO_INCREMENT = 960 DEFAULT CHARSET = utf8mb3 COLLATE = utf8mb3_unicode_ci;

-- ============================================
-- Informações das colunas
-- ============================================
-- id
--   Tipo: bigint unsigned
--   Nulo: NO
--   Chave: PRI
--   Padrão: NULL
--   Extra: auto_increment
--   Comentário: N/A

-- subscribable_type
--   Tipo: varchar(191)
--   Nulo: NO
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- endpoint
--   Tipo: varchar(500)
--   Nulo: NO
--   Chave: UNI
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- public_key
--   Tipo: varchar(191)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- auth_token
--   Tipo: varchar(191)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- content_encoding
--   Tipo: varchar(191)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- created_at
--   Tipo: timestamp
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- updated_at
--   Tipo: timestamp
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- subscribable_id
--   Tipo: char(36)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A