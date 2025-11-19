// Token management - SPEC-AU-ST-001 to 012
// Access token in sessionStorage, refresh token in localStorage

const ACCESS_TOKEN_KEY = 'primecare_access_token';
const REFRESH_TOKEN_KEY = 'primecare_refresh_token';

// SPEC-AU-ST-001: Access token in sessionStorage
// Using sessionStorage for persistence across page reloads but cleared on tab close
export const tokenManager = {
  // Access Token Management
  getAccessToken(): string | null {
    return sessionStorage.getItem(ACCESS_TOKEN_KEY);
  },

  setAccessToken(token: string): void {
    sessionStorage.setItem(ACCESS_TOKEN_KEY, token);
  },

  removeAccessToken(): void {
    sessionStorage.removeItem(ACCESS_TOKEN_KEY);
  },

  // Refresh Token Management
  // SPEC-AU-ST-006: Store in localStorage (less secure but convenient)
  getRefreshToken(): string | null {
    return localStorage.getItem(REFRESH_TOKEN_KEY);
  },

  setRefreshToken(token: string): void {
    localStorage.setItem(REFRESH_TOKEN_KEY, token);
  },

  removeRefreshToken(): void {
    localStorage.removeItem(REFRESH_TOKEN_KEY);
  },

  // Clear all tokens
  clearAll(): void {
    this.removeAccessToken();
    this.removeRefreshToken();
  },

  // Check if tokens exist
  hasTokens(): boolean {
    return this.getAccessToken() !== null && this.getRefreshToken() !== null;
  },

  // Get token expiration timestamp
  getTokenExpiration(token: string): number | null {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.exp * 1000; // Convert to milliseconds
    } catch {
      return null;
    }
  },

  // Check if token is expired
  isTokenExpired(token: string): boolean {
    const exp = this.getTokenExpiration(token);
    if (!exp) return true;

    return Date.now() >= exp;
  },

  // Check if token will expire soon (within threshold)
  willExpireSoon(token: string, thresholdMs: number = 60000): boolean {
    const exp = this.getTokenExpiration(token);
    if (!exp) return true;

    return Date.now() >= exp - thresholdMs;
  },
};
