'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth-context'
import { adminApi } from '@/lib/api'
import { Job, Applicant, STATUS_COLORS } from '@/types'
import toast from 'react-hot-toast'
import Link from 'next/link'
import { ChevronLeft, ChevronDown, Download, CheckCircle, XCircle, Users, Search } from 'lucide-react'
import { format } from 'date-fns'

export default function AdminApplicationsPage() {
  const { user, isAdmin, isLoading } = useAuth()
  const router = useRouter()
  const [jobs, setJobs] = useState<Job[]>([])
  const [selectedJob, setSelectedJob] = useState<Job | null>(null)
  const [applicants, setApplicants] = useState<Applicant[]>([])
  const [loadingJobs, setLoadingJobs] = useState(true)
  const [loadingApplicants, setLoadingApplicants] = useState(false)
  const [search, setSearch] = useState('')

  useEffect(() => {
    if (!isLoading) {
      if (!user) { router.push('/login'); return }
      if (!isAdmin) { router.push('/dashboard'); return }
      loadJobs()
    }
  }, [user, isAdmin, isLoading])

  const loadJobs = async () => {
    try {
      const res = await adminApi.getAllJobs()
      setJobs(res.data)
    } catch { toast.error('Failed to load jobs') }
    finally { setLoadingJobs(false) }
  }

  const loadApplicants = async (job: Job) => {
    setSelectedJob(job)
    setLoadingApplicants(true)
    setApplicants([])
    try {
      const res = await adminApi.getApplicants(job.id)
      setApplicants(res.data)
    } catch { toast.error('Failed to load applicants') }
    finally { setLoadingApplicants(false) }
  }

  const updateStatus = async (appId: number, status: string) => {
    try {
      await adminApi.updateStatus(appId, status)
      toast.success(`Candidate ${status.toLowerCase()}`)
      setApplicants(prev => prev.map(a =>
        a.applicationId === appId ? { ...a, status: status as any } : a
      ))
    } catch { toast.error('Failed to update status') }
  }

  const filtered = applicants.filter(a =>
    !search || a.userName.toLowerCase().includes(search.toLowerCase()) ||
    a.userEmail.toLowerCase().includes(search.toLowerCase())
  )

  if (isLoading) return <div className="flex justify-center items-center min-h-screen"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" /></div>

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin" className="text-gray-400 hover:text-gray-600"><ChevronLeft className="w-5 h-5" /></Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Application Management</h1>
          <p className="text-gray-500 text-sm mt-0.5">Select a job to view its applicants</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Job List */}
        <div className="lg:col-span-1">
          <div className="card overflow-hidden">
            <div className="p-3 border-b border-gray-100">
              <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Job Listings</h2>
            </div>
            {loadingJobs ? (
              <div className="p-4 space-y-3">
                {[...Array(4)].map((_, i) => <div key={i} className="h-12 bg-gray-100 rounded animate-pulse" />)}
              </div>
            ) : (
              <div className="divide-y divide-gray-100 max-h-[600px] overflow-y-auto">
                {jobs.map(job => (
                  <button
                    key={job.id}
                    onClick={() => loadApplicants(job)}
                    className={`w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors ${selectedJob?.id === job.id ? 'bg-blue-50 border-l-2 border-blue-600' : ''}`}
                  >
                    <div className="font-medium text-sm text-gray-900 truncate">{job.title}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{job.company}</div>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className={`text-xs px-1.5 py-0.5 rounded-full ${job.isActive ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                        {job.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Applicants Panel */}
        <div className="lg:col-span-2">
          {!selectedJob ? (
            <div className="card p-16 text-center h-full flex items-center justify-center flex-col">
              <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500 font-medium">Select a job to view applicants</p>
              <p className="text-sm text-gray-400 mt-1">Click any job from the list on the left</p>
            </div>
          ) : (
            <div className="card overflow-hidden">
              <div className="p-4 border-b border-gray-200 bg-gray-50">
                <h2 className="font-semibold text-gray-900">{selectedJob.title}</h2>
                <p className="text-sm text-gray-500">{selectedJob.company}</p>
              </div>

              {/* Search */}
              <div className="p-3 border-b border-gray-100">
                <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-1.5">
                  <Search className="w-3.5 h-3.5 text-gray-400" />
                  <input
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder="Search by name or email..."
                    className="flex-1 text-sm outline-none"
                  />
                </div>
              </div>

              {loadingApplicants ? (
                <div className="p-4 space-y-3">
                  {[...Array(3)].map((_, i) => <div key={i} className="h-16 bg-gray-100 rounded animate-pulse" />)}
                </div>
              ) : filtered.length === 0 ? (
                <div className="p-12 text-center">
                  <Users className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                  <p className="text-sm text-gray-500">
                    {applicants.length === 0 ? 'No applications yet for this job' : 'No results match your search'}
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-gray-100 max-h-[540px] overflow-y-auto">
                  {filtered.map(app => (
                    <div key={app.applicationId} className="p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <div className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center text-sm font-bold text-gray-600 flex-shrink-0">
                            {app.userName.charAt(0).toUpperCase()}
                          </div>
                          <div className="min-w-0">
                            <p className="font-medium text-gray-900 text-sm truncate">{app.userName}</p>
                            <p className="text-xs text-gray-500 truncate">{app.userEmail}</p>
                            {app.userPhone && <p className="text-xs text-gray-400">{app.userPhone}</p>}
                            <p className="text-xs text-gray-400 mt-0.5">
                              Applied {format(new Date(app.appliedAt), 'dd MMM yyyy')}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-col items-end gap-2 flex-shrink-0">
                          <span className={`badge ${STATUS_COLORS[app.status]}`}>
                            {app.status.charAt(0) + app.status.slice(1).toLowerCase()}
                          </span>
                          <div className="flex items-center gap-1.5">
                            {app.resumeUrl && (
                              <a href={app.resumeUrl} target="_blank" rel="noopener noreferrer"
                                className="flex items-center gap-1 text-xs text-blue-600 hover:underline font-medium">
                                <Download className="w-3 h-3" /> Resume
                              </a>
                            )}
                            {app.status !== 'SHORTLISTED' && (
                              <button
                                onClick={() => updateStatus(app.applicationId, 'SHORTLISTED')}
                                className="flex items-center gap-1 text-xs text-green-600 hover:bg-green-50 px-2 py-1 rounded-md font-medium transition-colors"
                              >
                                <CheckCircle className="w-3.5 h-3.5" /> Shortlist
                              </button>
                            )}
                            {app.status !== 'REJECTED' && (
                              <button
                                onClick={() => updateStatus(app.applicationId, 'REJECTED')}
                                className="flex items-center gap-1 text-xs text-red-600 hover:bg-red-50 px-2 py-1 rounded-md font-medium transition-colors"
                              >
                                <XCircle className="w-3.5 h-3.5" /> Reject
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {applicants.length > 0 && (
                <div className="p-3 border-t border-gray-100 bg-gray-50 text-xs text-gray-500 flex gap-4">
                  <span>Total: {applicants.length}</span>
                  <span className="text-green-600">Shortlisted: {applicants.filter(a => a.status === 'SHORTLISTED').length}</span>
                  <span className="text-red-500">Rejected: {applicants.filter(a => a.status === 'REJECTED').length}</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
