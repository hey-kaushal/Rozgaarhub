'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth-context'
import { userApi, applyApi } from '@/lib/api'
import { Application, STATUS_COLORS, AREA_LABELS } from '@/types'
import toast from 'react-hot-toast'
import Link from 'next/link'
import {
  User, Briefcase, FileText, Lock,
  Upload, ExternalLink, CheckCircle, XCircle, Clock
} from 'lucide-react'
import { format } from 'date-fns'

type Tab = 'applied' | 'profile' | 'resume' | 'password'

const STATUS_ICONS = {
  APPLIED: <Clock className="w-3.5 h-3.5" />,
  SHORTLISTED: <CheckCircle className="w-3.5 h-3.5" />,
  REJECTED: <XCircle className="w-3.5 h-3.5" />,
}

export default function DashboardPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [tab, setTab] = useState<Tab>('applied')
  const [applications, setApplications] = useState<Application[]>([])
  const [profile, setProfile] = useState<any>(null)
  const [loadingData, setLoadingData] = useState(true)

  // Resume upload state
  const [resumeFile, setResumeFile] = useState<File | null>(null)
  const [uploadingResume, setUploadingResume] = useState(false)

  // Password state
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' })
  const [changingPassword, setChangingPassword] = useState(false)

  useEffect(() => {
    if (!isLoading && !user) { router.push('/login'); return }
    if (user) loadData()
  }, [user, isLoading])

  const loadData = async () => {
    setLoadingData(true)
    try {
      const [appsRes, profileRes] = await Promise.all([
        applyApi.getMyApplications(),
        userApi.getProfile(),
      ])
      setApplications(appsRes.data)
      setProfile(profileRes.data)
    } catch (err) {
      toast.error('Failed to load dashboard data')
    } finally {
      setLoadingData(false)
    }
  }

  const handleResumeUpload = async () => {
    if (!resumeFile) { toast.error('Please select a PDF file'); return }
    setUploadingResume(true)
    try {
      const fd = new FormData()
      fd.append('resume', resumeFile)
      await userApi.updateResume(fd)
      toast.success('Resume updated successfully!')
      setResumeFile(null)
      loadData()
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to upload resume')
    } finally {
      setUploadingResume(false)
    }
  }

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault()
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error('New passwords do not match'); return
    }
    if (passwordForm.newPassword.length < 6) {
      toast.error('Password must be at least 6 characters'); return
    }
    setChangingPassword(true)
    try {
      await userApi.changePassword({
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      })
      toast.success('Password changed successfully!')
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' })
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to change password')
    } finally {
      setChangingPassword(false)
    }
  }

  if (isLoading || loadingData) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
      </div>
    )
  }

  const TABS = [
    { id: 'applied' as Tab, label: 'Applied Jobs', icon: Briefcase, count: applications.length },
    { id: 'profile' as Tab, label: 'My Profile', icon: User },
    { id: 'resume' as Tab, label: 'Resume', icon: FileText },
    { id: 'password' as Tab, label: 'Password', icon: Lock },
  ]

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">My Dashboard</h1>
        <p className="text-gray-500 mt-1">Welcome back, {user?.name}</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Sidebar Tabs */}
        <div className="md:w-56 flex-shrink-0">
          <div className="card p-2 space-y-1">
            {TABS.map(({ id, label, icon: Icon, count }) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-left ${
                  tab === id
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span className="flex-1">{label}</span>
                {count !== undefined && (
                  <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                    tab === id ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-500'
                  }`}>{count}</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">

          {/* ── Applied Jobs ──────────────────────────── */}
          {tab === 'applied' && (
            <div className="space-y-3">
              {applications.length === 0 ? (
                <div className="card p-12 text-center">
                  <Briefcase className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <h3 className="font-semibold text-gray-700 mb-2">No applications yet</h3>
                  <p className="text-sm text-gray-500 mb-4">Start applying to jobs to track them here</p>
                  <Link href="/jobs" className="btn-primary text-sm inline-block">Browse Jobs</Link>
                </div>
              ) : (
                applications.map(app => (
                  <div key={app.id} className="card p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-sm font-bold text-blue-600 flex-shrink-0">
                          {app.company.charAt(0)}
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-semibold text-gray-900 truncate">{app.jobTitle}</h3>
                          <p className="text-sm text-gray-500">{app.company} · {AREA_LABELS[app.area] || app.area}</p>
                          <p className="text-xs text-gray-400 mt-1">
                            Applied {format(new Date(app.appliedAt), 'dd MMM yyyy')}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span className={`badge flex items-center gap-1 ${STATUS_COLORS[app.status]}`}>
                          {STATUS_ICONS[app.status]}
                          {app.status.charAt(0) + app.status.slice(1).toLowerCase()}
                        </span>
                        <Link href={`/jobs/${app.jobId}`} className="text-gray-400 hover:text-blue-600">
                          <ExternalLink className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* ── Profile ───────────────────────────────── */}
          {tab === 'profile' && profile && (
            <div className="card p-6">
              <h2 className="font-semibold text-gray-900 mb-5">My Profile</h2>
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-100">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-xl font-bold text-blue-600">
                  {profile.name?.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900">{profile.name}</h3>
                  <p className="text-gray-500 text-sm">{profile.email}</p>
                  <span className="badge bg-blue-100 text-blue-700 mt-1">{profile.role}</span>
                </div>
              </div>
              <div className="space-y-4">
                {[
                  { label: 'Full Name', value: profile.name },
                  { label: 'Email Address', value: profile.email },
                  { label: 'Phone Number', value: profile.phone || 'Not provided' },
                  { label: 'Member Since', value: profile.createdAt ? format(new Date(profile.createdAt), 'dd MMMM yyyy') : '—' },
                  { label: 'Resume', value: profile.resumeUrl ? 'Uploaded' : 'Not uploaded' },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between py-2 border-b border-gray-50 last:border-0">
                    <span className="text-sm text-gray-500">{label}</span>
                    <span className="text-sm font-medium text-gray-900">{value}</span>
                  </div>
                ))}
              </div>
              {profile.resumeUrl && (
                <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm text-blue-600 hover:underline font-medium">
                  <FileText className="w-4 h-4" /> View Current Resume
                </a>
              )}
            </div>
          )}

          {/* ── Resume ────────────────────────────────── */}
          {tab === 'resume' && (
            <div className="card p-6">
              <h2 className="font-semibold text-gray-900 mb-2">Update Resume</h2>
              <p className="text-sm text-gray-500 mb-6">
                Upload a new PDF to replace your current resume. This will be used for all future applications.
              </p>

              {profile?.resumeUrl && (
                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg border border-green-200 mb-5">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-green-800">Resume uploaded</p>
                  </div>
                  <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer"
                    className="text-sm text-green-700 font-medium hover:underline flex items-center gap-1">
                    View <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}

              <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-400 transition-colors">
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-3" />
                {resumeFile ? (
                  <div>
                    <p className="text-sm font-semibold text-blue-600">{resumeFile.name}</p>
                    <p className="text-xs text-gray-400 mt-1">{(resumeFile.size / 1024 / 1024).toFixed(2)} MB</p>
                  </div>
                ) : (
                  <p className="text-sm text-gray-500">PDF only · Max 5MB</p>
                )}
                <label className="mt-3 inline-block cursor-pointer text-sm text-blue-600 font-medium hover:underline">
                  {resumeFile ? 'Change file' : 'Choose PDF'}
                  <input type="file" accept=".pdf" className="hidden"
                    onChange={e => setResumeFile(e.target.files?.[0] || null)} />
                </label>
              </div>

              <button
                onClick={handleResumeUpload}
                disabled={!resumeFile || uploadingResume}
                className="btn-primary mt-4 w-full"
              >
                {uploadingResume ? 'Uploading...' : 'Upload Resume'}
              </button>
            </div>
          )}

          {/* ── Password ──────────────────────────────── */}
          {tab === 'password' && (
            <div className="card p-6">
              <h2 className="font-semibold text-gray-900 mb-2">Change Password</h2>
              <p className="text-sm text-gray-500 mb-6">Enter your current password and choose a new one.</p>
              <form onSubmit={handlePasswordChange} className="space-y-4 max-w-sm">
                {[
                  { key: 'currentPassword', label: 'Current Password', placeholder: 'Your current password' },
                  { key: 'newPassword', label: 'New Password', placeholder: 'At least 6 characters' },
                  { key: 'confirmPassword', label: 'Confirm New Password', placeholder: 'Repeat new password' },
                ].map(({ key, label, placeholder }) => (
                  <div key={key}>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
                    <input
                      type="password"
                      required
                      placeholder={placeholder}
                      value={passwordForm[key as keyof typeof passwordForm]}
                      onChange={e => setPasswordForm({ ...passwordForm, [key]: e.target.value })}
                      className="input"
                    />
                  </div>
                ))}
                <button type="submit" disabled={changingPassword} className="btn-primary w-full mt-2">
                  {changingPassword ? 'Updating...' : 'Update Password'}
                </button>
              </form>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}
