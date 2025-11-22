---
entity: control_whatsapp
type: entity
table_name: control_whatsapp
related_to:
  - unidades
domain: comunicacao
tags:
  - control-whatsapp
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: control_whatsapp
-- Banco: cia_beta
-- Total de registros: 15
-- Exportado em: 2025-10-22T22:11:08.475Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `control_whatsapp` (
    `instanceName` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `numero` varchar(15) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `jwt` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    `tenant_id` bigint unsigned NOT NULL DEFAULT '1',
    PRIMARY KEY (`instanceName`),
    KEY `control_whatsapp_tenant_id_foreign` (`tenant_id`),
    CONSTRAINT `control_whatsapp_tenant_id_foreign` FOREIGN KEY (`tenant_id`) REFERENCES `unidades` (`id`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- ============================================
-- Informações das colunas
-- ============================================
-- instanceName
--   Tipo: varchar(191)
--   Nulo: NO
--   Chave: PRI
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- numero
--   Tipo: varchar(15)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- jwt
--   Tipo: text
--   Nulo: NO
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
--   Nulo: NO
--   Chave: MUL
--   Padrão: 1
--   Extra: N/A
--   Comentário: N/A