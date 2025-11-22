---
entity: contratos
type: entity
table_name: contratos
related_to:
  - assistidos
  - contratantes
  - unidades
domain: financeiro
tags:
  - contrato
  - financeiro
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: contratos
-- Banco: cia_beta
-- Total de registros: 195
-- Exportado em: 2025-10-22T22:11:07.258Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `contratos` (
    `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `ultimo_numero` int NOT NULL DEFAULT '1',
    `tenant_id` bigint unsigned NOT NULL,
    `contratante_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `assistido_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `data_inicio` datetime NOT NULL,
    `obs_acordadas` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
    `arquivo_contrato` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `renovacao` datetime DEFAULT NULL,
    `valor` double(12, 2) NOT NULL,
    `tipo_servico` tinyint NOT NULL,
    `turno` tinyint NOT NULL,
    `horas_trabalho` tinyint NOT NULL,
    `tipo_pagamento` tinyint NOT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    `contrato_assinado` tinyint NOT NULL DEFAULT '0',
    `dias_usados` int DEFAULT NULL,
    `tipo` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    PRIMARY KEY (`id`),
    KEY `contratos_tenant_id_foreign` (`tenant_id`),
    KEY `contratos_contratante_id_foreign` (`contratante_id`),
    KEY `contratos_assistido_id_foreign` (`assistido_id`),
    CONSTRAINT `contratos_assistido_id_foreign` FOREIGN KEY (`assistido_id`) REFERENCES `assistidos` (`id`),
    CONSTRAINT `contratos_contratante_id_foreign` FOREIGN KEY (`contratante_id`) REFERENCES `contratantes` (`id`),
    CONSTRAINT `contratos_tenant_id_foreign` FOREIGN KEY (`tenant_id`) REFERENCES `unidades` (`id`)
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

-- ultimo_numero
--   Tipo: int
--   Nulo: NO
--   Chave: N/A
--   Padrão: 1
--   Extra: N/A
--   Comentário: N/A

-- tenant_id
--   Tipo: bigint unsigned
--   Nulo: NO
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- contratante_id
--   Tipo: char(36)
--   Nulo: NO
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- assistido_id
--   Tipo: char(36)
--   Nulo: NO
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- data_inicio
--   Tipo: datetime
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- obs_acordadas
--   Tipo: text
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- arquivo_contrato
--   Tipo: varchar(255)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- renovacao
--   Tipo: datetime
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- valor
--   Tipo: double(12,2)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- tipo_servico
--   Tipo: tinyint
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- turno
--   Tipo: tinyint
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- horas_trabalho
--   Tipo: tinyint
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- tipo_pagamento
--   Tipo: tinyint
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

-- contrato_assinado
--   Tipo: tinyint
--   Nulo: NO
--   Chave: N/A
--   Padrão: 0
--   Extra: N/A
--   Comentário: N/A

-- dias_usados
--   Tipo: int
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- tipo
--   Tipo: varchar(191)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A