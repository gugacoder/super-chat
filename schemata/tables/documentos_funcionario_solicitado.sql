---
entity: documentos_funcionario_solicitado
type: entity
table_name: documentos_funcionario_solicitado
related_to: []
domain: documentos
tags:
  - funcionario
  - colaborador
  - rh
  - documento
  - arquivo
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: documentos_funcionario_solicitado
-- Banco: cia_beta
-- Total de registros: 3554
-- Exportado em: 2025-10-22T22:11:22.297Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `documentos_funcionario_solicitado` (
    `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `candidato_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `documento` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `check` tinyint DEFAULT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    PRIMARY KEY (`id`)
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

-- candidato_id
--   Tipo: char(36)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- documento
--   Tipo: varchar(100)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- check
--   Tipo: tinyint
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