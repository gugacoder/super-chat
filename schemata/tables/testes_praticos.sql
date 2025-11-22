---
entity: testes_praticos
type: entity
table_name: testes_praticos
related_to:
  - curriculo_candidato
  - unidades
  - users
domain: sistema
tags:
  - testes-praticos
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: testes_praticos
-- Banco: cia_beta
-- Total de registros: 24
-- Exportado em: 2025-10-22T22:12:50.327Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `testes_praticos` (
    `id` char(36) COLLATE utf8mb4_unicode_ci NOT NULL,
    `tenant_id` bigint unsigned NOT NULL,
    `curriculo_candidato_id` char(36) COLLATE utf8mb4_unicode_ci NOT NULL,
    `user_id` char(36) COLLATE utf8mb4_unicode_ci NOT NULL,
    `versao` int NOT NULL DEFAULT '1',
    `respostas` json NOT NULL,
    `pontuacao_total` decimal(5, 2) NOT NULL,
    `observacoes` text COLLATE utf8mb4_unicode_ci,
    `avaliado_em` timestamp NOT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    `deleted_at` timestamp NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    KEY `testes_praticos_tenant_id_foreign` (`tenant_id`),
    KEY `testes_praticos_curriculo_candidato_id_foreign` (`curriculo_candidato_id`),
    KEY `testes_praticos_user_id_foreign` (`user_id`),
    CONSTRAINT `testes_praticos_curriculo_candidato_id_foreign` FOREIGN KEY (`curriculo_candidato_id`) REFERENCES `curriculo_candidato` (`id`),
    CONSTRAINT `testes_praticos_tenant_id_foreign` FOREIGN KEY (`tenant_id`) REFERENCES `unidades` (`id`),
    CONSTRAINT `testes_praticos_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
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

-- curriculo_candidato_id
--   Tipo: char(36)
--   Nulo: NO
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

-- versao
--   Tipo: int
--   Nulo: NO
--   Chave: N/A
--   Padrão: 1
--   Extra: N/A
--   Comentário: N/A

-- respostas
--   Tipo: json
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- pontuacao_total
--   Tipo: decimal(5,2)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- observacoes
--   Tipo: text
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- avaliado_em
--   Tipo: timestamp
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