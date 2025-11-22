---
entity: configuracoes_mensagens_propostas
type: entity
table_name: configuracoes_mensagens_propostas
related_to:
  - propostas
domain: configuracao
tags:
  - configuracao
  - sistema
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: configuracoes_mensagens_propostas
-- Banco: cia_beta
-- Total de registros: 70
-- Exportado em: 2025-10-22T22:10:55.985Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `configuracoes_mensagens_propostas` (
    `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `proposta_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `after_2h_ativo` tinyint(1) NOT NULL DEFAULT '1',
    `after_2d_ativo` tinyint(1) NOT NULL DEFAULT '1',
    `after_7d_ativo` tinyint(1) NOT NULL DEFAULT '1',
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    UNIQUE KEY `configuracoes_mensagens_propostas_proposta_id_unique` (`proposta_id`),
    CONSTRAINT `configuracoes_mensagens_propostas_proposta_id_foreign` FOREIGN KEY (`proposta_id`) REFERENCES `propostas` (`id`) ON DELETE CASCADE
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
--   Chave: UNI
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- after_2h_ativo
--   Tipo: tinyint(1)
--   Nulo: NO
--   Chave: N/A
--   Padrão: 1
--   Extra: N/A
--   Comentário: N/A

-- after_2d_ativo
--   Tipo: tinyint(1)
--   Nulo: NO
--   Chave: N/A
--   Padrão: 1
--   Extra: N/A
--   Comentário: N/A

-- after_7d_ativo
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