---
entity: migrations
type: entity
table_name: migrations
related_to: []
domain: sistema
tags:
  - migrations
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: migrations
-- Banco: cia_beta
-- Total de registros: 374
-- Exportado em: 2025-10-22T22:12:06.868Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `migrations` (
    `id` int unsigned NOT NULL AUTO_INCREMENT,
    `migration` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `batch` int NOT NULL,
    PRIMARY KEY (`id`)
) ENGINE = InnoDB AUTO_INCREMENT = 397 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- ============================================
-- Informações das colunas
-- ============================================
-- id
--   Tipo: int unsigned
--   Nulo: NO
--   Chave: PRI
--   Padrão: NULL
--   Extra: auto_increment
--   Comentário: N/A

-- migration
--   Tipo: varchar(191)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- batch
--   Tipo: int
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A