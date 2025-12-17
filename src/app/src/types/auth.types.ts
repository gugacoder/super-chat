// Authentication types for frontend

export interface LoginCredentials {
  username: string;
  password: string;
  realm?: string;
  schema?: string;
  rememberMe?: boolean;
}

export interface LoginResponse {
  code: number;
  data: {
    access_token: string;
    refresh_token: string;
    token_type: string;
    payload: TokenPayload;
  };
}

export interface TokenPayload {
  sub: string; // userId
  iss: string; // issuer
  aud: string; // audience
  exp: number; // expiration timestamp
  iat: number; // issued at timestamp
  jti: string; // JWT ID
  tenant: number[]; // tenant IDs
  roles: string[]; // user roles
  name: string; // user name
  email: string; // user email
}

export interface RefreshResponse {
  code: number;
  data: {
    access_token: string;
    refresh_token: string;
    token_type: string;
    payload: TokenPayload;
  };
}

export interface LogoutResponse {
  code: number;
  message: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  roles: string[];
  tenants: number[];
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  logoutAll: () => Promise<void>;
  refreshToken: () => Promise<void>;
  isSetupAdmin: boolean;
}
