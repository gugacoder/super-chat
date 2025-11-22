---
entity: processo_admissional
type: entity
table_name: processo_admissional
related_to: []
domain: documentos
tags:
  - processo-admissional
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: processo_admissional
-- Banco: cia_beta
-- Total de registros: 291
-- Exportado em: 2025-10-22T22:12:27.388Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `processo_admissional` (
    `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `candidato_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `comunicar` tinyint DEFAULT NULL,
    `cadastro` tinyint DEFAULT NULL,
    `solicitar_documentos_admissao` tinyint DEFAULT NULL,
    `agendar_exame_admissional` tinyint DEFAULT NULL,
    `agendar_treinamento_onborading` tinyint DEFAULT NULL,
    `entregar_informativo` tinyint DEFAULT NULL,
    `contrato_termo` tinyint DEFAULT NULL,
    `assinaturas` tinyint DEFAULT NULL,
    `kit_boas_vindas` tinyint DEFAULT NULL,
    `folha_ponto` tinyint DEFAULT NULL,
    `check1` tinyint DEFAULT NULL,
    `check2` tinyint DEFAULT NULL,
    `arquivo_documentos_admissao` tinyint DEFAULT NULL,
    `contabilidade` tinyint DEFAULT NULL,
    `finalizado` tinyint DEFAULT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    `funcionario_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `checklist` tinyint DEFAULT NULL,
    `dupla_checagem` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
    `motivo_finalizado` tinyint DEFAULT NULL,
    `observacao_finalizado` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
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

-- comunicar
--   Tipo: tinyint
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- cadastro
--   Tipo: tinyint
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- solicitar_documentos_admissao
--   Tipo: tinyint
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- agendar_exame_admissional
--   Tipo: tinyint
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- agendar_treinamento_onborading
--   Tipo: tinyint
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- entregar_informativo
--   Tipo: tinyint
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- contrato_termo
--   Tipo: tinyint
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- assinaturas
--   Tipo: tinyint
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- kit_boas_vindas
--   Tipo: tinyint
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- folha_ponto
--   Tipo: tinyint
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- check1
--   Tipo: tinyint
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- check2
--   Tipo: tinyint
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- arquivo_documentos_admissao
--   Tipo: tinyint
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- contabilidade
--   Tipo: tinyint
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- finalizado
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

-- funcionario_id
--   Tipo: char(36)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- checklist
--   Tipo: tinyint
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- dupla_checagem
--   Tipo: text
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- motivo_finalizado
--   Tipo: tinyint
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- observacao_finalizado
--   Tipo: text
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A