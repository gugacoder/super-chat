---
entity: whatsapp_messages
type: entity
table_name: whatsapp_messages
related_to:
  - whatsapp_contacts
  - whatsapp_messages
  - unidades
domain: comunicacao
tags:
  - whatsapp-messages
created_at: 2025-11-18
modified_at: 2025-11-18
---

-- ============================================
-- Tabela: whatsapp_messages
-- Banco: cia_beta
-- Total de registros: 50547
-- Exportado em: 2025-10-22T22:13:06.823Z
-- ============================================

-- Estrutura da tabela

CREATE TABLE `whatsapp_messages` (
    `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `message_id` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `wa_id` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `phone_number` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `user_name` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `message_text` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
    `message_type` enum(
        'text',
        'image',
        'video',
        'audio',
        'document',
        'location',
        'contacts',
        'sticker',
        'interactive',
        'button'
    ) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `direction` enum('sent', 'received') CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
    `status` enum(
        'pending',
        'sent',
        'delivered',
        'read',
        'failed'
    ) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `error_code` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `error_message` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
    `conversation_id` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `reply_to_message_id` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `is_template` tinyint(1) NOT NULL DEFAULT '0',
    `template_name` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `template_header` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `template_body` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
    `template_footer` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `filename` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `sender_contact_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `receiver_contact_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `sent_at` timestamp NULL DEFAULT NULL,
    `received_at` timestamp NULL DEFAULT NULL,
    `tenant_id` bigint unsigned NOT NULL,
    `created_at` timestamp NULL DEFAULT NULL,
    `updated_at` timestamp NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    UNIQUE KEY `whatsapp_messages_message_id_unique` (`message_id`),
    KEY `whatsapp_messages_tenant_id_foreign` (`tenant_id`),
    KEY `whatsapp_messages_sender_contact_id_foreign` (`sender_contact_id`),
    KEY `whatsapp_messages_receiver_contact_id_foreign` (`receiver_contact_id`),
    KEY `idx_wa_id` (`wa_id`),
    KEY `idx_conversation_id` (`conversation_id`),
    KEY `whatsapp_messages_reply_to_message_id_foreign` (`reply_to_message_id`),
    CONSTRAINT `whatsapp_messages_receiver_contact_id_foreign` FOREIGN KEY (`receiver_contact_id`) REFERENCES `whatsapp_contacts` (`id`) ON DELETE CASCADE,
    CONSTRAINT `whatsapp_messages_reply_to_message_id_foreign` FOREIGN KEY (`reply_to_message_id`) REFERENCES `whatsapp_messages` (`message_id`) ON DELETE SET NULL,
    CONSTRAINT `whatsapp_messages_sender_contact_id_foreign` FOREIGN KEY (`sender_contact_id`) REFERENCES `whatsapp_contacts` (`id`) ON DELETE CASCADE,
    CONSTRAINT `whatsapp_messages_tenant_id_foreign` FOREIGN KEY (`tenant_id`) REFERENCES `unidades` (`id`)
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

-- message_id
--   Tipo: varchar(191)
--   Nulo: YES
--   Chave: UNI
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- wa_id
--   Tipo: varchar(20)
--   Nulo: NO
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- phone_number
--   Tipo: varchar(20)
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- user_name
--   Tipo: varchar(191)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- message_text
--   Tipo: text
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- message_type
--   Tipo: enum('text','image','video','audio','document','location','contacts','sticker','interactive','button')
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- direction
--   Tipo: enum('sent','received')
--   Nulo: NO
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- status
--   Tipo: enum('pending','sent','delivered','read','failed')
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- error_code
--   Tipo: varchar(10)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- error_message
--   Tipo: text
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- conversation_id
--   Tipo: varchar(191)
--   Nulo: YES
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- reply_to_message_id
--   Tipo: varchar(191)
--   Nulo: YES
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- is_template
--   Tipo: tinyint(1)
--   Nulo: NO
--   Chave: N/A
--   Padrão: 0
--   Extra: N/A
--   Comentário: N/A

-- template_name
--   Tipo: varchar(191)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- template_header
--   Tipo: varchar(191)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- template_body
--   Tipo: text
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- template_footer
--   Tipo: varchar(191)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- filename
--   Tipo: varchar(191)
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- sender_contact_id
--   Tipo: char(36)
--   Nulo: YES
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- receiver_contact_id
--   Tipo: char(36)
--   Nulo: YES
--   Chave: MUL
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- sent_at
--   Tipo: timestamp
--   Nulo: YES
--   Chave: N/A
--   Padrão: NULL
--   Extra: N/A
--   Comentário: N/A

-- received_at
--   Tipo: timestamp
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