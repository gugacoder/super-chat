---
entity: candidato_assistido_contatos_emergenciais
type: entity
table_name: candidato_assistido_contatos_emergenciais
related_to:
  - candidato_assistidos
domain: pessoas
tags:
  - assistido
  - paciente
  - beneficiario
  - candidato
  - recrutamento
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: candidato_assistido_contatos_emergenciais
-- Banco: cia_beta
-- Total de registros: 34
-- Exportado em: 2025-10-22T22:10:32.928Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `candidato_assistido_contatos_emergenciais` (
    `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `nome` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `grau_parentesco` tinyint DEFAULT NULL,
    `origem_telefone` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '55',
    `numero_celular` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `numero_fixo` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `candidato_assistido_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    KEY `fk_candidato_assistido_contatos_emergenciais` (`candidato_assistido_id`),
    CONSTRAINT `fk_candidato_assistido_contatos_emergenciais` FOREIGN KEY (`candidato_assistido_id`) REFERENCES `candidato_assistidos` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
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

-- grau_parentesco
--   Tipo: tinyint
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- origem_telefone
--   Tipo: varchar(10)
--   Nulo: NO
--   Chave: N/A
--   Padrão: 55
--   Extra: N/A
--   Comentário: N/A

-- numero_celular
--   Tipo: varchar(20)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- numero_fixo
--   Tipo: varchar(20)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- candidato_assistido_id
--   Tipo: char(36)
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