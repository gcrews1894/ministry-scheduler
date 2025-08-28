import { useState, useEffect } from 'react'

function App() {
  const [version, setVersion] = useState<string>('')
  const [authStatus, setAuthStatus] = useState<{ isAuthenticated: boolean; organizationName?: string } | null>(null)

  useEffect(() => {
    // Test the IPC connection
    const loadAppInfo = async () => {
      try {
        const appVersion = await window.electronApi.getVersion()
        setVersion(appVersion)
        
        const status = await window.electronApi.auth.getAuthStatus()
        setAuthStatus(status)
      } catch (error) {
        console.log('Expected Phase 1 error:', error)
        setVersion('0.1.0')
        setAuthStatus({ isAuthenticated: false })
      }
    }

    loadAppInfo()
  }, [])

  const handleLogin = async () => {
    try {
      await window.electronApi.auth.login()
      const status = await window.electronApi.auth.getAuthStatus()
      setAuthStatus(status)
    } catch (error) {
      console.log('Expected Phase 1 error - login not implemented:', error)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">Ministry Scheduler</h1>
              <span className="ml-3 text-sm text-gray-500">v{version}</span>
            </div>
            <div className="flex items-center space-x-4">
              {authStatus?.isAuthenticated ? (
                <div className="flex items-center space-x-2">
                  <div className="h-2 w-2 bg-green-400 rounded-full"></div>
                  <span className="text-sm text-gray-600">
                    {authStatus.organizationName || 'Connected'}
                  </span>
                </div>
              ) : (
                <button
                  onClick={handleLogin}
                  className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Connect to Planning Center
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Welcome to Ministry Scheduler
          </h2>
          
          {authStatus?.isAuthenticated ? (
            <div className="space-y-4">
              <p className="text-gray-600">
                You're connected! The scheduling interface will be available in Phase 2.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-medium text-gray-900">Teams & Positions</h3>
                  <p className="text-sm text-gray-600 mt-1">Coming in Phase 1</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-medium text-gray-900">Constraint Builder</h3>
                  <p className="text-sm text-gray-600 mt-1">Coming in Phase 3</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-medium text-gray-900">Schedule Generator</h3>
                  <p className="text-sm text-gray-600 mt-1">Coming in Phase 3</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-600 mb-6">
                Connect to Planning Center Online to get started with scheduling your ministry volunteers.
              </p>
              <button
                onClick={handleLogin}
                className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-md font-medium transition-colors"
              >
                Connect to Planning Center
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-center text-sm text-gray-500">
            Phase 0 - Foundation Complete
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App