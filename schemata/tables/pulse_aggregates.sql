---
entity: pulse_aggregates
type: entity
table_name: pulse_aggregates
related_to: []
domain: sistema
tags:
  - pulse-aggregates
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: pulse_aggregates
-- Banco: cia_beta
-- Total de registros: 3243
-- Exportado em: 2025-10-22T22:12:32.487Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `pulse_aggregates` (
    `id` bigint unsigned NOT NULL AUTO_INCREMENT,
    `bucket` int unsigned NOT NULL,
    `period` mediumint unsigned NOT NULL,
    `type` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `key` mediumtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `key_hash` binary(16) GENERATED ALWAYS AS (unhex(md5(`key`))) VIRTUAL,
    `aggregate` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `value` decimal(20, 2) NOT NULL,
    `count` int unsigned DEFAULT NULL,
    PRIMARY KEY (`id`),
    UNIQUE KEY `pulse_aggregates_bucket_period_type_aggregate_key_hash_unique` (
        `bucket`,
        `period`,
        `type`,
        `aggregate`,
        `key_hash`
    ),
    KEY `pulse_aggregates_period_bucket_index` (`period`, `bucket`),
    KEY `pulse_aggregates_type_index` (`type`),
    KEY `pulse_aggregates_period_type_aggregate_bucket_index` (
        `period`,
        `type`,
        `aggregate`,
        `bucket`
    )
) ENGINE = InnoDB AUTO_INCREMENT = 40559432 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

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

-- bucket
--   Tipo: int unsigned
--   Nulo: NO
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- period
--   Tipo: mediumint unsigned
--   Nulo: NO
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- type
--   Tipo: varchar(191)
--   Nulo: NO
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- key
--   Tipo: mediumtext
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- key_hash
--   Tipo: binary(16)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: VIRTUAL GENERATED
--   Comentário: N/A

-- aggregate
--   Tipo: varchar(191)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- value
--   Tipo: decimal(20,2)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- count
--   Tipo: int unsigned
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A