---
entity: prescricao_enfermagems
type: entity
table_name: prescricao_enfermagems
related_to:
  - assistidos
  - unidades
domain: sistema
tags:
  - prescricao-enfermagems
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: prescricao_enfermagems
-- Banco: cia_beta
-- Total de registros: 76
-- Exportado em: 2025-10-22T22:12:22.163Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `prescricao_enfermagems` (
    `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `assistido_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `tipo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `horario` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `frequencia` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `observacao` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
    `tenant_id` bigint unsigned NOT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    KEY `prescricao_enfermagems_tenant_id_foreign` (`tenant_id`),
    KEY `prescricao_enfermagems_assistido_id_foreign` (`assistido_id`),
    CONSTRAINT `prescricao_enfermagems_assistido_id_foreign` FOREIGN KEY (`assistido_id`) REFERENCES `assistidos` (`id`) ON DELETE CASCADE,
    CONSTRAINT `prescricao_enfermagems_tenant_id_foreign` FOREIGN KEY (`tenant_id`) REFERENCES `unidades` (`id`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- ============================================
-- Informações das colunas
-- ============================================
-- id
--   Tipo: char(36)
--   Nulo: NO
--   Chave: PRI
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- assistido_id
--   Tipo: char(36)
--   Nulo: NO
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- tipo
--   Tipo: varchar(100)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- horario
--   Tipo: varchar(30)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- frequencia
--   Tipo: varchar(50)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- observacao
--   Tipo: text
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- tenant_id
--   Tipo: bigint unsigned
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