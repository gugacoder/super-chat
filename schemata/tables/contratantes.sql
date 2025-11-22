---
entity: contratantes
type: entity
table_name: contratantes
related_to:
  - unidades
domain: pessoas
tags:
  - contratantes
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: contratantes
-- Banco: cia_beta
-- Total de registros: 257
-- Exportado em: 2025-10-22T22:11:06.030Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `contratantes` (
    `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `nome` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `sexo` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `data_nascimento` date NOT NULL,
    `num_celular` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `email` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `rg` varchar(15) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `cpf` varchar(15) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `cep` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `logradouro` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `num_residencia` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `cidade` varchar(35) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `bairro` varchar(40) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `estado` char(2) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `complemento` varchar(45) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `tenant_id` bigint unsigned NOT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    `cnpj` varchar(18) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `ativo` tinyint(1) NOT NULL DEFAULT '1',
    `matricula` bigint unsigned NOT NULL AUTO_INCREMENT,
    PRIMARY KEY (`id`),
    UNIQUE KEY `contratantes_email_unique` (`email`),
    UNIQUE KEY `contratantes_matricula_unique` (`matricula`),
    UNIQUE KEY `matricula` (`matricula`),
    UNIQUE KEY `contratantes_cpf_unique` (`cpf`),
    KEY `contratantes_tenant_id_foreign` (`tenant_id`),
    CONSTRAINT `contratantes_tenant_id_foreign` FOREIGN KEY (`tenant_id`) REFERENCES `unidades` (`id`)
) ENGINE = InnoDB AUTO_INCREMENT = 315 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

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
--   Tipo: varchar(50)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- sexo
--   Tipo: char(1)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- data_nascimento
--   Tipo: date
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- num_celular
--   Tipo: varchar(20)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- email
--   Tipo: varchar(60)
--   Nulo: NO
--   Chave: UNI
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- rg
--   Tipo: varchar(15)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- cpf
--   Tipo: varchar(15)
--   Nulo: YES
--   Chave: UNI
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- cep
--   Tipo: varchar(10)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- logradouro
--   Tipo: varchar(100)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- num_residencia
--   Tipo: varchar(10)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- cidade
--   Tipo: varchar(35)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- bairro
--   Tipo: varchar(40)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- estado
--   Tipo: char(2)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- complemento
--   Tipo: varchar(45)
--   Nulo: YES
--   Chave: N/A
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

-- cnpj
--   Tipo: varchar(18)
--   Nulo: YES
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

-- matricula
--   Tipo: bigint unsigned
--   Nulo: NO
--   Chave: UNI
--   Padrão: NULL
--   Extra: auto_increment
--   Comentário: N/A