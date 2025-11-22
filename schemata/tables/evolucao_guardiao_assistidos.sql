---
entity: evolucao_guardiao_assistidos
type: entity
table_name: evolucao_guardiao_assistidos
related_to:
  - assistidos
  - users
  - unidades
domain: pessoas
tags:
  - assistido
  - paciente
  - beneficiario
  - evolucao
  - registro
  - acompanhamento
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: evolucao_guardiao_assistidos
-- Banco: cia_beta
-- Total de registros: 1068
-- Exportado em: 2025-10-22T22:11:26.122Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `evolucao_guardiao_assistidos` (
    `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `assistido_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `guardiao_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `descricao` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
    `relatorio_enviado` tinyint NOT NULL DEFAULT '0',
    `tenant_id` bigint unsigned NOT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    KEY `evolucao_guardiao_assistidos_assistido_id_foreign` (`assistido_id`),
    KEY `evolucao_guardiao_assistidos_tenant_id_foreign` (`tenant_id`),
    KEY `evolucao_guardiao_assistidos_guardiao_id_foreign` (`guardiao_id`),
    CONSTRAINT `evolucao_guardiao_assistidos_assistido_id_foreign` FOREIGN KEY (`assistido_id`) REFERENCES `assistidos` (`id`) ON DELETE CASCADE,
    CONSTRAINT `evolucao_guardiao_assistidos_guardiao_id_foreign` FOREIGN KEY (`guardiao_id`) REFERENCES `users` (`id`),
    CONSTRAINT `evolucao_guardiao_assistidos_tenant_id_foreign` FOREIGN KEY (`tenant_id`) REFERENCES `unidades` (`id`)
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

-- guardiao_id
--   Tipo: char(36)
--   Nulo: NO
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- descricao
--   Tipo: text
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- relatorio_enviado
--   Tipo: tinyint
--   Nulo: NO
--   Chave: N/A
--   Padrão: 0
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