/**
 * JWT utility functions
 *
 * Provides helpers for working with JWT tokens without requiring full validation.
 * Used for extracting expiration times to synchronize cookie lifetimes with JWT lifetimes.
 */

import jwt from 'jsonwebtoken';

interface JWTPayload {
  exp?: number;      // Expiration timestamp (Unix seconds)
  email?: string;    // User email
  roles?: string[];  // User roles
  [key: string]: any;
}

/**
 * Decodes a JWT token and returns its payload (without signature verification)
 *
 * @param token - The JWT token to decode
 * @returns Decoded payload object or null if invalid
 */
export function decodeJWT(token: string | undefined | null): JWTPayload | null {
  if (!token || typeof token !== 'string') {
    return null;
  }

  try {
    const decoded = jwt.decode(token);

    if (!decoded || typeof decoded === 'string') {
      return null;
    }

    return decoded as JWTPayload;
  } catch (error) {
    console.error('Failed to decode JWT:', error instanceof Error ? error.message : 'unknown error');
    return null;
  }
}

/**
 * Extracts the maxAge (in milliseconds) from a JWT token based on its exp claim
 *
 * This allows synchronizing cookie expiration with JWT expiration, ensuring
 * the cookie doesn't expire before the JWT itself expires.
 *
 * @param token - The JWT token to extract expiration from
 * @param fallbackMs - Fallback duration in milliseconds if token is invalid (default: 7 days)
 * @returns maxAge in milliseconds (time until token expires)
 */
export function extractMaxAge(token: string | undefined | null, fallbackMs: number = 7 * 24 * 60 * 60 * 1000): number {
  const payload = decodeJWT(token);

  if (!payload || !payload.exp || typeof payload.exp !== 'number') {
    console.warn('JWT missing or invalid exp claim, using fallback maxAge');
    return fallbackMs;
  }

  // Convert Unix timestamp (seconds) to milliseconds and subtract current time
  const expirationMs = payload.exp * 1000;
  const nowMs = Date.now();
  const maxAge = expirationMs - nowMs;

  // Ensure maxAge is positive (token hasn't expired yet)
  if (maxAge <= 0) {
    console.warn('JWT token has already expired, using fallback maxAge');
    return fallbackMs;
  }

  return maxAge;
}

/**
 * Gets the expiration timestamp (Date object) from a JWT token
 *
 * @param token - The JWT token
 * @returns Date object representing when the token expires, or null if invalid
 */
export function getExpirationDate(token: string | undefined | null): Date | null {
  const payload = decodeJWT(token);

  if (!payload || !payload.exp) {
    return null;
  }

  return new Date(payload.exp * 1000);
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
