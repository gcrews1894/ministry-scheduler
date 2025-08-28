/**
 * Security configuration and validation for Electron app
 */

import { app, session, BrowserWindow } from 'electron'

/**
 * Configure security headers and policies
 */
export function configureSecurityHeaders(): void {
  // Set security headers for all requests
  session.defaultSession.webRequest.onHeadersReceived((details, callback) => {
    callback({
      responseHeaders: {
        ...details.responseHeaders,
        'Content-Security-Policy': [
          "default-src 'self'; " +
          "script-src 'self'; " +
          "style-src 'self' 'unsafe-inline'; " +
          "img-src 'self' data: https:; " +
          "font-src 'self' data:; " +
          "connect-src 'self'; " +
          "object-src 'none'; " +
          "frame-src 'none'; " +
          "base-uri 'self'; " +
          "form-action 'none';"
        ],
        'X-Content-Type-Options': ['nosniff'],
        'X-Frame-Options': ['DENY'],
        'X-XSS-Protection': ['1; mode=block'],
        'Referrer-Policy': ['strict-origin-when-cross-origin']
      }
    })
  })
}

/**
 * Configure session permissions and security
 */
export function configureSessionSecurity(): void {
  // Block permission requests that we don't need
  session.defaultSession.setPermissionRequestHandler((_webContents, permission, callback) => {
    const allowedPermissions = [
      'notifications', // For scheduling reminders (future feature)
    ]
    
    const isAllowed = allowedPermissions.includes(permission)
    console.log(`Permission request for ${permission}: ${isAllowed ? 'granted' : 'denied'}`)
    callback(isAllowed)
  })

  // Block insecure certificate validation bypass
  session.defaultSession.setCertificateVerifyProc((_request, callback) => {
    callback(-2) // Use Chromium's certificate verification
  })
}

/**
 * Configure web security for all windows
 */
export function configureWebSecurity(): void {
  app.on('web-contents-created', (_event, contents) => {
    // Prevent navigation to external URLs
    contents.on('will-navigate', (event, url) => {
      const parsedUrl = new URL(url)
      
      // Allow localhost for OAuth redirect in development
      if (parsedUrl.protocol === 'http:' && parsedUrl.hostname === 'localhost') {
        return // Allow OAuth callback
      }
      
      // Allow https for Planning Center OAuth
      if (parsedUrl.protocol === 'https:' && parsedUrl.hostname === 'api.planningcenteronline.com') {
        return // Allow PCO API calls
      }
      
      // Block all other navigation
      event.preventDefault()
      console.log('Blocked navigation to:', url)
    })

    // Prevent new window creation
    contents.setWindowOpenHandler(({ url }) => {
      console.log('Blocked new window creation:', url)
      return { action: 'deny' }
    })

    // Remove unsafe features
    contents.on('did-attach-webview', (_event, webContents) => {
      // Block webview usage
      webContents.destroy()
    })
  })
}

/**
 * Initialize all security configurations
 */
export function initializeSecurity(): void {
  configureSecurityHeaders()
  configureSessionSecurity()
  configureWebSecurity()
  
  console.log('Security configuration initialized')
}