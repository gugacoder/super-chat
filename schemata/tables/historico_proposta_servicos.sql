---
entity: historico_proposta_servicos
type: entity
table_name: historico_proposta_servicos
related_to:
  - historico_propostas
  - propostas
  - servicos
domain: sistema
tags:
  - historico-proposta-servicos
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: historico_proposta_servicos
-- Banco: cia_beta
-- Total de registros: 3094
-- Exportado em: 2025-10-22T22:11:50.730Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `historico_proposta_servicos` (
    `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `proposta_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `servico_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `historico_proposta_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `tipo_alteracao` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `dados_anteriores` json DEFAULT NULL,
    `dados_novos` json DEFAULT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    KEY `historico_proposta_servicos_proposta_id_foreign` (`proposta_id`),
    KEY `historico_proposta_servicos_servico_id_foreign` (`servico_id`),
    KEY `historico_proposta_servicos_historico_proposta_id_foreign` (`historico_proposta_id`),
    CONSTRAINT `historico_proposta_servicos_historico_proposta_id_foreign` FOREIGN KEY (`historico_proposta_id`) REFERENCES `historico_propostas` (`id`) ON DELETE CASCADE,
    CONSTRAINT `historico_proposta_servicos_proposta_id_foreign` FOREIGN KEY (`proposta_id`) REFERENCES `propostas` (`id`) ON DELETE CASCADE,
    CONSTRAINT `historico_proposta_servicos_servico_id_foreign` FOREIGN KEY (`servico_id`) REFERENCES `servicos` (`id`) ON DELETE CASCADE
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

-- proposta_id
--   Tipo: char(36)
--   Nulo: NO
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- servico_id
--   Tipo: char(36)
--   Nulo: NO
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- historico_proposta_id
--   Tipo: char(36)
--   Nulo: NO
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- tipo_alteracao
--   Tipo: varchar(191)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- dados_anteriores
--   Tipo: json
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- dados_novos
--   Tipo: json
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