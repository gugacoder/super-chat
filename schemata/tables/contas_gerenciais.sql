---
entity: contas_gerenciais
type: entity
table_name: contas_gerenciais
related_to:
  - contas_gerenciais
  - unidades
domain: financeiro
tags:
  - contas-gerenciais
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: contas_gerenciais
-- Banco: cia_beta
-- Total de registros: 1340
-- Exportado em: 2025-10-22T22:10:59.735Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `contas_gerenciais` (
    `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `codigo` varchar(8) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `descricao` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `legenda` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `ativo` tinyint(1) NOT NULL DEFAULT '1',
    `entrada_receita` tinyint(1) DEFAULT '0',
    `entrada_despesa` tinyint(1) DEFAULT '0',
    `conta_fixa` tinyint(1) DEFAULT '0',
    `conta_variavel` tinyint(1) DEFAULT '0',
    `gerar_provisao_financeira` tinyint(1) DEFAULT '0',
    `ratear_por_centro_custo` tinyint(1) DEFAULT '0',
    `tenant_id` bigint unsigned NOT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    `conta_gerencial_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `conta_global` tinyint(1) NOT NULL DEFAULT '0',
    PRIMARY KEY (`id`),
    KEY `contas_gerenciais_tenant_id_foreign` (`tenant_id`),
    KEY `contas_gerenciais_conta_gerencial_id_foreign` (`conta_gerencial_id`),
    CONSTRAINT `contas_gerenciais_conta_gerencial_id_foreign` FOREIGN KEY (`conta_gerencial_id`) REFERENCES `contas_gerenciais` (`id`) ON DELETE RESTRICT,
    CONSTRAINT `contas_gerenciais_tenant_id_foreign` FOREIGN KEY (`tenant_id`) REFERENCES `unidades` (`id`)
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

-- codigo
--   Tipo: varchar(8)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- descricao
--   Tipo: varchar(191)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- legenda
--   Tipo: varchar(200)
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

-- entrada_receita
--   Tipo: tinyint(1)
--   Nulo: YES
--   Chave: N/A
--   Padrão: 0
--   Extra: N/A
--   Comentário: N/A

-- entrada_despesa
--   Tipo: tinyint(1)
--   Nulo: YES
--   Chave: N/A
--   Padrão: 0
--   Extra: N/A
--   Comentário: N/A

-- conta_fixa
--   Tipo: tinyint(1)
--   Nulo: YES
--   Chave: N/A
--   Padrão: 0
--   Extra: N/A
--   Comentário: N/A

-- conta_variavel
--   Tipo: tinyint(1)
--   Nulo: YES
--   Chave: N/A
--   Padrão: 0
--   Extra: N/A
--   Comentário: N/A

-- gerar_provisao_financeira
--   Tipo: tinyint(1)
--   Nulo: YES
--   Chave: N/A
--   Padrão: 0
--   Extra: N/A
--   Comentário: N/A

-- ratear_por_centro_custo
--   Tipo: tinyint(1)
--   Nulo: YES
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

-- conta_gerencial_id
--   Tipo: char(36)
--   Nulo: YES
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- conta_global
--   Tipo: tinyint(1)
--   Nulo: NO
--   Chave: N/A
--   Padrão: 0
--   Extra: N/A
--   Comentário: N/A