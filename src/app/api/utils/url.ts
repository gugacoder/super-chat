/**
 * URL utilities para construção segura de endpoints
 */

/**
 * Junta base URL com path evitando barras duplas
 *
 * @param base - URL base (pode terminar com ou sem /)
 * @param path - Path a ser anexado (pode começar com ou sem /)
 * @returns URL completa normalizada
 *
 * @example
 * joinUrl('https://api.com/v1', '/users') // 'https://api.com/v1/users'
 * joinUrl('https://api.com/v1/', 'users') // 'https://api.com/v1/users'
 * joinUrl('https://api.com/v1/', '/users') // 'https://api.com/v1/users'
 */
export function joinUrl(base: string, path: string): string {
  // Remove trailing slash from base
  const normalizedBase = base.replace(/\/+$/, '')

  // Remove leading slash from path
  const normalizedPath = path.replace(/^\/+/, '')

  // Join with single slash
  return `${normalizedBase}/${normalizedPath}`
}
