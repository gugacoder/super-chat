import { Request, Response, NextFunction } from 'express';
import { isAuthorized } from '../utils/jwt';

const ALLOWED_ROLES = (process.env.ALLOWED_ROLES || '').split(',').filter(Boolean);
const ALLOWED_EMAILS = (process.env.ALLOWED_EMAILS || '').split(',').filter(Boolean);

/**
 * Middleware to validate user authorization after successful authentication
 * This middleware should be applied AFTER the backbone returns a successful login response
 * It validates if the user has the required role or is in the email whitelist
 */
export function validateLoginAuthorization(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  // This middleware intercepts the response to validate the JWT payload
  // before sending it to the client

  const originalJson = res.json.bind(res);

  res.json = function (body: any) {
    // n8n returns: { code: 200, data: { access_token, payload, ... } }
    // Only validate successful login responses (code 200)
    if (body.code === 200 && body.data?.access_token && body.data?.payload) {
      const { payload } = body.data;

      // DEBUG: Log what we're checking
      console.log('Auth: Validating authorization', {
        email: payload.email,
        userRoles: payload.roles,
        allowedRoles: ALLOWED_ROLES,
        allowedEmails: ALLOWED_EMAILS,
      });

      // Check authorization
      const authorized = isAuthorized(
        payload,
        ALLOWED_ROLES,
        ALLOWED_EMAILS
      );

      console.log('Auth: Authorization result', { authorized });

      if (!authorized) {
        console.warn('Auth: Access denied', {
          email: payload.email,
          roles: payload.roles,
          allowedRoles: ALLOWED_ROLES,
          allowedEmails: ALLOWED_EMAILS,
          ip: req.ip,
        });

        // Return 403 Forbidden
        return originalJson({
          code: 403,
          message:
            'Acesso negado. Apenas usuários com perfil Administrador ou Dono da Franquia podem acessar este sistema.',
          error: 'access_denied_by_role',
        });
      }

      // User is authorized, log success
      console.log('Auth: Access granted', {
        email: payload.email,
        roles: payload.roles,
        ip: req.ip,
      });
    }

    // Continue with original response
    return originalJson(body);
  };

  next();
}

/**
 * Middleware to extract authentication token from cookies or Authorization header
 * Adds the token to req object for use in protected routes
 */
export function extractAuthToken(
  req: Request & { token?: string },
  res: Response,
  next: NextFunction
): void {
  // Priority: Cookie > Authorization header
  const tokenFromCookie = req.cookies?.access_token;
  const tokenFromHeader = req.headers.authorization?.replace('Bearer ', '');

  const token = tokenFromCookie || tokenFromHeader;

  if (!token) {
    return res.status(401).json({
      code: 401,
      message: 'Token de autenticação não encontrado',
      error: 'missing_auth_token',
    });
  }

  // Attach token to request for downstream use
  req.token = token;

  console.log('Auth: Token extracted', {
    source: tokenFromCookie ? 'cookie' : 'header',
    ip: req.ip,
  });

  next();
}
