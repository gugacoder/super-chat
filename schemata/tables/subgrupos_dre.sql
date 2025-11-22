---
entity: subgrupos_dre
type: entity
table_name: subgrupos_dre
related_to:
  - grupos_dre
  - unidades
domain: financeiro
tags:
  - subgrupos-dre
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: subgrupos_dre
-- Banco: cia_beta
-- Total de registros: 127
-- Exportado em: 2025-10-22T22:12:47.831Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `subgrupos_dre` (
    `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `descricao` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `codigo` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `tipo_mostragem` enum(
        'soma',
        'subtracao',
        'totalizador'
    ) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `visivel` tinyint(1) NOT NULL DEFAULT '1',
    `grupo_dre_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `tenant_id` bigint unsigned NOT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    KEY `subgrupos_dre_grupo_dre_id_foreign` (`grupo_dre_id`),
    KEY `subgrupos_dre_tenant_id_foreign` (`tenant_id`),
    CONSTRAINT `subgrupos_dre_grupo_dre_id_foreign` FOREIGN KEY (`grupo_dre_id`) REFERENCES `grupos_dre` (`id`),
    CONSTRAINT `subgrupos_dre_tenant_id_foreign` FOREIGN KEY (`tenant_id`) REFERENCES `unidades` (`id`)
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

-- descricao
--   Tipo: varchar(60)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- codigo
--   Tipo: varchar(191)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- tipo_mostragem
--   Tipo: enum('soma','subtracao','totalizador')
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- visivel
--   Tipo: tinyint(1)
--   Nulo: NO
--   Chave: N/A
--   Padrão: 1
--   Extra: N/A
--   Comentário: N/A

-- grupo_dre_id
--   Tipo: char(36)
--   Nulo: NO
--   Chave: MUL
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