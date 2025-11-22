---
entity: historico_ocorrencias_escala
type: entity
table_name: historico_ocorrencias_escala
related_to:
  - ocorrencias_escala
  - users
domain: operacional
tags:
  - escala
  - agendamento
  - calendario
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: historico_ocorrencias_escala
-- Banco: cia_beta
-- Total de registros: 9310
-- Exportado em: 2025-10-22T22:11:49.494Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `historico_ocorrencias_escala` (
    `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `ocorrencia_escala_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `user_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `tipo_alteracao` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `dados_anteriores` json DEFAULT NULL,
    `dados_novos` json DEFAULT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    KEY `historico_ocorrencias_escala_ocorrencia_escala_id_foreign` (`ocorrencia_escala_id`),
    KEY `historico_ocorrencias_escala_user_id_foreign` (`user_id`),
    CONSTRAINT `historico_ocorrencias_escala_ocorrencia_escala_id_foreign` FOREIGN KEY (`ocorrencia_escala_id`) REFERENCES `ocorrencias_escala` (`id`) ON DELETE SET NULL,
    CONSTRAINT `historico_ocorrencias_escala_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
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

-- user_id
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