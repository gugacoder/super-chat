---
entity: contas_dre
type: entity
table_name: contas_dre
related_to:
  - contas_gerenciais
  - subgrupos_dre
  - unidades
domain: financeiro
tags:
  - contas-dre
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: contas_dre
-- Banco: cia_beta
-- Total de registros: 459
-- Exportado em: 2025-10-22T22:10:58.502Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `contas_dre` (
    `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `visivel` tinyint(1) NOT NULL DEFAULT '1',
    `subgrupo_dre_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `conta_gerencial_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `tenant_id` bigint unsigned NOT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    KEY `contas_dre_subgrupo_dre_id_foreign` (`subgrupo_dre_id`),
    KEY `contas_dre_conta_gerencial_id_foreign` (`conta_gerencial_id`),
    KEY `contas_dre_tenant_id_foreign` (`tenant_id`),
    CONSTRAINT `contas_dre_conta_gerencial_id_foreign` FOREIGN KEY (`conta_gerencial_id`) REFERENCES `contas_gerenciais` (`id`),
    CONSTRAINT `contas_dre_subgrupo_dre_id_foreign` FOREIGN KEY (`subgrupo_dre_id`) REFERENCES `subgrupos_dre` (`id`),
    CONSTRAINT `contas_dre_tenant_id_foreign` FOREIGN KEY (`tenant_id`) REFERENCES `unidades` (`id`)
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

-- visivel
--   Tipo: tinyint(1)
--   Nulo: NO
--   Chave: N/A
--   Padrão: 1
--   Extra: N/A
--   Comentário: N/A

-- subgrupo_dre_id
--   Tipo: char(36)
--   Nulo: NO
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- conta_gerencial_id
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