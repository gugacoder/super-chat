---
entity: config_contatos_boas_vindas
type: entity
table_name: config_contatos_boas_vindas
related_to:
  - unidades
domain: configuracao
tags:
  - configuracao
  - sistema
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: config_contatos_boas_vindas
-- Banco: cia_beta
-- Total de registros: 8
-- Exportado em: 2025-10-22T22:10:46.997Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `config_contatos_boas_vindas` (
    `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `tenant_id` bigint unsigned NOT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    `numeroSupervisor` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `nomeSupervisor` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `numeroComercial` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `nomeComercial` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    PRIMARY KEY (`id`),
    KEY `config_contatos_boas_vindas_tenant_id_foreign` (`tenant_id`),
    CONSTRAINT `config_contatos_boas_vindas_tenant_id_foreign` FOREIGN KEY (`tenant_id`) REFERENCES `unidades` (`id`)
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

-- numeroSupervisor
--   Tipo: varchar(191)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- nomeSupervisor
--   Tipo: varchar(191)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- numeroComercial
--   Tipo: varchar(191)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- nomeComercial
--   Tipo: varchar(191)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A