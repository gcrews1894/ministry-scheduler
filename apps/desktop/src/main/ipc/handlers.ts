/**
 * IPC handlers for secure communication between main and renderer
 * Organized by feature area with proper error handling
 */

import { ipcMain, app } from 'electron'

/**
 * Register all IPC handlers
 */
export function registerIpcHandlers(): void {
  registerAppHandlers()
  registerAuthHandlers()
  registerPcoHandlers() 
  registerSchedulerHandlers()
  registerFileHandlers()
  registerDevHandlers()
}

/**
 * App-level handlers
 */
function registerAppHandlers(): void {
  ipcMain.handle('app:get-version', () => {
    return app.getVersion()
  })
}

/**
 * Authentication handlers (Phase 1 implementation)
 */
function registerAuthHandlers(): void {
  ipcMain.handle('auth:login', async () => {
    throw new Error('Authentication login - Implementation will be added in Phase 1')
  })

  ipcMain.handle('auth:logout', async () => {
    throw new Error('Authentication logout - Implementation will be added in Phase 1')
  })

  ipcMain.handle('auth:get-status', async () => {
    throw new Error('Authentication status check - Implementation will be added in Phase 1')
  })
}

/**
 * Planning Center Online API handlers (Phase 1 implementation)
 */
function registerPcoHandlers(): void {
  ipcMain.handle('pco:get-teams', async () => {
    throw new Error('PCO get teams - Implementation will be added in Phase 1')
  })

  ipcMain.handle('pco:get-team-positions', async (_event, teamId: string) => {
    throw new Error(`PCO get team positions for ${teamId} - Implementation will be added in Phase 1`)
  })

  ipcMain.handle('pco:get-team-members', async (_event, teamId: string) => {
    throw new Error(`PCO get team members for ${teamId} - Implementation will be added in Phase 1`)
  })

  ipcMain.handle('pco:get-plans', async (_event, startDate: string, endDate: string) => {
    throw new Error(`PCO get plans ${startDate} to ${endDate} - Implementation will be added in Phase 1`)
  })

  ipcMain.handle('pco:get-plan-times', async (_event, planId: string) => {
    throw new Error(`PCO get plan times for ${planId} - Implementation will be added in Phase 1`)
  })

  ipcMain.handle('pco:get-assignments', async (_event, planId: string, planTimeId: string) => {
    throw new Error(`PCO get assignments for plan ${planId}, time ${planTimeId} - Implementation will be added in Phase 1`)
  })

  ipcMain.handle('pco:create-assignments', async (_event, planId: string, planTimeId: string, assignments: any[]) => {
    throw new Error(`PCO create assignments for plan ${planId}, time ${planTimeId} - Implementation will be added in Phase 1`)
  })

  ipcMain.handle('pco:get-blockouts', async (_event, personIds: string[], startDate: string, endDate: string) => {
    throw new Error(`PCO get blockouts for ${personIds.length} people ${startDate} to ${endDate} - Implementation will be added in Phase 1`)
  })
}

/**
 * Scheduling engine handlers (Phase 3 implementation)
 */
function registerSchedulerHandlers(): void {
  ipcMain.handle('scheduler:generate', async (_event, problem: any) => {
    throw new Error('Schedule generation - Implementation will be added in Phase 3')
  })

  ipcMain.handle('scheduler:validate', async (_event, problem: any) => {
    throw new Error('Schedule validation - Implementation will be added in Phase 3')
  })
}

/**
 * File operation handlers (Phase 4 implementation)
 */
function registerFileHandlers(): void {
  ipcMain.handle('files:export-csv', async (_event, data: any[], filename: string) => {
    throw new Error(`CSV export ${filename} - Implementation will be added in Phase 4`)
  })

  ipcMain.handle('files:select-export-path', async () => {
    throw new Error('File path selection - Implementation will be added in Phase 4')
  })
}

/**
 * Development utility handlers
 */
function registerDevHandlers(): void {
  ipcMain.handle('dev:open-devtools', async () => {
    // This could work immediately for development
    const windows = require('electron').BrowserWindow.getAllWindows()
    if (windows.length > 0) {
      windows[0].webContents.openDevTools()
    }
  })

  ipcMain.handle('dev:reload', async () => {
    // This could work immediately for development
    const windows = require('electron').BrowserWindow.getAllWindows()
    if (windows.length > 0) {
      windows[0].reload()
    }
  })
}