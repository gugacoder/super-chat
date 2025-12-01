import { Router, Request, Response } from 'express';
import { BackboneService } from '../services/backbone.service';
import { validateLoginAuthorization } from '../middleware/auth.middleware';
import { validateLoginRequest, validateRefreshRequest, handleError } from '../utils/errors';
import { extractMaxAge } from '../utils/jwt.utils';
import type {
  LoginRequest,
} from '../types/auth.types';

const router = Router();

// SPEC-AU-RO-001 to 004: All routes use /api/1/auth/ prefix, POST method, JSON

// SPEC-AU-RO-005: POST /api/1/auth/login
router.post('/login', validateLoginAuthorization, async (req: Request, res: Response) => {
  try {
    const { username, password, realm, schema, rememberMe } = req.body as LoginRequest;

    // SPEC-AU-LI-007: Validate presence of username and password
    validateLoginRequest(username, password);

    // Log request (without password!)
    console.log('Auth: Login request', {
      username,
      realm,
      schema,
      ip: req.ip,
    });

    // SPEC-AU-LI-008: Forward request to Backbone
    const result = await BackboneService.login({
      username,
      password,
      realm,
      schema,
    });

    // SPEC-AU-LI-009: Set HTTP-only cookies for tokens
    // Se rememberMe = true: cookie persistente (dura o tempo do JWT)
    // Se rememberMe = false/undefined: session cookie (expira ao fechar browser)
    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict' as const,
    };

    if (result.data?.access_token) {
      res.cookie('access_token', result.data.access_token, {
        ...cookieOptions,
        ...(rememberMe && { maxAge: extractMaxAge(result.data.access_token) }),
      });
    }

    if (result.data?.refresh_token) {
      res.cookie('refresh_token', result.data.refresh_token, {
        ...cookieOptions,
        ...(rememberMe && { maxAge: extractMaxAge(result.data.refresh_token) }),
      });
    }

    // Salvar preferência rememberMe em cookie separado (para uso no refresh)
    res.cookie('remember_me', rememberMe ? 'true' : 'false', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 30 * 24 * 60 * 60 * 1000, // 30 dias (sempre persistente)
    });

    res.json(result);
  } catch (error) {
    handleError(error, res);
  }
});

// SPEC-AU-RO-006: POST /api/1/auth/refresh
router.post('/refresh', async (req: Request, res: Response) => {
  try {
    // SPEC-AU-RF-001: Accept refresh_token in body
    // SPEC-AU-RF-002: Can also accept in HTTP-only cookie
    const refreshToken = req.body.refresh_token || req.cookies?.refresh_token;

    validateRefreshRequest(refreshToken);

    console.log('Auth: Refresh request', { ip: req.ip });

    // SPEC-AU-RF-005: Forward to Backbone
    const result = await BackboneService.refresh({
      refresh_token: refreshToken,
    });

    // SPEC-AU-RF-006: Update HTTP-only cookies with new tokens
    // Respeitar preferência rememberMe do login original
    const rememberMe = req.cookies?.remember_me === 'true';
    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict' as const,
    };

    if (result.data?.access_token) {
      res.cookie('access_token', result.data.access_token, {
        ...cookieOptions,
        ...(rememberMe && { maxAge: extractMaxAge(result.data.access_token) }),
      });
    }

    if (result.data?.refresh_token) {
      res.cookie('refresh_token', result.data.refresh_token, {
        ...cookieOptions,
        ...(rememberMe && { maxAge: extractMaxAge(result.data.refresh_token) }),
      });
    }

    res.json(result);
  } catch (error) {
    handleError(error, res);
  }
});

// SPEC-AU-RO-007: POST /api/1/auth/logout
router.post('/logout', async (req: Request, res: Response) => {
  try {
    // SPEC-AU-LO-001: Accept refresh_token in body
    // SPEC-AU-LO-002: Can also accept in HTTP-only cookie
    const refreshToken = req.body.refresh_token || req.cookies?.refresh_token;

    validateRefreshRequest(refreshToken);

    console.log('Auth: Logout request', { ip: req.ip });

    // SPEC-AU-LO-004: Forward to Backbone
    const result = await BackboneService.logout({
      refresh_token: refreshToken,
    });

    // SPEC-AU-LO-005: Clear HTTP-only cookies
    res.clearCookie('access_token');
    res.clearCookie('refresh_token');
    res.clearCookie('remember_me');

    res.json(result);
  } catch (error) {
    handleError(error, res);
  }
});

// SPEC-AU-RO-008: POST /api/1/auth/logout-all
router.post('/logout-all', async (req: Request, res: Response) => {
  try {
    // SPEC-AU-LA-002: Accept access_token in Authorization header
    // SPEC-AU-LA-003: Or in cookie
    // SPEC-AU-LA-001: Or in body
    const authHeader = req.headers.authorization;
    const accessToken =
      authHeader?.replace('Bearer ', '') ||
      req.body.access_token ||
      req.cookies?.access_token;

    if (!accessToken) {
      return res.status(401).json({
        code: 'missing_access_token',
        message: 'Access token é obrigatório',
      });
    }

    console.log('Auth: Logout all request', { ip: req.ip });

    // SPEC-AU-LA-007: Forward to Backbone
    const result = await BackboneService.logoutAll(accessToken);

    // SPEC-AU-LA-008: Clear HTTP-only cookies
    res.clearCookie('access_token');
    res.clearCookie('refresh_token');
    res.clearCookie('remember_me');

    return res.json(result);
  } catch (error) {
    return handleError(error, res);
  }
});

export default router;
