---
entity: centro_de_custo_conta_gerencial
type: entity
table_name: centro_de_custo_conta_gerencial
related_to:
  - centros_de_custos
  - contas_gerenciais
domain: sistema
tags:
  - centro-de-custo-conta-gerencial
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: centro_de_custo_conta_gerencial
-- Banco: cia_beta
-- Total de registros: 1150
-- Exportado em: 2025-10-22T22:10:36.709Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `centro_de_custo_conta_gerencial` (
    `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `centro_de_custo_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `conta_gerencial_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `rateio` int NOT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    KEY `centro_de_custo_conta_gerencial_centro_de_custo_id_foreign` (`centro_de_custo_id`),
    KEY `centro_de_custo_conta_gerencial_conta_gerencial_id_foreign` (`conta_gerencial_id`),
    CONSTRAINT `centro_de_custo_conta_gerencial_centro_de_custo_id_foreign` FOREIGN KEY (`centro_de_custo_id`) REFERENCES `centros_de_custos` (`id`),
    CONSTRAINT `centro_de_custo_conta_gerencial_conta_gerencial_id_foreign` FOREIGN KEY (`conta_gerencial_id`) REFERENCES `contas_gerenciais` (`id`)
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

-- centro_de_custo_id
--   Tipo: char(36)
--   Nulo: NO
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- conta_gerencial_id
--   Tipo: char(36)
--   Nulo: NO
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- rateio
--   Tipo: int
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