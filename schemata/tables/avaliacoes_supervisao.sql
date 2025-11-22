---
entity: avaliacoes_supervisao
type: entity
table_name: avaliacoes_supervisao
related_to:
  - funcionarios
  - users
domain: operacional
tags:
  - supervisao
  - qualidade
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: avaliacoes_supervisao
-- Banco: cia_beta
-- Total de registros: 8
-- Exportado em: 2025-10-22T22:10:26.688Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `avaliacoes_supervisao` (
    `id` char(36) COLLATE utf8mb4_unicode_ci NOT NULL,
    `data_ocorrencia` date NOT NULL,
    `user_id` char(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `nota` int NOT NULL,
    `funcionario_id` char(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `descricao` text COLLATE utf8mb4_unicode_ci NOT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    `deleted_at` timestamp NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    KEY `avaliacoes_supervisao_user_id_foreign` (`user_id`),
    KEY `avaliacoes_supervisao_funcionario_id_foreign` (`funcionario_id`),
    CONSTRAINT `avaliacoes_supervisao_funcionario_id_foreign` FOREIGN KEY (`funcionario_id`) REFERENCES `funcionarios` (`id`) ON DELETE SET NULL,
    CONSTRAINT `avaliacoes_supervisao_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL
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

-- data_ocorrencia
--   Tipo: date
--   Nulo: NO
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

-- nota
--   Tipo: int
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- funcionario_id
--   Tipo: char(36)
--   Nulo: YES
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- descricao
--   Tipo: text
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

-- deleted_at
--   Tipo: timestamp
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A