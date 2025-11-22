---
entity: contas_receber
type: entity
table_name: contas_receber
related_to:
  - contas_gerenciais
  - metodo_pagamentos
  - ocorrencias_escala
  - unidades
domain: financeiro
tags:
  - contas-receber
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: contas_receber
-- Banco: cia_beta
-- Total de registros: 1892
-- Exportado em: 2025-10-22T22:11:02.347Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `contas_receber` (
    `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `ocorrencia_escala_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `isEditable` tinyint(1) NOT NULL DEFAULT '1',
    `automatico` tinyint(1) NOT NULL DEFAULT '0',
    `data_vencimento` date NOT NULL,
    `data_emissao` date NOT NULL,
    `data_ocorrencia` date DEFAULT NULL,
    `valor` decimal(10, 2) NOT NULL,
    `multa_atraso` decimal(10, 2) NOT NULL,
    `juros_mes` decimal(10, 2) NOT NULL,
    `num_documento` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `observacao` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
    `conta_gerencial_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `tenant_id` bigint unsigned NOT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    `tipo` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'CLIENTE',
    `metodo_pagamento_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `fornecedor_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `fornecedor_type` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `tipo_desconto` enum('PORCENTAGEM', 'VALOR') CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `desconto` decimal(10, 2) DEFAULT '0.00',
    `data_inicial` date DEFAULT NULL,
    `data_final` date DEFAULT NULL,
    `data_inativacao` date DEFAULT NULL,
    `data_entrada` date DEFAULT NULL,
    `valor_entrada` decimal(10, 2) DEFAULT NULL,
    PRIMARY KEY (`id`),
    KEY `contas_receber_conta_gerencial_id_foreign` (`conta_gerencial_id`),
    KEY `contas_receber_tenant_id_foreign` (`tenant_id`),
    KEY `contas_receber_metodo_pagamento_id_foreign` (`metodo_pagamento_id`),
    KEY `contas_receber_ocorrencia_escala_id_foreign` (`ocorrencia_escala_id`),
    CONSTRAINT `contas_receber_conta_gerencial_id_foreign` FOREIGN KEY (`conta_gerencial_id`) REFERENCES `contas_gerenciais` (`id`),
    CONSTRAINT `contas_receber_metodo_pagamento_id_foreign` FOREIGN KEY (`metodo_pagamento_id`) REFERENCES `metodo_pagamentos` (`id`),
    CONSTRAINT `contas_receber_ocorrencia_escala_id_foreign` FOREIGN KEY (`ocorrencia_escala_id`) REFERENCES `ocorrencias_escala` (`id`) ON DELETE CASCADE,
    CONSTRAINT `contas_receber_tenant_id_foreign` FOREIGN KEY (`tenant_id`) REFERENCES `unidades` (`id`)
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

-- ocorrencia_escala_id
--   Tipo: char(36)
--   Nulo: YES
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- isEditable
--   Tipo: tinyint(1)
--   Nulo: NO
--   Chave: N/A
--   Padrão: 1
--   Extra: N/A
--   Comentário: N/A

-- automatico
--   Tipo: tinyint(1)
--   Nulo: NO
--   Chave: N/A
--   Padrão: 0
--   Extra: N/A
--   Comentário: N/A

-- data_vencimento
--   Tipo: date
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- data_emissao
--   Tipo: date
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- data_ocorrencia
--   Tipo: date
--   Nulo: YES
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

-- multa_atraso
--   Tipo: decimal(10,2)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- juros_mes
--   Tipo: decimal(10,2)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- num_documento
--   Tipo: varchar(50)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- observacao
--   Tipo: text
--   Nulo: YES
--   Chave: N/A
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

-- tipo
--   Tipo: varchar(191)
--   Nulo: NO
--   Chave: N/A
--   Padrão: CLIENTE
--   Extra: N/A
--   Comentário: N/A

-- metodo_pagamento_id
--   Tipo: char(36)
--   Nulo: YES
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- fornecedor_id
--   Tipo: char(36)
--   Nulo: YES
--   Chave: N/A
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

-- tipo_desconto
--   Tipo: enum('PORCENTAGEM','VALOR')
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- desconto
--   Tipo: decimal(10,2)
--   Nulo: YES
--   Chave: N/A
--   Padrão: 0.00
--   Extra: N/A
--   Comentário: N/A

-- data_inicial
--   Tipo: date
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- data_final
--   Tipo: date
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- data_inativacao
--   Tipo: date
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- data_entrada
--   Tipo: date
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- valor_entrada
--   Tipo: decimal(10,2)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A