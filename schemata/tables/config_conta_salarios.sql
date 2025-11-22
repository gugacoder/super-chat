---
entity: config_conta_salarios
type: entity
table_name: config_conta_salarios
related_to: []
domain: configuracao
tags:
  - configuracao
  - sistema
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: config_conta_salarios
-- Banco: cia_beta
-- Total de registros: 1
-- Exportado em: 2025-10-22T22:10:45.677Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `config_conta_salarios` (
    `id` char(36) COLLATE utf8mb4_unicode_ci NOT NULL,
    `codigo_conta_guardioes` varchar(8) COLLATE utf8mb4_unicode_ci NOT NULL,
    `codigo_conta_administrativo` varchar(8) COLLATE utf8mb4_unicode_ci NOT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    PRIMARY KEY (`id`)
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

-- codigo_conta_guardioes
--   Tipo: varchar(8)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- codigo_conta_administrativo
--   Tipo: varchar(8)
--   Nulo: NO
--   Chave: N/A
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