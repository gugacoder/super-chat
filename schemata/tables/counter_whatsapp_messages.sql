---
entity: counter_whatsapp_messages
type: entity
table_name: counter_whatsapp_messages
related_to:
  - unidades
domain: comunicacao
tags:
  - counter-whatsapp-messages
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: counter_whatsapp_messages
-- Banco: cia_beta
-- Total de registros: 2108
-- Exportado em: 2025-10-22T22:11:09.698Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `counter_whatsapp_messages` (
    `id` bigint unsigned NOT NULL AUTO_INCREMENT,
    `counter` int NOT NULL DEFAULT '0',
    `module` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    `tenant_id` bigint unsigned DEFAULT NULL,
    PRIMARY KEY (`id`),
    KEY `counter_whatsapp_messages_tenant_id_foreign` (`tenant_id`),
    CONSTRAINT `counter_whatsapp_messages_tenant_id_foreign` FOREIGN KEY (`tenant_id`) REFERENCES `unidades` (`id`) ON DELETE CASCADE
) ENGINE = InnoDB AUTO_INCREMENT = 2109 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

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

-- counter
--   Tipo: int
--   Nulo: NO
--   Chave: N/A
--   Padrão: 0
--   Extra: N/A
--   Comentário: N/A

-- module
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

-- tenant_id
--   Tipo: bigint unsigned
--   Nulo: YES
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A