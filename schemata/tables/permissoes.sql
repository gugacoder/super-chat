---
entity: permissoes
type: entity
table_name: permissoes
related_to:
  - unidades
domain: sistema
tags:
  - permissoes
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: permissoes
-- Banco: cia_beta
-- Total de registros: 0
-- Exportado em: 2025-10-22T22:12:15.667Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `permissoes` (
    `id` int NOT NULL AUTO_INCREMENT,
    `tenant_id` bigint unsigned DEFAULT NULL,
    `descricao` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `permissoes` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    KEY `permissoes_tenant_id_foreign` (`tenant_id`),
    CONSTRAINT `permissoes_tenant_id_foreign` FOREIGN KEY (`tenant_id`) REFERENCES `unidades` (`id`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- ============================================
-- Informações das colunas
-- ============================================
-- id
--   Tipo: int
--   Nulo: NO
--   Chave: PRI
--   Padrão: NULL
--   Extra: auto_increment
--   Comentário: N/A

-- tenant_id
--   Tipo: bigint unsigned
--   Nulo: YES
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- descricao
--   Tipo: varchar(60)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- permissoes
--   Tipo: text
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