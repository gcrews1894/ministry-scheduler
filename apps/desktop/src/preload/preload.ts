/**
 * Preload script - secure IPC bridge between main and renderer
 * Exposes limited, typed API to renderer process
 */

import { contextBridge, ipcRenderer } from 'electron'

// Define the API that will be exposed to renderer
export interface ElectronApi {
  // App info
  getVersion: () => Promise<string>
  
  // Authentication (Phase 1)
  auth: {
    login: () => Promise<{ success: boolean; error?: string }>
    logout: () => Promise<void>
    getAuthStatus: () => Promise<{ isAuthenticated: boolean; organizationName?: string }>
  }

  // PCO Services API (Phase 1) 
  pco: {
    getTeams: () => Promise<any>
    getTeamPositions: (teamId: string) => Promise<any>
    getTeamMembers: (teamId: string) => Promise<any>
    getPlans: (startDate: string, endDate: string) => Promise<any>
    getPlanTimes: (planId: string) => Promise<any>
    getAssignments: (planId: string, planTimeId: string) => Promise<any>
    createAssignments: (planId: string, planTimeId: string, assignments: any[]) => Promise<any>
    getBlockouts: (personIds: string[], startDate: string, endDate: string) => Promise<any>
  }

  // Scheduling (Phase 3)
  scheduler: {
    generateSchedule: (problem: any) => Promise<any>
    validateProblem: (problem: any) => Promise<{ isValid: boolean; errors: string[] }>
  }

  // File operations
  files: {
    exportCsv: (data: any[], filename: string) => Promise<{ success: boolean; path?: string }>
    selectExportPath: () => Promise<string | null>
  }

  // Development utilities
  dev: {
    openDevTools: () => void
    reload: () => void
  }
}

// Implementation - all methods will throw "Phase X" errors until implemented
const electronApi: ElectronApi = {
  getVersion: () => ipcRenderer.invoke('app:get-version'),
  
  auth: {
    login: () => ipcRenderer.invoke('auth:login'),
    logout: () => ipcRenderer.invoke('auth:logout'),
    getAuthStatus: () => ipcRenderer.invoke('auth:get-status')
  },

  pco: {
    getTeams: () => ipcRenderer.invoke('pco:get-teams'),
    getTeamPositions: (teamId: string) => ipcRenderer.invoke('pco:get-team-positions', teamId),
    getTeamMembers: (teamId: string) => ipcRenderer.invoke('pco:get-team-members', teamId),
    getPlans: (startDate: string, endDate: string) => ipcRenderer.invoke('pco:get-plans', startDate, endDate),
    getPlanTimes: (planId: string) => ipcRenderer.invoke('pco:get-plan-times', planId),
    getAssignments: (planId: string, planTimeId: string) => ipcRenderer.invoke('pco:get-assignments', planId, planTimeId),
    createAssignments: (planId: string, planTimeId: string, assignments: any[]) => 
      ipcRenderer.invoke('pco:create-assignments', planId, planTimeId, assignments),
    getBlockouts: (personIds: string[], startDate: string, endDate: string) => 
      ipcRenderer.invoke('pco:get-blockouts', personIds, startDate, endDate)
  },

  scheduler: {
    generateSchedule: (problem: any) => ipcRenderer.invoke('scheduler:generate', problem),
    validateProblem: (problem: any) => ipcRenderer.invoke('scheduler:validate', problem)
  },

  files: {
    exportCsv: (data: any[], filename: string) => ipcRenderer.invoke('files:export-csv', data, filename),
    selectExportPath: () => ipcRenderer.invoke('files:select-export-path')
  },

  dev: {
    openDevTools: () => ipcRenderer.invoke('dev:open-devtools'),
    reload: () => ipcRenderer.invoke('dev:reload')
  }
}

// Expose the API to renderer process
if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electronApi', electronApi)
  } catch (error) {
    console.error('Failed to expose electronApi:', error)
  }
} else {
  // Fallback for when context isolation is disabled (not recommended)
  ;(window as any).electronApi = electronApi
}

// Type declaration for renderer process
declare global {
  interface Window {
    electronApi: ElectronApi
  }
}