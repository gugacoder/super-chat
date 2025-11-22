---
entity: contatos_emergenciais_assistidos
type: entity
table_name: contatos_emergenciais_assistidos
related_to:
  - assistidos
  - unidades
domain: pessoas
tags:
  - assistido
  - paciente
  - beneficiario
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: contatos_emergenciais_assistidos
-- Banco: cia_beta
-- Total de registros: 251
-- Exportado em: 2025-10-22T22:11:03.586Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `contatos_emergenciais_assistidos` (
    `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `nome` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `numero_celular` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `numero_fixo` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `assistido_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `tenant_id` bigint unsigned NOT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    `grau_parentesco` tinyint DEFAULT NULL,
    `origem_telefone` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '55',
    PRIMARY KEY (`id`),
    KEY `contatos_emergenciais_assistidos_assistido_id_foreign` (`assistido_id`),
    KEY `contatos_emergenciais_assistidos_tenant_id_foreign` (`tenant_id`),
    CONSTRAINT `contatos_emergenciais_assistidos_assistido_id_foreign` FOREIGN KEY (`assistido_id`) REFERENCES `assistidos` (`id`) ON DELETE CASCADE,
    CONSTRAINT `contatos_emergenciais_assistidos_tenant_id_foreign` FOREIGN KEY (`tenant_id`) REFERENCES `unidades` (`id`)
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

-- nome
--   Tipo: varchar(60)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- numero_celular
--   Tipo: varchar(20)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- numero_fixo
--   Tipo: varchar(20)
--   Nulo: YES
--   Chave: N/A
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

-- grau_parentesco
--   Tipo: tinyint
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- origem_telefone
--   Tipo: varchar(10)
--   Nulo: NO
--   Chave: N/A
--   Padrão: 55
--   Extra: N/A
--   Comentário: N/A