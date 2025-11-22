---
entity: evolucao_supervisor_assistidos
type: entity
table_name: evolucao_supervisor_assistidos
related_to:
  - assistidos
  - unidades
  - users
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
-- Tabela: evolucao_supervisor_assistidos
-- Banco: cia_beta
-- Total de registros: 2610
-- Exportado em: 2025-10-22T22:11:27.379Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `evolucao_supervisor_assistidos` (
    `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `assistido_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `descricao` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
    `tenant_id` bigint unsigned NOT NULL,
    `user_id` char(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    `relatorio_enviado` tinyint NOT NULL DEFAULT '0',
    PRIMARY KEY (`id`),
    KEY `evolucao_supervisor_assistidos_assistido_id_foreign` (`assistido_id`),
    KEY `evolucao_supervisor_assistidos_tenant_id_foreign` (`tenant_id`),
    KEY `evolucao_supervisor_assistidos_user_id_foreign` (`user_id`),
    CONSTRAINT `evolucao_supervisor_assistidos_assistido_id_foreign` FOREIGN KEY (`assistido_id`) REFERENCES `assistidos` (`id`) ON DELETE CASCADE,
    CONSTRAINT `evolucao_supervisor_assistidos_tenant_id_foreign` FOREIGN KEY (`tenant_id`) REFERENCES `unidades` (`id`),
    CONSTRAINT `evolucao_supervisor_assistidos_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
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

-- descricao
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

-- user_id
--   Tipo: char(36)
--   Nulo: YES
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

-- relatorio_enviado
--   Tipo: tinyint
--   Nulo: NO
--   Chave: N/A
--   Padrão: 0
--   Extra: N/A
--   Comentário: N/A