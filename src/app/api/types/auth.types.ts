/**
 * Authentication Types - Backend
 * Tipos para autenticação baseados em cia-primecare-specs
 */

// ============================================================================
// Request Types
// ============================================================================

export interface LoginRequest {
  username: string;
  password: string;
  realm?: string;
  schema?: string;
  rememberMe?: boolean;
}

export interface RefreshRequest {
  refresh_token: string;
}

export interface LogoutRequest {
  refresh_token: string;
}

// ============================================================================
// Response Types
// ============================================================================

export interface JWTPayload {
  sub: string;        // User ID
  iss: string;        // Issuer
  aud: string;        // Audience
  exp: number;        // Expiration timestamp
  iat: number;        // Issued at timestamp
  jti: string;        // JWT ID
  tenant: number[];   // Tenant IDs
  roles: string[];    // User roles
  name: string;       // User name
  email: string;      // User email
}

export interface AuthTokens {
  access_token: string;
  refresh_token: string;
  token_type: 'Bearer';
  payload: JWTPayload;
}

export interface LoginResponse {
  code: number;
  data: AuthTokens;
}

export interface RefreshResponse {
  code: number;
  data: AuthTokens;
}

export interface LogoutResponse {
  code: number;
  message: string;
}

export interface LogoutAllResponse {
  code: number;
  message: string;
  sessions_revoked?: number;
}

// ============================================================================
// Error Types
// ============================================================================

export interface BackboneErrorResponse {
  code: number | string;
  message: string;
  details?: any;
}

export class AppError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public code?: string,
    public details?: any
  ) {
    super(message);
    this.name = 'AppError';
    Error.captureStackTrace(this, this.constructor);
  }
}

export class ValidationError extends AppError {
  constructor(message: string, details?: any) {
    super(400, message, 'validation_error', details);
    this.name = 'ValidationError';
  }
}

export class UnauthorizedError extends AppError {
  constructor(message: string = 'Não autorizado', details?: any) {
    super(401, message, 'unauthorized', details);
    this.name = 'UnauthorizedError';
  }
}

export class ForbiddenError extends AppError {
  constructor(message: string = 'Acesso negado', details?: any) {
    super(403, message, 'forbidden', details);
    this.name = 'ForbiddenError';
  }
}

export class BackboneError extends AppError {
  constructor(message: string, statusCode: number = 500, details?: any) {
    super(statusCode, message, 'backbone_error', details);
    this.name = 'BackboneError';
  }
}
