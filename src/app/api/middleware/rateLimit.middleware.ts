import rateLimit from 'express-rate-limit';
import { BackboneErrorResponse } from '../types/auth.types';

const RATE_LIMIT_LOGIN_WINDOW_MS = parseInt(process.env.RATE_LIMIT_LOGIN_WINDOW_MS || '60000');
const RATE_LIMIT_LOGIN_MAX = parseInt(process.env.RATE_LIMIT_LOGIN_MAX || '5');

// SPEC-AU-SG-004 to 006: Rate limiting for login
export const loginRateLimiter = rateLimit({
  windowMs: RATE_LIMIT_LOGIN_WINDOW_MS, // Default: 1 minute
  max: RATE_LIMIT_LOGIN_MAX, // Default: 5 attempts
  standardHeaders: true, // Return rate limit info in `RateLimit-*` headers
  legacyHeaders: false, // Disable `X-RateLimit-*` headers

  message: {
    code: 'too_many_requests',
    message: 'Muitas tentativas de login. Tente novamente em 1 minuto.',
  } as BackboneErrorResponse,

  handler: (req, res) => {
    const ip = req.ip || 'unknown';
    console.warn('Rate limit exceeded', {
      ip,
      path: req.path,
      method: req.method,
    });

    const response: BackboneErrorResponse = {
      code: 'too_many_requests',
      message: 'Muitas tentativas de login. Tente novamente em 1 minuto.',
      details: {
        retryAfter: Math.ceil(RATE_LIMIT_LOGIN_WINDOW_MS / 1000), // seconds
      },
    };

    res.status(429).json(response);
  },

  skip: (req) => {
    // Skip rate limiting for health checks
    return req.path === '/health' || req.path === '/api/health';
  },
});

// General rate limiter for all other routes
export const generalRateLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 100, // 100 requests per minute
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    code: 'too_many_requests',
    message: 'Muitas requisições. Tente novamente mais tarde.',
  } as BackboneErrorResponse,
});
