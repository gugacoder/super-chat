---
entity: config_vencimento_extras
type: entity
table_name: config_vencimento_extras
related_to: []
domain: configuracao
tags:
  - configuracao
  - sistema
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: config_vencimento_extras
-- Banco: cia_beta
-- Total de registros: 0
-- Exportado em: 2025-10-22T22:10:53.462Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `config_vencimento_extras` (
    `id` char(36) COLLATE utf8mb4_unicode_ci NOT NULL,
    `periodo_inicial` int NOT NULL,
    `periodo_final` int NOT NULL,
    `dia_vencimento` int NOT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    `deleted_at` timestamp NULL DEFAULT NULL,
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

-- periodo_inicial
--   Tipo: int
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- periodo_final
--   Tipo: int
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- dia_vencimento
--   Tipo: int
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

-- deleted_at
--   Tipo: timestamp
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A