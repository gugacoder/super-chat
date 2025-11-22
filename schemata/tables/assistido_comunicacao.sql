---
entity: assistido_comunicacao
type: entity
table_name: assistido_comunicacao
related_to:
  - assistidos
domain: comunicacao
tags:
  - assistido
  - paciente
  - beneficiario
  - comunicacao
  - mensagem
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: assistido_comunicacao
-- Banco: cia_beta
-- Total de registros: 307
-- Exportado em: 2025-10-22T22:10:24.116Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `assistido_comunicacao` (
    `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `assistido_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `whatsapp` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `nome` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `horario1` time DEFAULT NULL,
    `horario2` time DEFAULT NULL,
    `horario3` time DEFAULT NULL,
    `horario4` time DEFAULT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    `origem_telefone` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '55',
    PRIMARY KEY (`id`),
    KEY `assistido_comunicacao_assistido_id_foreign` (`assistido_id`),
    CONSTRAINT `assistido_comunicacao_assistido_id_foreign` FOREIGN KEY (`assistido_id`) REFERENCES `assistidos` (`id`) ON DELETE CASCADE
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

-- assistido_id
--   Tipo: char(36)
--   Nulo: NO
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- whatsapp
--   Tipo: varchar(20)
--   Nulo: NO
--   Chave: N/A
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

-- horario1
--   Tipo: time
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- horario2
--   Tipo: time
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- horario3
--   Tipo: time
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- horario4
--   Tipo: time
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

-- origem_telefone
--   Tipo: varchar(10)
--   Nulo: NO
--   Chave: N/A
--   Padrão: 55
--   Extra: N/A
--   Comentário: N/A