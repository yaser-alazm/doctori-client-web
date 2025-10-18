'use client'

import { useAuth } from '@/contexts/AuthContext'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function HomePage() {
  const { user, isAuthenticated, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login')
    }
  }, [isAuthenticated, isLoading, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-primary-600">Doctori Platform</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                Welcome, {user?.firstName} {user?.lastName}
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                {user?.userType}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Welcome Card */}
            <div className="card">
              <div className="card-header">
                <h3 className="text-lg font-semibold">Welcome to Doctori</h3>
              </div>
              <div className="card-content">
                <p className="text-gray-600">
                  You are logged in as a <strong>{user?.userType}</strong>.
                  Access your personalized dashboard and manage your medical appointments.
                </p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="card">
              <div className="card-header">
                <h3 className="text-lg font-semibold">Quick Actions</h3>
              </div>
              <div className="card-content">
                <div className="space-y-3">
                  {user?.userType === 'ADMIN' && (
                    <>
                      <Link href="/admin/dashboard" className="btn btn-primary btn-md w-full">
                        Admin Dashboard
                      </Link>
                      <Link href="/admin/users" className="btn btn-secondary btn-md w-full">
                        Manage Users
                      </Link>
                    </>
                  )}
                  {user?.userType === 'DOCTOR' && (
                    <>
                      <Link href="/doctor/dashboard" className="btn btn-primary btn-md w-full">
                        Doctor Dashboard
                      </Link>
                      <Link href="/doctor/appointments" className="btn btn-secondary btn-md w-full">
                        My Appointments
                      </Link>
                    </>
                  )}
                  {user?.userType === 'PATIENT' && (
                    <>
                      <Link href="/patient/dashboard" className="btn btn-primary btn-md w-full">
                        Patient Dashboard
                      </Link>
                      <Link href="/patient/appointments" className="btn btn-secondary btn-md w-full">
                        Book Appointment
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* System Status */}
            <div className="card">
              <div className="card-header">
                <h3 className="text-lg font-semibold">System Status</h3>
              </div>
              <div className="card-content">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">API Status</span>
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Online
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Database</span>
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Connected
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Testing Section */}
          <div className="mt-8">
            <div className="card">
              <div className="card-header">
                <h3 className="text-lg font-semibold">Authentication Testing</h3>
              </div>
              <div className="card-content">
                <p className="text-gray-600 mb-4">
                  Test your authentication and API endpoints with the testing tools below.
                </p>
                <div className="flex space-x-4">
                  <Link href="/test/auth" className="btn btn-primary btn-md">
                    Authentication Tests
                  </Link>
                  <Link href="/test/api" className="btn btn-secondary btn-md">
                    API Tests
                  </Link>
                  <Link href="/test/admin" className="btn btn-secondary btn-md">
                    Admin Tests
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}





