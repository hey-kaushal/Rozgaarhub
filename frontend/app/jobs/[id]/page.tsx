'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Job, AREA_LABELS, JOB_TYPE_LABELS } from '@/types'
import { jobsApi, applyApi } from '@/lib/api'
import { useAuth } from '@/lib/auth-context'
import toast from 'react-hot-toast'
import { MapPin, Briefcase, Banknote, Calendar, Clock, Upload, X, CheckCircle } from 'lucide-react'
import { format } from 'date-fns'

export default function JobDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const { user } = useAuth()
  const [job, setJob] = useState<Job | null>(null)
  const [loading, setLoading] = useState(true)
  const [showApplyModal, setShowApplyModal] = useState(false)
  const [resumeFile, setResumeFile] = useState<File | null>(null)
  const [applying, setApplying] = useState(false)
  const [applied, setApplied] = useState(false)

  useEffect(() => {
    jobsApi.getById(Number(id))
      .then(res => setJob(res.data))
      .catch(() => router.push('/jobs'))
      .finally(() => setLoading(false))
  }, [id])

  const handleApply = async () => {
    if (!user) { router.push('/login'); return }
    if (!resumeFile) { toast.error('Please select your resume PDF'); return }

    setApplying(true)
    try {
      const formData = new FormData()
      formData.append('resume', resumeFile)
      await applyApi.apply(Number(id), formData)
      setApplied(true)
      setShowApplyModal(false)
      toast.success('Application submitted successfully!')
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to apply. Please try again.')
    } finally {
      setApplying(false)
    }
  }

  if (loading) return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
    </div>
  )

  if (!job) return null

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <button onClick={() => router.back()} className="text-sm text-gray-500 hover:text-gray-700 mb-6 flex items-center gap-1">
        ← Back to jobs
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card p-6">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center text-xl font-bold text-blue-600 flex-shrink-0">
                {job.company.charAt(0)}
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">{job.title}</h1>
                <p className="text-gray-600 mt-1">{job.company}</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  <span className="badge bg-blue-100 text-blue-700">{JOB_TYPE_LABELS[job.jobType]}</span>
                  <span className="badge bg-gray-100 text-gray-600 flex items-center gap-1">
                    <MapPin className="w-3 h-3" />{AREA_LABELS[job.area] || job.area}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="card p-6">
            <h2 className="font-semibold text-gray-900 mb-3">Job Description</h2>
            <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-line">{job.description}</p>
          </div>

          {/* Skills */}
          {job.skills && (
            <div className="card p-6">
              <h2 className="font-semibold text-gray-900 mb-3">Skills Required</h2>
              <div className="flex flex-wrap gap-2">
                {job.skills.split(',').map((skill, i) => (
                  <span key={i} className="badge bg-blue-50 text-blue-700 border border-blue-200">
                    {skill.trim()}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Apply Card */}
          <div className="card p-5">
            {applied ? (
              <div className="text-center py-4">
                <CheckCircle className="w-10 h-10 text-green-500 mx-auto mb-2" />
                <p className="font-semibold text-green-700">Application Sent!</p>
                <p className="text-sm text-gray-500 mt-1">We'll notify you of any updates</p>
              </div>
            ) : (
              <>
                <button
                  onClick={() => user ? setShowApplyModal(true) : router.push('/login')}
                  className="btn-primary w-full text-center"
                >
                  {user ? 'Apply Now' : 'Login to Apply'}
                </button>
                {job.lastDate && (
                  <p className="text-xs text-center text-gray-400 mt-2">
                    Apply before {format(new Date(job.lastDate), 'dd MMM yyyy')}
                  </p>
                )}
              </>
            )}
          </div>

          {/* Job Info */}
          <div className="card p-5 space-y-4">
            <h3 className="font-semibold text-gray-900">Job Details</h3>
            {[
              { icon: Banknote, label: 'Salary', value: job.salary },
              { icon: Briefcase, label: 'Experience', value: job.experience },
              { icon: MapPin, label: 'Location', value: job.location || AREA_LABELS[job.area] },
              { icon: Calendar, label: 'Last Date', value: job.lastDate ? format(new Date(job.lastDate), 'dd MMM yyyy') : null },
              { icon: Clock, label: 'Posted', value: format(new Date(job.createdAt), 'dd MMM yyyy') },
            ].filter(item => item.value).map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-3">
                <Icon className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-400">{label}</p>
                  <p className="text-sm font-medium text-gray-700">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      {showApplyModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-lg text-gray-900">Apply for {job.title}</h3>
              <button onClick={() => setShowApplyModal(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-gray-600 mb-4">{job.company} · {AREA_LABELS[job.area]}</p>

            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center mb-4 hover:border-blue-400 transition-colors">
              <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              {resumeFile ? (
                <div>
                  <p className="text-sm font-medium text-blue-600">{resumeFile.name}</p>
                  <p className="text-xs text-gray-400 mt-1">{(resumeFile.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
              ) : (
                <p className="text-sm text-gray-500">Upload your resume (PDF only, max 5MB)</p>
              )}
              <input
                type="file"
                accept=".pdf"
                onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
                className="absolute inset-0 opacity-0 cursor-pointer"
                style={{ position: 'relative' }}
              />
              <label className="mt-2 inline-block cursor-pointer text-sm text-blue-600 font-medium hover:underline">
                {resumeFile ? 'Change file' : 'Choose PDF'}
                <input type="file" accept=".pdf" className="hidden"
                  onChange={(e) => setResumeFile(e.target.files?.[0] || null)} />
              </label>
            </div>

            <div className="flex gap-3">
              <button onClick={() => setShowApplyModal(false)} className="btn-secondary flex-1">Cancel</button>
              <button onClick={handleApply} disabled={applying || !resumeFile} className="btn-primary flex-1">
                {applying ? 'Submitting...' : 'Submit Application'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
