---
entity: recorrencia_contas
type: entity
table_name: recorrencia_contas
related_to:
  - contas_pagar
  - contas_receber
domain: sistema
tags:
  - recorrencia-contas
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: recorrencia_contas
-- Banco: cia_beta
-- Total de registros: 66
-- Exportado em: 2025-10-22T22:12:40.161Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `recorrencia_contas` (
    `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `tipo_recorrencia` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `qtd_recorrencia` int DEFAULT NULL,
    `dias_semana` tinyint DEFAULT NULL,
    `tipo_mensal` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `dia` int DEFAULT NULL,
    `mes` int DEFAULT NULL,
    `ativo` tinyint(1) NOT NULL DEFAULT '1',
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    `conta_pagar_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `conta_receber_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    PRIMARY KEY (`id`),
    KEY `recorrencia_contas_conta_pagar_id_foreign` (`conta_pagar_id`),
    KEY `recorrencia_contas_conta_receber_id_foreign` (`conta_receber_id`),
    CONSTRAINT `recorrencia_contas_conta_pagar_id_foreign` FOREIGN KEY (`conta_pagar_id`) REFERENCES `contas_pagar` (`id`) ON DELETE CASCADE,
    CONSTRAINT `recorrencia_contas_conta_receber_id_foreign` FOREIGN KEY (`conta_receber_id`) REFERENCES `contas_receber` (`id`) ON DELETE CASCADE,
    CONSTRAINT `recorrencia_contas_contas_pagar_id_foreign` FOREIGN KEY (`conta_pagar_id`) REFERENCES `contas_pagar` (`id`),
    CONSTRAINT `recorrencia_contas_contas_receber_id_foreign` FOREIGN KEY (`conta_receber_id`) REFERENCES `contas_receber` (`id`)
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

-- tipo_recorrencia
--   Tipo: varchar(191)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- qtd_recorrencia
--   Tipo: int
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- dias_semana
--   Tipo: tinyint
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- tipo_mensal
--   Tipo: varchar(191)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- dia
--   Tipo: int
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- mes
--   Tipo: int
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- ativo
--   Tipo: tinyint(1)
--   Nulo: NO
--   Chave: N/A
--   Padrão: 1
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

-- conta_pagar_id
--   Tipo: char(36)
--   Nulo: YES
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- conta_receber_id
--   Tipo: char(36)
--   Nulo: YES
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A