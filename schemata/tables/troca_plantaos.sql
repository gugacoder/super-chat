---
entity: troca_plantaos
type: entity
table_name: troca_plantaos
related_to:
  - calendario_escalas
  - funcionarios
domain: sistema
tags:
  - troca-plantaos
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: troca_plantaos
-- Banco: cia_beta
-- Total de registros: 1263
-- Exportado em: 2025-10-22T22:12:55.366Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `troca_plantaos` (
    `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `solicitante_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `solicitado_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `escala_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `startDate` datetime NOT NULL,
    `endDate` datetime NOT NULL,
    `status` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'pendente',
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    KEY `troca_plantaos_solicitante_id_foreign` (`solicitante_id`),
    KEY `troca_plantaos_solicitado_id_foreign` (`solicitado_id`),
    KEY `troca_plantaos_escala_id_foreign` (`escala_id`),
    CONSTRAINT `troca_plantaos_escala_id_foreign` FOREIGN KEY (`escala_id`) REFERENCES `calendario_escalas` (`id`),
    CONSTRAINT `troca_plantaos_solicitado_id_foreign` FOREIGN KEY (`solicitado_id`) REFERENCES `funcionarios` (`id`),
    CONSTRAINT `troca_plantaos_solicitante_id_foreign` FOREIGN KEY (`solicitante_id`) REFERENCES `funcionarios` (`id`)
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

-- solicitante_id
--   Tipo: char(36)
--   Nulo: NO
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- solicitado_id
--   Tipo: char(36)
--   Nulo: NO
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- escala_id
--   Tipo: char(36)
--   Nulo: YES
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- startDate
--   Tipo: datetime
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- endDate
--   Tipo: datetime
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- status
--   Tipo: varchar(191)
--   Nulo: NO
--   Chave: N/A
--   Padrão: pendente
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