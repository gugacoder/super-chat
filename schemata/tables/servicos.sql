---
entity: servicos
type: entity
table_name: servicos
related_to:
  - unidades
domain: sistema
tags:
  - servicos
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: servicos
-- Banco: cia_beta
-- Total de registros: 879
-- Exportado em: 2025-10-22T22:12:45.295Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `servicos` (
    `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `tenant_id` bigint unsigned NOT NULL,
    `nome` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `atendimento` varchar(2) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `tempo` int DEFAULT NULL,
    `diurno` tinyint NOT NULL,
    `noturno` tinyint NOT NULL,
    `valor` decimal(10, 2) NOT NULL,
    `ativo` tinyint NOT NULL,
    `dias_combinar` tinyint NOT NULL,
    `feriados` tinyint NOT NULL,
    `segunda` tinyint NOT NULL,
    `terca` tinyint NOT NULL,
    `quarta` tinyint NOT NULL,
    `quinta` tinyint NOT NULL,
    `sexta` tinyint NOT NULL,
    `sabado` tinyint NOT NULL,
    `domingo` tinyint NOT NULL,
    `horas_semanais_44` tinyint NOT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    `identificador` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `vezes_semana` varchar(3) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `deleted_at` timestamp NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    KEY `servicos_tenant_id_foreign` (`tenant_id`),
    CONSTRAINT `servicos_tenant_id_foreign` FOREIGN KEY (`tenant_id`) REFERENCES `unidades` (`id`)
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

-- nome
--   Tipo: varchar(150)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- atendimento
--   Tipo: varchar(2)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- tempo
--   Tipo: int
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- diurno
--   Tipo: tinyint
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- noturno
--   Tipo: tinyint
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- valor
--   Tipo: decimal(10,2)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- ativo
--   Tipo: tinyint
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- dias_combinar
--   Tipo: tinyint
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- feriados
--   Tipo: tinyint
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- segunda
--   Tipo: tinyint
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- terca
--   Tipo: tinyint
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- quarta
--   Tipo: tinyint
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- quinta
--   Tipo: tinyint
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- sexta
--   Tipo: tinyint
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- sabado
--   Tipo: tinyint
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- domingo
--   Tipo: tinyint
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- horas_semanais_44
--   Tipo: tinyint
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

-- identificador
--   Tipo: varchar(30)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- vezes_semana
--   Tipo: varchar(3)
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