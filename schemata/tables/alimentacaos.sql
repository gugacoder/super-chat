---
entity: alimentacaos
type: entity
table_name: alimentacaos
related_to:
  - assistidos
  - unidades
domain: saude
tags:
  - nutricao
  - alimentacao
  - registro_diario
  - assistido
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: alimentacaos
-- Banco: cia_beta
-- Total de registros: 44299
-- Exportado em: 2025-10-22T22:10:20.324Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `alimentacaos` (
    `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `assistido_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `aceitou_cafe` tinyint DEFAULT NULL,
    `oque_comeu_cafe` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `teve_engasgo_cafe` tinyint DEFAULT NULL,
    `observacao_cafe` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
    `almocou` tinyint DEFAULT NULL,
    `oque_comeu_almoco` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `teve_engasgo_almoco` tinyint DEFAULT NULL,
    `observacao_almoco` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
    `lanche` tinyint DEFAULT NULL,
    `oque_comeu_lanche` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `teve_engasgo_lanche` tinyint DEFAULT NULL,
    `observacao_lanche` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
    `jantou` tinyint DEFAULT NULL,
    `oque_comeu_janta` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `teve_engasgo_janta` tinyint DEFAULT NULL,
    `observacao_janta` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
    `tenant_id` bigint unsigned NOT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    `guardiao_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `enviado` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '0',
    `aceitou_cafe_noturno` tinyint DEFAULT NULL,
    `oque_comeu_cafe_noturno` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `teve_engasgo_cafe_noturno` tinyint DEFAULT NULL,
    `observacao_cafe_noturno` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
    `failure_counter` int NOT NULL DEFAULT '0',
    PRIMARY KEY (`id`),
    KEY `alimentacaos_tenant_id_foreign` (`tenant_id`),
    KEY `alimentacaos_assistido_id_foreign` (`assistido_id`),
    KEY `alimentacaos_guardiao_id_foreign` (`guardiao_id`),
    CONSTRAINT `alimentacaos_assistido_id_foreign` FOREIGN KEY (`assistido_id`) REFERENCES `assistidos` (`id`) ON DELETE CASCADE,
    CONSTRAINT `alimentacaos_guardiao_id_foreign` FOREIGN KEY (`guardiao_id`) REFERENCES `users` (`id`),
    CONSTRAINT `alimentacaos_tenant_id_foreign` FOREIGN KEY (`tenant_id`) REFERENCES `unidades` (`id`)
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

-- aceitou_cafe
--   Tipo: tinyint
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- oque_comeu_cafe
--   Tipo: varchar(100)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- teve_engasgo_cafe
--   Tipo: tinyint
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- observacao_cafe
--   Tipo: text
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- almocou
--   Tipo: tinyint
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- oque_comeu_almoco
--   Tipo: varchar(100)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- teve_engasgo_almoco
--   Tipo: tinyint
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- observacao_almoco
--   Tipo: text
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- lanche
--   Tipo: tinyint
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- oque_comeu_lanche
--   Tipo: varchar(100)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- teve_engasgo_lanche
--   Tipo: tinyint
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- observacao_lanche
--   Tipo: text
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- jantou
--   Tipo: tinyint
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- oque_comeu_janta
--   Tipo: varchar(100)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- teve_engasgo_janta
--   Tipo: tinyint
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- observacao_janta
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

-- aceitou_cafe_noturno
--   Tipo: tinyint
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- oque_comeu_cafe_noturno
--   Tipo: varchar(100)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- teve_engasgo_cafe_noturno
--   Tipo: tinyint
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- observacao_cafe_noturno
--   Tipo: text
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