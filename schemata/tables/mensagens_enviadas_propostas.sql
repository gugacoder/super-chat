---
entity: mensagens_enviadas_propostas
type: entity
table_name: mensagens_enviadas_propostas
related_to:
  - propostas
  - unidades
domain: comunicacao
tags:
  - mensagens-enviadas-propostas
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: mensagens_enviadas_propostas
-- Banco: cia_beta
-- Total de registros: 164
-- Exportado em: 2025-10-22T22:12:03.140Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `mensagens_enviadas_propostas` (
    `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `proposta_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `template_key` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `enviado_em` timestamp NOT NULL,
    `tenant_id` bigint unsigned NOT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    UNIQUE KEY `mensagens_enviadas_propostas_proposta_id_template_key_unique` (`proposta_id`, `template_key`),
    KEY `mensagens_enviadas_propostas_tenant_id_foreign` (`tenant_id`),
    KEY `mensagens_enviadas_propostas_proposta_id_template_key_index` (`proposta_id`, `template_key`),
    KEY `mensagens_enviadas_propostas_enviado_em_index` (`enviado_em`),
    CONSTRAINT `mensagens_enviadas_propostas_proposta_id_foreign` FOREIGN KEY (`proposta_id`) REFERENCES `propostas` (`id`) ON DELETE CASCADE,
    CONSTRAINT `mensagens_enviadas_propostas_tenant_id_foreign` FOREIGN KEY (`tenant_id`) REFERENCES `unidades` (`id`)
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

-- proposta_id
--   Tipo: char(36)
--   Nulo: NO
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- template_key
--   Tipo: varchar(191)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- enviado_em
--   Tipo: timestamp
--   Nulo: NO
--   Chave: MUL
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