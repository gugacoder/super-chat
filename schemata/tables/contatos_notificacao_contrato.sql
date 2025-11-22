---
entity: contatos_notificacao_contrato
type: entity
table_name: contatos_notificacao_contrato
related_to:
  - unidades
domain: comunicacao
tags:
  - contrato
  - financeiro
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: contatos_notificacao_contrato
-- Banco: cia_beta
-- Total de registros: 2
-- Exportado em: 2025-10-22T22:11:04.799Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `contatos_notificacao_contrato` (
    `id` char(36) COLLATE utf8mb4_unicode_ci NOT NULL,
    `nome` varchar(60) COLLATE utf8mb4_unicode_ci NOT NULL,
    `telefone` varchar(11) COLLATE utf8mb4_unicode_ci NOT NULL,
    `ativo` tinyint(1) NOT NULL DEFAULT '1',
    `tenant_id` bigint unsigned NOT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    `deleted_at` timestamp NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    KEY `contatos_notificacao_contrato_tenant_id_foreign` (`tenant_id`),
    CONSTRAINT `contatos_notificacao_contrato_tenant_id_foreign` FOREIGN KEY (`tenant_id`) REFERENCES `unidades` (`id`)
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

-- nome
--   Tipo: varchar(60)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- telefone
--   Tipo: varchar(11)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- ativo
--   Tipo: tinyint(1)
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