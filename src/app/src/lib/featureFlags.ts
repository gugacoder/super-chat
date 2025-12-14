/**
 * Feature Flags centralizadas da aplicação
 *
 * Todas as feature flags devem ser definidas aqui para evitar duplicação
 * e facilitar o gerenciamento de funcionalidades.
 */

/** Habilita o sistema de notificações */
export const NOTIFICATIONS_ENABLED = import.meta.env.VITE_NOTIFICATIONS_ENABLED === 'true'

/** Habilita o sistema de jornada de onboarding */
export const JOURNEY_ENABLED = import.meta.env.VITE_JOURNEY_ENABLED === 'true'

/** Habilita o sistema de sugestões de perguntas */
export const SUGGESTIONS_ENABLED = import.meta.env.VITE_SUGGESTIONS_ENABLED === 'true'

/** Habilita o botão flutuante (FAB) */
export const FAB_ENABLED = import.meta.env.VITE_FAB_ENABLED !== 'false'
