import type { JWTPayload } from '../types/auth.types';

/**
 * Decode JWT token without verification
 * This is safe because the token was already validated by n8n Backbone
 * We're just extracting the payload for authorization checks
 */
export function decodeJWT(token: string): JWTPayload | null {
  try {
    // JWT format: header.payload.signature
    const parts = token.split('.');
    if (parts.length !== 3) {
      return null;
    }

    // Decode the payload (second part)
    const payload = parts[1];
    const decoded = Buffer.from(payload, 'base64').toString('utf-8');
    return JSON.parse(decoded) as JWTPayload;
  } catch (error) {
    return null;
  }
}

/**
 * Check if user has required role or is in email whitelist
 */
export function isAuthorized(
  payload: JWTPayload,
  allowedRoles: string[],
  allowedEmails: string[]
): boolean {
  // Check if email is in whitelist
  if (payload.email && allowedEmails.length > 0 && allowedEmails.includes(payload.email)) {
    return true;
  }

  // If no role restrictions are configured, allow everyone
  if (allowedRoles.length === 0 && allowedEmails.length === 0) {
    return true;
  }

  // Check if user has any of the allowed roles
  if (payload.roles && payload.roles.length > 0 && allowedRoles.length > 0) {
    return payload.roles.some((role) => allowedRoles.includes(role));
  }

  return false;
}
