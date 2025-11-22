---
entity: funcionarios_unidades
type: entity
table_name: funcionarios_unidades
related_to:
  - funcionarios
  - unidades
domain: pessoas
tags:
  - funcionario
  - colaborador
  - rh
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: funcionarios_unidades
-- Banco: cia_beta
-- Total de registros: 0
-- Exportado em: 2025-10-22T22:11:42.107Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `funcionarios_unidades` (
    `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `tenant_id` bigint unsigned NOT NULL,
    `funcionario_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    KEY `funcionarios_unidades_tenant_id_foreign` (`tenant_id`),
    KEY `funcionarios_unidades_funcionario_id_foreign` (`funcionario_id`),
    CONSTRAINT `funcionarios_unidades_funcionario_id_foreign` FOREIGN KEY (`funcionario_id`) REFERENCES `funcionarios` (`id`),
    CONSTRAINT `funcionarios_unidades_tenant_id_foreign` FOREIGN KEY (`tenant_id`) REFERENCES `unidades` (`id`)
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

-- funcionario_id
--   Tipo: char(36)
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