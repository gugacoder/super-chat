---
entity: folha_importacoes
type: entity
table_name: folha_importacoes
related_to:
  - unidades
domain: operacional
tags:
  - folha-importacoes
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: folha_importacoes
-- Banco: cia_beta
-- Total de registros: 0
-- Exportado em: 2025-10-22T22:11:35.977Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `folha_importacoes` (
    `id` char(36) COLLATE utf8mb4_unicode_ci NOT NULL,
    `tenant_id` bigint unsigned NOT NULL,
    `arquivo` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
    `status` enum(
        'pendente',
        'processando',
        'concluido',
        'erro'
    ) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'pendente',
    `total_registros` int unsigned NOT NULL DEFAULT '0',
    `erros` json DEFAULT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    KEY `folha_importacoes_tenant_id_foreign` (`tenant_id`),
    CONSTRAINT `folha_importacoes_tenant_id_foreign` FOREIGN KEY (`tenant_id`) REFERENCES `unidades` (`id`)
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

-- tenant_id
--   Tipo: bigint unsigned
--   Nulo: NO
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- arquivo
--   Tipo: varchar(191)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- status
--   Tipo: enum('pendente','processando','concluido','erro')
--   Nulo: NO
--   Chave: N/A
--   Padrão: pendente
--   Extra: N/A
--   Comentário: N/A

-- total_registros
--   Tipo: int unsigned
--   Nulo: NO
--   Chave: N/A
--   Padrão: 0
--   Extra: N/A
--   Comentário: N/A

-- erros
--   Tipo: json
--   Nulo: YES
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