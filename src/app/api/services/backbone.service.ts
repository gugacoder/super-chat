import axios, { AxiosError } from 'axios';
import { AppError, BackboneError } from '../utils/errors';
import { joinUrl } from '../utils/url.js';
import type {
  LoginRequest,
  LoginResponse,
  RefreshRequest,
  RefreshResponse,
  LogoutRequest,
  LogoutResponse,
  LogoutAllResponse,
  BackboneErrorResponse,
} from '../types/auth.types';

// Usa o novo BACKBONE_N8N_PREFIX que já inclui /api/1
const BACKBONE_PREFIX = process.env.BACKBONE_N8N_PREFIX || 'https://n8n.cia.codr.studio/webhook/api/1';

const backboneClient = axios.create({
  baseURL: BACKBONE_PREFIX,
  // Sem timeout - permite requisições longas para agentes de IA
  headers: {
    'Content-Type': 'application/json',
  },
});

// SPEC-AU-AR-002: Backend acts as proxy to Backbone (n8n)
export class BackboneService {
  // SPEC-AU-RO-005: POST /api/1/auth/login
  static async login(data: LoginRequest): Promise<LoginResponse> {
    try {
      console.log('Backbone: Login request', {
        username: data.username,
        realm: data.realm,
        schema: data.schema,
      });

      const response = await backboneClient.post<LoginResponse>(
        '/auth/login',
        data
      );

      console.log('Backbone: Login successful', {
        username: data.username,
      });

      return response.data;
    } catch (error) {
      return this.handleError(error, 'login');
    }
  }

  // SPEC-AU-RO-006: POST /api/1/auth/refresh
  static async refresh(data: RefreshRequest): Promise<RefreshResponse> {
    try {
      console.log('Backbone: Refresh token request');

      const response = await backboneClient.post<RefreshResponse>(
        '/auth/refresh',
        data
      );

      console.log('Backbone: Refresh successful');

      return response.data;
    } catch (error) {
      return this.handleError(error, 'refresh');
    }
  }

  // SPEC-AU-RO-007: POST /api/1/auth/logout
  static async logout(data: LogoutRequest): Promise<LogoutResponse> {
    try {
      console.log('Backbone: Logout request');

      const response = await backboneClient.post<LogoutResponse>(
        '/auth/logout',
        data
      );

      console.log('Backbone: Logout successful');

      return response.data;
    } catch (error) {
      return this.handleError(error, 'logout');
    }
  }

  // SPEC-AU-RO-008: POST /api/1/auth/logout-all
  static async logoutAll(accessToken: string): Promise<LogoutAllResponse> {
    try {
      console.log('Backbone: Logout all request');

      const response = await backboneClient.post<LogoutAllResponse>(
        '/auth/logout-all',
        {},
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      console.log('Backbone: Logout all successful');

      return response.data;
    } catch (error) {
      return this.handleError(error, 'logout-all');
    }
  }

  private static handleError(error: unknown, operation: string): never {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError<BackboneErrorResponse>;

      if (axiosError.response) {
        // The request was made and the server responded with a status code
        // that falls out of the range of 2xx
        const { status, data } = axiosError.response;

        console.error(`Backbone: ${operation} failed`, {
          status,
          code: data.code,
          message: data.message,
        });

        throw new BackboneError(
          data.message || 'Erro na comunicação com o servidor',
          status,
          data.details
        );
      } else if (axiosError.request) {
        // The request was made but no response was received
        console.error(`Backbone: ${operation} - No response received`, {
          message: axiosError.message,
        });

        throw new BackboneError(
          'Servidor de autenticação indisponível. Tente novamente mais tarde.',
          503
        );
      } else {
        // Something happened in setting up the request that triggered an Error
        console.error(`Backbone: ${operation} - Request setup failed`, {
          message: axiosError.message,
        });

        throw new BackboneError(
          'Erro ao comunicar com servidor de autenticação',
          500
        );
      }
    }

    // Unknown error
    console.error(`Backbone: ${operation} - Unknown error`, {
      error: error instanceof Error ? error.message : 'Unknown error',
    });

    throw new BackboneError('Erro interno do servidor', 500);
  }
}
