'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth-context'
import { Briefcase, User, LogOut, LayoutDashboard, Shield } from 'lucide-react'
import { useState } from 'react'

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth()
  const router = useRouter()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Briefcase className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-xl text-gray-900">
              Rozgaar<span className="text-blue-600">Hub</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/jobs" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">
              Browse Jobs
            </Link>

            {!user ? (
              <>
                <Link href="/login" className="text-sm font-medium text-gray-600 hover:text-blue-600">
                  Login
                </Link>
                <Link href="/register" className="btn-primary text-sm">
                  Get Started
                </Link>
              </>
            ) : (
              <>
                {isAdmin ? (
                  <Link href="/admin" className="flex items-center gap-1.5 text-sm font-medium text-purple-600 hover:text-purple-700">
                    <Shield className="w-4 h-4" />
                    Admin Panel
                  </Link>
                ) : (
                  <Link href="/dashboard" className="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-blue-600">
                    <LayoutDashboard className="w-4 h-4" />
                    Dashboard
                  </Link>
                )}
                <div className="flex items-center gap-3 pl-3 border-l border-gray-200">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-blue-600" />
                  </div>
                  <span className="text-sm font-medium text-gray-700">{user.name.split(' ')[0]}</span>
                  <button onClick={handleLogout} className="text-gray-400 hover:text-red-500 transition-colors">
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)}>
            <div className="w-5 h-0.5 bg-gray-600 mb-1" />
            <div className="w-5 h-0.5 bg-gray-600 mb-1" />
            <div className="w-5 h-0.5 bg-gray-600" />
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100 space-y-3">
            <Link href="/jobs" className="block text-sm font-medium text-gray-600 py-2">Browse Jobs</Link>
            {!user ? (
              <>
                <Link href="/login" className="block text-sm font-medium text-gray-600 py-2">Login</Link>
                <Link href="/register" className="block btn-primary text-sm text-center">Get Started</Link>
              </>
            ) : (
              <>
                <Link href={isAdmin ? '/admin' : '/dashboard'} className="block text-sm font-medium text-gray-600 py-2">
                  {isAdmin ? 'Admin Panel' : 'Dashboard'}
                </Link>
                <button onClick={handleLogout} className="block text-sm font-medium text-red-500 py-2">Logout</button>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}
