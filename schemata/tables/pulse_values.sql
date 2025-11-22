---
entity: pulse_values
type: entity
table_name: pulse_values
related_to: []
domain: sistema
tags:
  - pulse-values
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: pulse_values
-- Banco: cia_beta
-- Total de registros: 0
-- Exportado em: 2025-10-22T22:12:35.025Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `pulse_values` (
    `id` bigint unsigned NOT NULL AUTO_INCREMENT,
    `timestamp` int unsigned NOT NULL,
    `type` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `key` mediumtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `key_hash` binary(16) GENERATED ALWAYS AS (unhex(md5(`key`))) VIRTUAL,
    `value` mediumtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    PRIMARY KEY (`id`),
    UNIQUE KEY `pulse_values_type_key_hash_unique` (`type`, `key_hash`),
    KEY `pulse_values_timestamp_index` (`timestamp`),
    KEY `pulse_values_type_index` (`type`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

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

-- timestamp
--   Tipo: int unsigned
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

-- value
--   Tipo: mediumtext
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A