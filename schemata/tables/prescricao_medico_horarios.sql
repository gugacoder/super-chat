---
entity: prescricao_medico_horarios
type: entity
table_name: prescricao_medico_horarios
related_to:
  - prescricao_medicos
domain: sistema
tags:
  - prescricao-medico-horarios
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: prescricao_medico_horarios
-- Banco: cia_beta
-- Total de registros: 1138
-- Exportado em: 2025-10-22T22:12:23.419Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `prescricao_medico_horarios` (
    `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `prescricao_medico_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `horario` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `tenant_id` int DEFAULT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    KEY `prescricao_medico_horarios_prescricao_medico_id_foreign` (`prescricao_medico_id`),
    CONSTRAINT `prescricao_medico_horarios_prescricao_medico_id_foreign` FOREIGN KEY (`prescricao_medico_id`) REFERENCES `prescricao_medicos` (`id`) ON DELETE CASCADE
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

-- prescricao_medico_id
--   Tipo: char(36)
--   Nulo: NO
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- horario
--   Tipo: varchar(60)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- tenant_id
--   Tipo: int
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