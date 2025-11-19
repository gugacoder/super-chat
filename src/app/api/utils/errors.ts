import { Response } from 'express';
import { BackboneErrorResponse, AppError, ValidationError, BackboneError } from '../types/auth.types';

export { AppError, ValidationError, BackboneError };

export function handleError(error: unknown, res: Response): void {
  if (error instanceof AppError) {
    // Known application error
    const response: BackboneErrorResponse = {
      code: error.code || 'error',
      message: error.message,
      details: error.details,
    };

    console.error('Application error', {
      statusCode: error.statusCode,
      code: error.code,
      message: error.message,
      details: error.details,
    });

    res.status(error.statusCode).json(response);
    return;
  }

  // Unknown error - log with stack trace
  console.error('Unknown error', {
    error: error instanceof Error ? error.message : 'Unknown error',
    stack: error instanceof Error ? error.stack : undefined,
  });

  // Don't expose internal errors in production
  const response: BackboneErrorResponse = {
    code: 'internal_server_error',
    message: 'Erro interno do servidor. Tente novamente mais tarde.',
  };

  res.status(500).json(response);
}

export function validateLoginRequest(username: unknown, password: unknown): void {
  // SPEC-AU-LI-007: Validate presence of username and password
  if (!username || !password) {
    throw new ValidationError('Username e password são obrigatórios');
  }

  // Validate types
  if (typeof username !== 'string' || typeof password !== 'string') {
    throw new ValidationError('Username e password devem ser strings');
  }

  // Validate not empty after trim
  if (!username.trim() || !password.trim()) {
    throw new ValidationError('Username e password não podem estar vazios');
  }
}

export function validateRefreshRequest(refreshToken: unknown): void {
  if (!refreshToken) {
    throw new ValidationError('Refresh token é obrigatório');
  }

  if (typeof refreshToken !== 'string') {
    throw new ValidationError('Refresh token deve ser uma string');
  }
}
