---
entity: folha_importacao_itens
type: entity
table_name: folha_importacao_itens
related_to:
  - folha_importacoes
  - unidades
domain: operacional
tags:
  - folha-importacao-itens
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: folha_importacao_itens
-- Banco: cia_beta
-- Total de registros: 0
-- Exportado em: 2025-10-22T22:11:34.703Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `folha_importacao_itens` (
    `id` char(36) COLLATE utf8mb4_unicode_ci NOT NULL,
    `tenant_id` bigint unsigned NOT NULL,
    `folha_importacao_id` char(36) COLLATE utf8mb4_unicode_ci NOT NULL,
    `nome` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
    `cpf` varchar(11) COLLATE utf8mb4_unicode_ci NOT NULL,
    `valor` decimal(15, 2) NOT NULL,
    `data_pagamento` date NOT NULL,
    `status` enum('válido', 'inválido') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'válido',
    `mensagem_erro` text COLLATE utf8mb4_unicode_ci,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    KEY `folha_importacao_itens_folha_importacao_id_foreign` (`folha_importacao_id`),
    KEY `folha_importacao_itens_tenant_id_foreign` (`tenant_id`),
    CONSTRAINT `folha_importacao_itens_folha_importacao_id_foreign` FOREIGN KEY (`folha_importacao_id`) REFERENCES `folha_importacoes` (`id`) ON DELETE CASCADE,
    CONSTRAINT `folha_importacao_itens_tenant_id_foreign` FOREIGN KEY (`tenant_id`) REFERENCES `unidades` (`id`)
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

-- folha_importacao_id
--   Tipo: char(36)
--   Nulo: NO
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- nome
--   Tipo: varchar(191)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- cpf
--   Tipo: varchar(11)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- valor
--   Tipo: decimal(15,2)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- data_pagamento
--   Tipo: date
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- status
--   Tipo: enum('válido','inválido')
--   Nulo: NO
--   Chave: N/A
--   Padrão: válido
--   Extra: N/A
--   Comentário: N/A

-- mensagem_erro
--   Tipo: text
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