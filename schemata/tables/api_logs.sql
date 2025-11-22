---
entity: api_logs
type: entity
table_name: api_logs
related_to: []
domain: sistema
tags:
  - log
  - auditoria
  - api
  - monitoramento
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: api_logs
-- Banco: cia_beta
-- Total de registros: 0
-- Exportado em: 2025-10-22T22:10:22.862Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `api_logs` (
    `id` bigint unsigned NOT NULL AUTO_INCREMENT,
    `ip` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `url` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `method` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `headers` json NOT NULL,
    `body` json NOT NULL,
    `error_message` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
    `error_code` int DEFAULT NULL,
    `timestamp` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    `duration` double DEFAULT NULL,
    PRIMARY KEY (`id`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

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

-- ip
--   Tipo: varchar(191)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- url
--   Tipo: varchar(191)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- method
--   Tipo: varchar(191)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- headers
--   Tipo: json
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- body
--   Tipo: json
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- error_message
--   Tipo: text
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- error_code
--   Tipo: int
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- timestamp
--   Tipo: timestamp
--   Nulo: NO
--   Chave: N/A
--   Padrão: CURRENT_TIMESTAMP
--   Extra: DEFAULT_GENERATED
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

-- duration
--   Tipo: double
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A