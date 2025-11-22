---
entity: centros_de_custos_unidades
type: entity
table_name: centros_de_custos_unidades
related_to: []
domain: financeiro
tags:
  - centros-de-custos-unidades
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: centros_de_custos_unidades
-- Banco: cia_beta
-- Total de registros: 8
-- Exportado em: 2025-10-22T22:10:39.199Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `centros_de_custos_unidades` (
    `id` bigint unsigned NOT NULL AUTO_INCREMENT,
    `centro_de_custo_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `tenant_id` bigint unsigned NOT NULL,
    PRIMARY KEY (`id`)
) ENGINE = InnoDB AUTO_INCREMENT = 9 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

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

-- centro_de_custo_id
--   Tipo: char(36)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- tenant_id
--   Tipo: bigint unsigned
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A