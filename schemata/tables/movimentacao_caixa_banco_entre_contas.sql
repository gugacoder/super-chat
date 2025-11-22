---
entity: movimentacao_caixa_banco_entre_contas
type: entity
table_name: movimentacao_caixa_banco_entre_contas
related_to:
  - metodo_pagamentos
  - caixa_bancos
  - contas_gerenciais
  - users
domain: financeiro
tags:
  - movimentacao-caixa-banco-entre-contas
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: movimentacao_caixa_banco_entre_contas
-- Banco: cia_beta
-- Total de registros: 926
-- Exportado em: 2025-10-22T22:12:08.141Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `movimentacao_caixa_banco_entre_contas` (
    `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `data_movimentacao` date NOT NULL,
    `valor` decimal(10, 2) NOT NULL,
    `user_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `caixa_banco_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `tipo` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `observacao` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    `metodo_pagamento_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `data_referencia` date DEFAULT NULL,
    `conta_gerencial_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    PRIMARY KEY (`id`),
    KEY `movimentacao_caixa_banco_entre_contas_user_id_foreign` (`user_id`),
    KEY `movimentacao_caixa_banco_entre_contas_caixa_banco_id_foreign` (`caixa_banco_id`),
    KEY `fk_metodo_pagamento_id` (`metodo_pagamento_id`),
    KEY `movimentacao_caixa_banco_entre_contas_conta_gerencial_id_foreign` (`conta_gerencial_id`),
    CONSTRAINT `fk_metodo_pagamento_id` FOREIGN KEY (`metodo_pagamento_id`) REFERENCES `metodo_pagamentos` (`id`),
    CONSTRAINT `movimentacao_caixa_banco_entre_contas_caixa_banco_id_foreign` FOREIGN KEY (`caixa_banco_id`) REFERENCES `caixa_bancos` (`id`),
    CONSTRAINT `movimentacao_caixa_banco_entre_contas_conta_gerencial_id_foreign` FOREIGN KEY (`conta_gerencial_id`) REFERENCES `contas_gerenciais` (`id`),
    CONSTRAINT `movimentacao_caixa_banco_entre_contas_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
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

-- valor
--   Tipo: decimal(10,2)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- user_id
--   Tipo: char(36)
--   Nulo: NO
--   Chave: MUL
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

-- tipo
--   Tipo: varchar(191)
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

-- metodo_pagamento_id
--   Tipo: char(36)
--   Nulo: NO
--   Chave: MUL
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

-- conta_gerencial_id
--   Tipo: char(36)
--   Nulo: YES
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A