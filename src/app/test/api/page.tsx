'use client'

import { useAuth } from '@/contexts/AuthContext'
import { api } from '@/lib/api'
import Link from 'next/link'
import { useState } from 'react'
import toast from 'react-hot-toast'

interface TestResult {
  name: string
  status: 'pending' | 'success' | 'error'
  message?: string
  data?: any
}

export default function ApiTestPage() {
  const { isAuthenticated } = useAuth()
  const [testResults, setTestResults] = useState<TestResult[]>([])
  const [isRunning, setIsRunning] = useState(false)

  const apiTests = [
    {
      name: 'Health Check',
      endpoint: '/health',
      method: 'GET',
      requiresAuth: false
    },
    {
      name: 'Dashboard Stats',
      endpoint: '/admin/dashboard/stats',
      method: 'GET',
      requiresAuth: true
    },
    {
      name: 'Users List',
      endpoint: '/admin/users?page=1&limit=5',
      method: 'GET',
      requiresAuth: true
    },
    {
      name: 'System Health',
      endpoint: '/admin/system/health',
      method: 'GET',
      requiresAuth: true
    },
    {
      name: 'Doctor Stats',
      endpoint: '/admin/doctors/stats',
      method: 'GET',
      requiresAuth: true
    },
    {
      name: 'User Analytics',
      endpoint: '/admin/analytics/users',
      method: 'GET',
      requiresAuth: true
    }
  ]

  const runSingleTest = async (test: typeof apiTests[0]) => {
    const testName = test.name

    setTestResults(prev => [...prev.filter(t => t.name !== testName), {
      name: testName,
      status: 'pending'
    }])

    try {
      let response
      if (test.method === 'GET') {
        response = await api.get(test.endpoint)
      } else if (test.method === 'POST') {
        response = await api.post(test.endpoint)
      } else if (test.method === 'PUT') {
        response = await api.put(test.endpoint)
      } else if (test.method === 'DELETE') {
        response = await api.delete(test.endpoint)
      } else {
        throw new Error(`Unsupported method: ${test.method}`)
      }

      setTestResults(prev => [...prev.filter(t => t.name !== testName), {
        name: testName,
        status: 'success',
        message: `API call successful (${response.status})`,
        data: response.data
      }])

      toast.success(`${testName} passed`)
    } catch (error: any) {
      setTestResults(prev => [...prev.filter(t => t.name !== testName), {
        name: testName,
        status: 'error',
        message: error.response?.data?.message || error.message || 'API call failed'
      }])

      toast.error(`${testName} failed`)
    }
  }

  const runAllTests = async () => {
    setIsRunning(true)

    for (const test of apiTests) {
      if (test.requiresAuth && !isAuthenticated) {
        setTestResults(prev => [...prev.filter(t => t.name !== test.name), {
          name: test.name,
          status: 'error',
          message: 'Authentication required'
        }])
        continue
      }

      await runSingleTest(test)
      // Small delay between tests
      await new Promise(resolve => setTimeout(resolve, 500))
    }

    setIsRunning(false)
  }

  const clearResults = () => {
    setTestResults([])
  }

  const getStatusColor = (status: TestResult['status']) => {
    switch (status) {
      case 'success': return 'text-green-600 bg-green-100'
      case 'error': return 'text-red-600 bg-red-100'
      case 'pending': return 'text-yellow-600 bg-yellow-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/" className="text-primary-600 hover:text-primary-700">
                ← Back to Dashboard
              </Link>
              <h1 className="text-xl font-semibold">API Testing</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                isAuthenticated ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
              }`}>
                {isAuthenticated ? 'Authenticated' : 'Not Authenticated'}
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {/* Test Controls */}
          <div className="card mb-6">
            <div className="card-header">
              <h3 className="text-lg font-semibold">API Test Controls</h3>
              <p className="text-sm text-gray-600">
                Test various API endpoints and their responses
              </p>
            </div>
            <div className="card-content">
              <div className="flex space-x-4">
                <button
                  onClick={runAllTests}
                  disabled={isRunning}
                  className="btn btn-primary btn-md"
                >
                  {isRunning ? 'Running Tests...' : 'Run All Tests'}
                </button>
                <button
                  onClick={clearResults}
                  className="btn btn-secondary btn-md"
                >
                  Clear Results
                </button>
              </div>

              {!isAuthenticated && (
                <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    ⚠️ Some tests require authentication. Please login first for complete testing.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Available Tests */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="card">
              <div className="card-header">
                <h3 className="text-lg font-semibold">Available API Tests</h3>
              </div>
              <div className="card-content">
                <div className="space-y-3">
                  {apiTests.map((test, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-medium text-sm">{test.name}</div>
                        <div className="text-xs text-gray-500">
                          {test.method} {test.endpoint}
                        </div>
                        {test.requiresAuth && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800 mt-1">
                            Requires Auth
                          </span>
                        )}
                      </div>
                      <button
                        onClick={() => runSingleTest(test)}
                        disabled={test.requiresAuth && !isAuthenticated}
                        className="btn btn-primary btn-sm"
                      >
                        Test
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Test Results */}
            <div className="card">
              <div className="card-header">
                <h3 className="text-lg font-semibold">Test Results</h3>
                <p className="text-sm text-gray-600">
                  {testResults.length} tests completed
                </p>
              </div>
              <div className="card-content">
                {testResults.length === 0 ? (
                  <p className="text-gray-500 text-center py-4">No tests run yet</p>
                ) : (
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {testResults.map((result, index) => (
                      <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                        <div className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(result.status)}`}>
                          {result.status}
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-sm">{result.name}</div>
                          {result.message && (
                            <div className="text-sm text-gray-600 mt-1">{result.message}</div>
                          )}
                          {result.data && (
                            <details className="mt-2">
                              <summary className="text-xs text-gray-500 cursor-pointer">
                                View Response Data
                              </summary>
                              <pre className="mt-2 text-xs bg-white p-2 rounded border overflow-auto max-h-32">
                                {JSON.stringify(result.data, null, 2)}
                              </pre>
                            </details>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* API Documentation */}
          <div className="card">
            <div className="card-header">
              <h3 className="text-lg font-semibold">API Documentation</h3>
            </div>
            <div className="card-content">
              <div className="prose max-w-none">
                <h4>Available Endpoints:</h4>
                <ul>
                  <li><code>GET /health</code> - Health check (no auth required)</li>
                  <li><code>POST /auth/login</code> - User authentication</li>
                  <li><code>GET /admin/dashboard/stats</code> - Dashboard statistics</li>
                  <li><code>GET /admin/users</code> - User management</li>
                  <li><code>GET /admin/system/health</code> - System health status</li>
                  <li><code>GET /admin/doctors/stats</code> - Doctor statistics</li>
                  <li><code>GET /admin/analytics/users</code> - User analytics</li>
                </ul>

                <h4>Authentication:</h4>
                <p>Most admin endpoints require a valid JWT token in the Authorization header:</p>
                <pre className="bg-gray-100 p-2 rounded text-sm">
                  Authorization: Bearer YOUR_JWT_TOKEN
                </pre>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
