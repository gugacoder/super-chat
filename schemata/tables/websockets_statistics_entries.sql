---
entity: websockets_statistics_entries
type: entity
table_name: websockets_statistics_entries
related_to: []
domain: sistema
tags:
  - websockets-statistics-entries
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: websockets_statistics_entries
-- Banco: cia_beta
-- Total de registros: 0
-- Exportado em: 2025-10-22T22:13:02.983Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `websockets_statistics_entries` (
    `id` int unsigned NOT NULL AUTO_INCREMENT,
    `app_id` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `peak_connections_count` int NOT NULL,
    `websocket_messages_count` int NOT NULL,
    `api_messages_count` int NOT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    PRIMARY KEY (`id`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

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

-- app_id
--   Tipo: varchar(191)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- peak_connections_count
--   Tipo: int
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- websocket_messages_count
--   Tipo: int
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- api_messages_count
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