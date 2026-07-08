'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth-context'
import { adminApi } from '@/lib/api'
import { AdminStats } from '@/types'
import Link from 'next/link'
import toast from 'react-hot-toast'
import {
  Briefcase, Users, FileText, ToggleRight,
  ChevronRight, BarChart3, Shield
} from 'lucide-react'

export default function AdminDashboardPage() {
  const { user, isAdmin, isLoading } = useAuth()
  const router = useRouter()
  const [stats, setStats] = useState<AdminStats | null>(null)
  const [loadingStats, setLoadingStats] = useState(true)

  useEffect(() => {
    if (!isLoading) {
      if (!user) { router.push('/login'); return }
      if (!isAdmin) { router.push('/dashboard'); return }
    }
    if (isAdmin) loadStats()
  }, [user, isAdmin, isLoading])

  const loadStats = async () => {
    try {
      const res = await adminApi.getStats()
      setStats(res.data)
    } catch {
      toast.error('Failed to load stats')
    } finally {
      setLoadingStats(false)
    }
  }

  if (isLoading || loadingStats) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600" />
      </div>
    )
  }

  const statCards = [
    { label: 'Total Jobs', value: stats?.totalJobs ?? 0, icon: Briefcase, color: 'bg-blue-50 text-blue-600', href: '/admin/jobs' },
    { label: 'Active Jobs', value: stats?.activeJobs ?? 0, icon: ToggleRight, color: 'bg-green-50 text-green-600', href: '/admin/jobs' },
    { label: 'Applications', value: stats?.totalApplications ?? 0, icon: FileText, color: 'bg-orange-50 text-orange-600', href: '/admin/applications' },
    { label: 'Registered Users', value: stats?.totalUsers ?? 0, icon: Users, color: 'bg-purple-50 text-purple-600', href: '/admin/users' },
  ]

  const quickLinks = [
    { href: '/admin/jobs', label: 'Manage Jobs', desc: 'Add, edit, delete job listings', icon: Briefcase, color: 'text-blue-600' },
    { href: '/admin/applications', label: 'Applications', desc: 'View applicants, shortlist, reject', icon: FileText, color: 'text-orange-600' },
    { href: '/admin/users', label: 'Users', desc: 'View and manage registered users', icon: Users, color: 'text-purple-600' },
  ]

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
          <Shield className="w-5 h-5 text-purple-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-500 text-sm">Manage RozgaarHub platform</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map(({ label, value, icon: Icon, color, href }) => (
          <Link key={label} href={href}>
            <div className="card p-5 hover:shadow-md transition-all hover:border-gray-300 cursor-pointer">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="text-2xl font-bold text-gray-900">{value.toLocaleString()}</div>
              <div className="text-sm text-gray-500 mt-1">{label}</div>
            </div>
          </Link>
        ))}
      </div>

      {/* Overview */}
      {stats && (
        <div className="card p-5 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-4 h-4 text-gray-500" />
            <h2 className="font-semibold text-gray-900">Platform Overview</h2>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-green-50 rounded-xl">
              <div className="text-lg font-bold text-green-700">{stats.activeJobs}</div>
              <div className="text-xs text-green-600 mt-0.5">Active job listings</div>
            </div>
            <div className="p-4 bg-gray-50 rounded-xl">
              <div className="text-lg font-bold text-gray-700">{stats.inactiveJobs}</div>
              <div className="text-xs text-gray-500 mt-0.5">Inactive listings</div>
            </div>
          </div>
          {stats.totalJobs > 0 && (
            <div className="mt-4">
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>Active jobs</span>
                <span>{Math.round((stats.activeJobs / stats.totalJobs) * 100)}%</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-500 rounded-full transition-all"
                  style={{ width: `${(stats.activeJobs / stats.totalJobs) * 100}%` }}
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* Quick Links */}
      <h2 className="font-semibold text-gray-900 mb-3">Quick Actions</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {quickLinks.map(({ href, label, desc, icon: Icon, color }) => (
          <Link key={href} href={href}>
            <div className="card p-5 hover:shadow-md hover:border-gray-300 transition-all cursor-pointer group">
              <Icon className={`w-6 h-6 mb-3 ${color}`} />
              <div className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">{label}</div>
              <div className="text-sm text-gray-500 mt-1">{desc}</div>
              <ChevronRight className="w-4 h-4 text-gray-400 mt-3 group-hover:text-blue-600 transition-colors" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
