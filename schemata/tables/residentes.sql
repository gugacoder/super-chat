---
entity: residentes
type: entity
table_name: residentes
related_to:
  - candidato_contratantes
domain: sistema
tags:
  - residentes
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: residentes
-- Banco: cia_beta
-- Total de registros: 3
-- Exportado em: 2025-10-22T22:12:41.475Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `residentes` (
    `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `nome` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `idade` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `candidato_contratante_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    KEY `residentes_candidato_contratante_id_foreign` (`candidato_contratante_id`),
    CONSTRAINT `residentes_candidato_contratante_id_foreign` FOREIGN KEY (`candidato_contratante_id`) REFERENCES `candidato_contratantes` (`id`)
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

-- nome
--   Tipo: varchar(100)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- idade
--   Tipo: varchar(20)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- candidato_contratante_id
--   Tipo: char(36)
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