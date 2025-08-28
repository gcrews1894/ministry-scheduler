/**
 * IPC channel types and interfaces
 * Ensures type safety between preload and main process
 */

// IPC Channel names - centralized for consistency
export const IPC_CHANNELS = {
  // App
  APP_GET_VERSION: 'app:get-version',
  
  // Authentication
  AUTH_LOGIN: 'auth:login',
  AUTH_LOGOUT: 'auth:logout', 
  AUTH_GET_STATUS: 'auth:get-status',
  
  // PCO API
  PCO_GET_TEAMS: 'pco:get-teams',
  PCO_GET_TEAM_POSITIONS: 'pco:get-team-positions',
  PCO_GET_TEAM_MEMBERS: 'pco:get-team-members',
  PCO_GET_PLANS: 'pco:get-plans',
  PCO_GET_PLAN_TIMES: 'pco:get-plan-times',
  PCO_GET_ASSIGNMENTS: 'pco:get-assignments',
  PCO_CREATE_ASSIGNMENTS: 'pco:create-assignments',
  PCO_GET_BLOCKOUTS: 'pco:get-blockouts',
  
  // Scheduler
  SCHEDULER_GENERATE: 'scheduler:generate',
  SCHEDULER_VALIDATE: 'scheduler:validate',
  
  // Files
  FILES_EXPORT_CSV: 'files:export-csv',
  FILES_SELECT_EXPORT_PATH: 'files:select-export-path',
  
  // Development
  DEV_OPEN_DEVTOOLS: 'dev:open-devtools',
  DEV_RELOAD: 'dev:reload'
} as const

// Type for all valid IPC channels
export type IpcChannel = typeof IPC_CHANNELS[keyof typeof IPC_CHANNELS]

// Auth types
export interface AuthStatus {
  isAuthenticated: boolean
  organizationName?: string
}

export interface AuthLoginResult {
  success: boolean
  error?: string
}

// File operation types
export interface CsvExportResult {
  success: boolean
  path?: string
  error?: string
}

// Scheduler types (will reference @ministry-scheduler/core in Phase 3)
export interface ScheduleValidationResult {
  isValid: boolean
  errors: string[]
}