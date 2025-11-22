---
entity: fornecedores_unidades
type: entity
table_name: fornecedores_unidades
related_to:
  - fornecedores
  - unidades
domain: financeiro
tags:
  - fornecedores-unidades
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: fornecedores_unidades
-- Banco: cia_beta
-- Total de registros: 1365
-- Exportado em: 2025-10-22T22:11:39.658Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `fornecedores_unidades` (
    `id` bigint unsigned NOT NULL AUTO_INCREMENT,
    `fornecedor_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `tenant_id` bigint unsigned NOT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    KEY `fornecedores_unidades_fornecedor_id_foreign` (`fornecedor_id`),
    KEY `fornecedores_unidades_tenant_id_foreign` (`tenant_id`),
    CONSTRAINT `fornecedores_unidades_fornecedor_id_foreign` FOREIGN KEY (`fornecedor_id`) REFERENCES `fornecedores` (`id`) ON DELETE CASCADE,
    CONSTRAINT `fornecedores_unidades_tenant_id_foreign` FOREIGN KEY (`tenant_id`) REFERENCES `unidades` (`id`) ON DELETE CASCADE
) ENGINE = InnoDB AUTO_INCREMENT = 1396 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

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

-- fornecedor_id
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