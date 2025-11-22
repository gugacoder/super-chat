---
entity: unidades_users
type: entity
table_name: unidades_users
related_to:
  - unidades
  - users
domain: pessoas
tags:
  - unidades-users
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: unidades_users
-- Banco: cia_beta
-- Total de registros: 1178
-- Exportado em: 2025-10-22T22:13:00.474Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `unidades_users` (
    `id` bigint unsigned NOT NULL AUTO_INCREMENT,
    `tenant_id` bigint unsigned NOT NULL,
    `user_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    KEY `unidades_users_tenant_id_foreign` (`tenant_id`),
    KEY `unidades_users_user_id_foreign` (`user_id`),
    CONSTRAINT `unidades_users_tenant_id_foreign` FOREIGN KEY (`tenant_id`) REFERENCES `unidades` (`id`),
    CONSTRAINT `unidades_users_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
) ENGINE = InnoDB AUTO_INCREMENT = 1397 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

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

-- tenant_id
--   Tipo: bigint unsigned
--   Nulo: NO
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- user_id
--   Tipo: char(36)
--   Nulo: NO
--   Chave: MUL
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