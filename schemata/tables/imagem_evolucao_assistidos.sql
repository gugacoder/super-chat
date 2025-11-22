---
entity: imagem_evolucao_assistidos
type: entity
table_name: imagem_evolucao_assistidos
related_to:
  - assistidos
  - guardioes_assistidos
  - unidades
domain: pessoas
tags:
  - assistido
  - paciente
  - beneficiario
  - evolucao
  - registro
  - acompanhamento
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: imagem_evolucao_assistidos
-- Banco: cia_beta
-- Total de registros: 0
-- Exportado em: 2025-10-22T22:11:53.182Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `imagem_evolucao_assistidos` (
    `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `tenant_id` bigint unsigned NOT NULL,
    `assistido_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `guardiao_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `caminho` varchar(250) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `diurno` tinyint(1) NOT NULL DEFAULT '0',
    `noturno` tinyint(1) NOT NULL DEFAULT '0',
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    KEY `imagem_evolucao_assistidos_tenant_id_foreign` (`tenant_id`),
    KEY `imagem_evolucao_assistidos_assistido_id_foreign` (`assistido_id`),
    KEY `imagem_evolucao_assistidos_guardiao_id_foreign` (`guardiao_id`),
    CONSTRAINT `imagem_evolucao_assistidos_assistido_id_foreign` FOREIGN KEY (`assistido_id`) REFERENCES `assistidos` (`id`),
    CONSTRAINT `imagem_evolucao_assistidos_guardiao_id_foreign` FOREIGN KEY (`guardiao_id`) REFERENCES `guardioes_assistidos` (`id`),
    CONSTRAINT `imagem_evolucao_assistidos_tenant_id_foreign` FOREIGN KEY (`tenant_id`) REFERENCES `unidades` (`id`)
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

-- assistido_id
--   Tipo: char(36)
--   Nulo: NO
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- guardiao_id
--   Tipo: char(36)
--   Nulo: NO
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- caminho
--   Tipo: varchar(250)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- diurno
--   Tipo: tinyint(1)
--   Nulo: NO
--   Chave: N/A
--   Padrão: 0
--   Extra: N/A
--   Comentário: N/A

-- noturno
--   Tipo: tinyint(1)
--   Nulo: NO
--   Chave: N/A
--   Padrão: 0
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