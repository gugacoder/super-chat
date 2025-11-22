---
entity: movimentacaos_caixa_bancos
type: entity
table_name: movimentacaos_caixa_bancos
related_to:
  - caixa_bancos
  - contas_gerenciais
  - contas_pagar
  - contas_receber
  - metodo_pagamentos
  - users
domain: financeiro
tags:
  - movimentacaos-caixa-bancos
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: movimentacaos_caixa_bancos
-- Banco: cia_beta
-- Total de registros: 7630
-- Exportado em: 2025-10-22T22:12:09.408Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `movimentacaos_caixa_bancos` (
    `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `data_movimentacao` date NOT NULL,
    `competencia_mes` int NOT NULL,
    `competencia_ano` int NOT NULL,
    `descricao` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `caixa_banco_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `natureza` enum('entrada', 'saida') CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `tipo_movimentacao` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `tipo_fornecedor` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `fornecedor_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `fornecedor_type` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `metodo_pagamento_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `conta_gerencial_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `tipo_desconto` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `desconto` decimal(10, 2) NOT NULL,
    `juros` decimal(10, 2) NOT NULL,
    `multa` decimal(10, 2) NOT NULL,
    `valor` decimal(10, 2) NOT NULL,
    `observacao` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    `user_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `conta_pagar_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `conta_receber_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `entrada` tinyint(1) DEFAULT NULL,
    `parcela` int DEFAULT NULL,
    `data_referencia` date DEFAULT NULL,
    PRIMARY KEY (`id`),
    KEY `movimentacaos_caixa_bancos_caixa_banco_id_foreign` (`caixa_banco_id`),
    KEY `movimentacaos_caixa_bancos_fornecedor_id_foreign` (`fornecedor_id`),
    KEY `movimentacaos_caixa_bancos_metodo_pagamento_id_foreign` (`metodo_pagamento_id`),
    KEY `movimentacaos_caixa_bancos_conta_gerencial_id_foreign` (`conta_gerencial_id`),
    KEY `movimentacaos_caixa_bancos_user_id_foreign` (`user_id`),
    KEY `movimentacaos_caixa_bancos_conta_pagar_id_foreign` (`conta_pagar_id`),
    KEY `movimentacaos_caixa_bancos_conta_receber_id_foreign` (`conta_receber_id`),
    CONSTRAINT `movimentacaos_caixa_bancos_caixa_banco_id_foreign` FOREIGN KEY (`caixa_banco_id`) REFERENCES `caixa_bancos` (`id`),
    CONSTRAINT `movimentacaos_caixa_bancos_conta_gerencial_id_foreign` FOREIGN KEY (`conta_gerencial_id`) REFERENCES `contas_gerenciais` (`id`),
    CONSTRAINT `movimentacaos_caixa_bancos_conta_pagar_id_foreign` FOREIGN KEY (`conta_pagar_id`) REFERENCES `contas_pagar` (`id`),
    CONSTRAINT `movimentacaos_caixa_bancos_conta_receber_id_foreign` FOREIGN KEY (`conta_receber_id`) REFERENCES `contas_receber` (`id`),
    CONSTRAINT `movimentacaos_caixa_bancos_metodo_pagamento_id_foreign` FOREIGN KEY (`metodo_pagamento_id`) REFERENCES `metodo_pagamentos` (`id`),
    CONSTRAINT `movimentacaos_caixa_bancos_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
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

-- data_movimentacao
--   Tipo: date
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- competencia_mes
--   Tipo: int
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- competencia_ano
--   Tipo: int
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- descricao
--   Tipo: varchar(100)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- caixa_banco_id
--   Tipo: char(36)
--   Nulo: NO
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- natureza
--   Tipo: enum('entrada','saida')
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- tipo_movimentacao
--   Tipo: varchar(191)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- tipo_fornecedor
--   Tipo: varchar(191)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- fornecedor_id
--   Tipo: char(36)
--   Nulo: YES
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- fornecedor_type
--   Tipo: varchar(191)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- metodo_pagamento_id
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

-- tipo_desconto
--   Tipo: varchar(191)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- desconto
--   Tipo: decimal(10,2)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- juros
--   Tipo: decimal(10,2)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- multa
--   Tipo: decimal(10,2)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- valor
--   Tipo: decimal(10,2)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- observacao
--   Tipo: varchar(200)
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

-- user_id
--   Tipo: char(36)
--   Nulo: YES
--   Chave: MUL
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

-- entrada
--   Tipo: tinyint(1)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- parcela
--   Tipo: int
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- data_referencia
--   Tipo: date
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A