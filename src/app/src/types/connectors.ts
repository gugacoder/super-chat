/**
 * Types for Connectors feature
 * Manages external integrations (GitLab, etc.)
 */

// ============================================
// Generic Connector Types (from n8n API)
// ============================================

/**
 * Connector item as returned by the API
 * Format: { name: "gitlab", access_token: "...last8chars" | null, access_token_issuer_url: "..." | null }
 */
export interface ConnectorItem {
  name: string
  access_token: string | null
  access_token_issuer_url: string | null
}

/**
 * Processed connector for UI display
 */
export interface Connector {
  name: string
  connected: boolean
  tokenSuffix: string | null
  displayName: string
  icon: 'gitlab' | 'github' | 'generic'
  description: string
  helpUrl?: string
}

// ============================================
// GitLab Specific
// ============================================

export interface GitLabTestResult {
  valid: boolean
  gitlab_user?: string
  gitlab_name?: string
  gitlab_id?: number
  reason?: string
}

// ============================================
// Generic Test Result
// ============================================

export interface ConnectorTestResult {
  valid: boolean
  user?: string
  name?: string
  id?: number | string
  reason?: string
}

// ============================================
// API Responses
// ============================================

/** GET /api/1/connectors */
export interface ListConnectorsResponse {
  code: number
  data: ConnectorItem[]
}

/** PATCH /api/1/connectors/:name */
export interface ConnectResponse {
  code: number
  message: string
}

/** DELETE /api/1/connectors/:name */
export interface DisconnectResponse {
  code: number
  message: string
}

/** POST /api/1/connectors/:name/test */
export interface TestConnectorResponse {
  code: number
  data: ConnectorTestResult
}

// ============================================
// Legacy types (deprecated - for backward compat)
// ============================================

/** @deprecated Use ConnectorItem instead */
export interface GitLabConnector {
  connected: boolean
  token_suffix: string | null
}

/** @deprecated Use Connector[] instead */
export interface ConnectorsData {
  gitlab: GitLabConnector
}

/** @deprecated Use ListConnectorsResponse instead */
export interface ConnectorsResponse {
  code: number
  data: ConnectorsData
}

/** @deprecated Use ConnectResponse instead */
export interface ConnectGitLabResponse {
  code: number
  data: {
    message: string
  }
}

/** @deprecated Use DisconnectResponse instead */
export interface DisconnectGitLabResponse {
  code: number
  data: {
    message: string
  }
}

/** @deprecated Use TestConnectorResponse instead */
export interface TestGitLabResponse {
  code: number
  data: GitLabTestResult
}

// ============================================
// Error Response
// ============================================

export interface ConnectorErrorResponse {
  code: number
  message: string
}
