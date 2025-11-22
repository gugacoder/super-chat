---
entity: rotinas
type: entity
table_name: rotinas
related_to:
  - assistidos
  - users
  - unidades
domain: sistema
tags:
  - rotinas
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: rotinas
-- Banco: cia_beta
-- Total de registros: 63192
-- Exportado em: 2025-10-22T22:12:42.802Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `rotinas` (
    `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `assistido_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `dormiu_as` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `acordou_as` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `recebeu_visita` tinyint DEFAULT NULL,
    `qual_visita` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `saiu_casa` tinyint DEFAULT NULL,
    `onde` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `humor` tinyint DEFAULT NULL,
    `fez_terapia` tinyint DEFAULT NULL,
    `intercorrencia` tinyint DEFAULT NULL,
    `qual_intercorrencia` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
    `tenant_id` bigint unsigned NOT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    `guardiao_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `enviado` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '0',
    `saiu_noite_as` varchar(5) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `acordou_noite` tinyint DEFAULT NULL,
    `porque_acordou` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `qualidade_sono` tinyint DEFAULT NULL,
    `estado_assistido` tinyint DEFAULT NULL,
    `failure_counter` int NOT NULL DEFAULT '0',
    PRIMARY KEY (`id`),
    KEY `rotinas_tenant_id_foreign` (`tenant_id`),
    KEY `rotinas_assistido_id_foreign` (`assistido_id`),
    KEY `rotinas_guardiao_id_foreign` (`guardiao_id`),
    CONSTRAINT `rotinas_assistido_id_foreign` FOREIGN KEY (`assistido_id`) REFERENCES `assistidos` (`id`) ON DELETE CASCADE,
    CONSTRAINT `rotinas_guardiao_id_foreign` FOREIGN KEY (`guardiao_id`) REFERENCES `users` (`id`),
    CONSTRAINT `rotinas_tenant_id_foreign` FOREIGN KEY (`tenant_id`) REFERENCES `unidades` (`id`)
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

-- assistido_id
--   Tipo: char(36)
--   Nulo: NO
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- dormiu_as
--   Tipo: varchar(60)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- acordou_as
--   Tipo: varchar(60)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- recebeu_visita
--   Tipo: tinyint
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- qual_visita
--   Tipo: varchar(60)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- saiu_casa
--   Tipo: tinyint
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- onde
--   Tipo: varchar(60)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- humor
--   Tipo: tinyint
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- fez_terapia
--   Tipo: tinyint
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- intercorrencia
--   Tipo: tinyint
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- qual_intercorrencia
--   Tipo: text
--   Nulo: YES
--   Chave: N/A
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

-- guardiao_id
--   Tipo: char(36)
--   Nulo: YES
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- enviado
--   Tipo: char(36)
--   Nulo: NO
--   Chave: N/A
--   Padrão: 0
--   Extra: N/A
--   Comentário: N/A

-- saiu_noite_as
--   Tipo: varchar(5)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- acordou_noite
--   Tipo: tinyint
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- porque_acordou
--   Tipo: varchar(100)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- qualidade_sono
--   Tipo: tinyint
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- estado_assistido
--   Tipo: tinyint
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- failure_counter
--   Tipo: int
--   Nulo: NO
--   Chave: N/A
--   Padrão: 0
--   Extra: N/A
--   Comentário: N/A