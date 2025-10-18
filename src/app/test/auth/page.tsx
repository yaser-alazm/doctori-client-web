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

export default function AuthTestPage() {
  const { user, token, isAuthenticated, logout } = useAuth()
  const [testResults, setTestResults] = useState<TestResult[]>([])
  const [isRunning, setIsRunning] = useState(false)

  const demoCredentials = [
    { role: 'Admin', email: 'admin@doctori.com', password: 'password123' },
    { role: 'Doctor', email: 'dr.smith@doctori.com', password: 'password123' },
    { role: 'Patient', email: 'patient1@example.com', password: 'password123' },
  ]

  const runAuthTest = async (email: string, password: string, role: string) => {
    const testName = `Login as ${role}`

    // Update test status to pending
    setTestResults(prev => [...prev.filter(t => t.name !== testName), {
      name: testName,
      status: 'pending'
    }])

    try {
      const response = await api.post('/auth/login', { email, password })
      const { access_token, user: userData } = response.data

      setTestResults(prev => [...prev.filter(t => t.name !== testName), {
        name: testName,
        status: 'success',
        message: `Successfully logged in as ${userData.firstName} ${userData.lastName}`,
        data: { user: userData, token: access_token }
      }])

      toast.success(`Login test passed for ${role}`)
    } catch (error: any) {
      setTestResults(prev => [...prev.filter(t => t.name !== testName), {
        name: testName,
        status: 'error',
        message: error.response?.data?.message || 'Login failed'
      }])

      toast.error(`Login test failed for ${role}`)
    }
  }

  const runApiTests = async () => {
    if (!isAuthenticated) {
      toast.error('Please login first to run API tests')
      return
    }

    setIsRunning(true)
    const tests = [
      {
        name: 'Get Dashboard Stats',
        endpoint: '/admin/dashboard/stats',
        method: 'GET'
      },
      {
        name: 'Get Users List',
        endpoint: '/admin/users?page=1&limit=5',
        method: 'GET'
      },
      {
        name: 'Get System Health',
        endpoint: '/admin/system/health',
        method: 'GET'
      },
      {
        name: 'Get Doctor Stats',
        endpoint: '/admin/doctors/stats',
        method: 'GET'
      }
    ]

    for (const test of tests) {
      setTestResults(prev => [...prev.filter(t => t.name !== test.name), {
        name: test.name,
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

        setTestResults(prev => [...prev.filter(t => t.name !== test.name), {
          name: test.name,
          status: 'success',
          message: `API call successful`,
          data: response.data
        }])

        toast.success(`${test.name} passed`)
      } catch (error: any) {
        setTestResults(prev => [...prev.filter(t => t.name !== test.name), {
          name: test.name,
          status: 'error',
          message: error.response?.data?.message || 'API call failed'
        }])

        toast.error(`${test.name} failed`)
      }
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
              <h1 className="text-xl font-semibold">Authentication Testing</h1>
            </div>
            {isAuthenticated && (
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-600">
                  Logged in as: {user?.firstName} ({user?.userType})
                </span>
                <button
                  onClick={logout}
                  className="btn btn-secondary btn-sm"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Authentication Tests */}
            <div className="card">
              <div className="card-header">
                <h3 className="text-lg font-semibold">Authentication Tests</h3>
                <p className="text-sm text-gray-600">
                  Test login functionality with different user roles
                </p>
              </div>
              <div className="card-content">
                <div className="space-y-3">
                  {demoCredentials.map((cred, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-medium text-sm">{cred.role}</div>
                        <div className="text-xs text-gray-500">{cred.email}</div>
                      </div>
                      <button
                        onClick={() => runAuthTest(cred.email, cred.password, cred.role)}
                        className="btn btn-primary btn-sm"
                      >
                        Test Login
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* API Tests */}
            <div className="card">
              <div className="card-header">
                <h3 className="text-lg font-semibold">API Endpoint Tests</h3>
                <p className="text-sm text-gray-600">
                  Test admin API endpoints (requires authentication)
                </p>
              </div>
              <div className="card-content">
                <div className="space-y-3">
                  <button
                    onClick={runApiTests}
                    disabled={!isAuthenticated || isRunning}
                    className="btn btn-primary btn-md w-full"
                  >
                    {isRunning ? 'Running Tests...' : 'Run All API Tests'}
                  </button>

                  {!isAuthenticated && (
                    <p className="text-sm text-yellow-600 bg-yellow-50 p-3 rounded-lg">
                      Please login first to run API tests
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Test Results */}
          {testResults.length > 0 && (
            <div className="mt-6">
              <div className="card">
                <div className="card-header">
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-semibold">Test Results</h3>
                    <button
                      onClick={clearResults}
                      className="btn btn-secondary btn-sm"
                    >
                      Clear Results
                    </button>
                  </div>
                </div>
                <div className="card-content">
                  <div className="space-y-3">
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
                </div>
              </div>
            </div>
          )}

          {/* Current Auth Status */}
          <div className="mt-6">
            <div className="card">
              <div className="card-header">
                <h3 className="text-lg font-semibold">Current Authentication Status</h3>
              </div>
              <div className="card-content">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm font-medium text-gray-700">Authentication Status</div>
                    <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      isAuthenticated ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {isAuthenticated ? 'Authenticated' : 'Not Authenticated'}
                    </div>
                  </div>

                  {user && (
                    <>
                      <div>
                        <div className="text-sm font-medium text-gray-700">User Type</div>
                        <div className="text-sm text-gray-900">{user.userType}</div>
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-700">User Name</div>
                        <div className="text-sm text-gray-900">{user.firstName} {user.lastName}</div>
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-700">Email</div>
                        <div className="text-sm text-gray-900">{user.email}</div>
                      </div>
                    </>
                  )}

                  {token && (
                    <div className="md:col-span-2">
                      <div className="text-sm font-medium text-gray-700">JWT Token</div>
                      <div className="text-xs text-gray-500 font-mono break-all bg-gray-100 p-2 rounded mt-1">
                        {token.substring(0, 50)}...
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
