/**
 * Main process entry point for Ministry Scheduler
 */

import { app, BrowserWindow } from 'electron'
import { resolve } from 'node:path'
import { electronApp, optimizer } from '@electron-toolkit/utils'
import { createMainWindow } from './window.js'
import { registerIpcHandlers } from './ipc/handlers.js'
import { initializeSecurity } from './security.js'

let mainWindow: BrowserWindow | null = null

function createWindow(): void {
  mainWindow = createMainWindow()
}

// This method will be called when Electron has finished initialization
app.whenReady().then(() => {
  // Set app user model id for windows
  electronApp.setAppUserModelId('com.ministry-scheduler')

  // Initialize security configuration first
  initializeSecurity()

  // Register IPC handlers after security setup
  registerIpcHandlers()

  // Default open or close DevTools by F12 in development
  // and ignore CommandOrControl + R in production.
  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  createWindow()

  app.on('activate', function () {
    // On macOS it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

// Quit when all windows are closed, except on macOS
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

// Security: Prevent new window creation
app.on('web-contents-created', (_, contents) => {
  contents.on('new-window', (event, url) => {
    event.preventDefault()
    console.log('Blocked new window creation:', url)
  })
})

// Handle protocol for OAuth redirects (will be implemented in Phase 1)
if (process.defaultApp) {
  if (process.argv.length >= 2) {
    app.setAsDefaultProtocolClient('ministry-scheduler', process.execPath, [
      resolve(process.argv[1])
    ])
  }
} else {
  app.setAsDefaultProtocolClient('ministry-scheduler')
}

// Single instance lock
const gotTheLock = app.requestSingleInstanceLock()

if (!gotTheLock) {
  app.quit()
} else {
  app.on('second-instance', () => {
    // Someone tried to run a second instance, focus our window instead
    if (mainWindow) {
      if (mainWindow.isMinimized()) {
        mainWindow.restore()
      }
      mainWindow.focus()
    }
  })
}