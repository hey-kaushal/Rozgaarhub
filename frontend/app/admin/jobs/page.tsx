'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth-context'
import { adminApi } from '@/lib/api'
import { Job, JOB_TYPE_LABELS, AREA_LABELS } from '@/types'
import toast from 'react-hot-toast'
import Link from 'next/link'
import { Plus, Pencil, Trash2, ToggleLeft, ToggleRight, X, ChevronLeft } from 'lucide-react'

const EMPTY_FORM = {
  title: '', company: '', description: '', jobType: 'FULL_TIME',
  area: 'NOIDA', location: '', salary: '', experience: '',
  skills: '', lastDate: '', isFeatured: false,
}

const AREAS = [
  'ROHINI','DWARKA','SAKET','LAXMI_NAGAR','KAROL_BAGH',
  'CONNAUGHT_PLACE','JANAKPURI','PITAMPURA','NEHRU_PLACE',
  'NOIDA','GURUGRAM','REMOTE'
]

export default function AdminJobsPage() {
  const { user, isAdmin, isLoading } = useAuth()
  const router = useRouter()
  const [jobs, setJobs] = useState<Job[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editJob, setEditJob] = useState<Job | null>(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [saving, setSaving] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null)

  useEffect(() => {
    if (!isLoading) {
      if (!user) { router.push('/login'); return }
      if (!isAdmin) { router.push('/dashboard'); return }
      loadJobs()
    }
  }, [user, isAdmin, isLoading])

  const loadJobs = async () => {
    setLoading(true)
    try {
      const res = await adminApi.getAllJobs()
      setJobs(res.data)
    } catch { toast.error('Failed to load jobs') }
    finally { setLoading(false) }
  }

  const openAdd = () => { setEditJob(null); setForm(EMPTY_FORM); setShowModal(true) }
  const openEdit = (job: Job) => {
    setEditJob(job)
    setForm({
      title: job.title, company: job.company, description: job.description,
      jobType: job.jobType, area: job.area, location: job.location || '',
      salary: job.salary || '', experience: job.experience || '',
      skills: job.skills || '', lastDate: job.lastDate || '',
      isFeatured: job.isFeatured,
    })
    setShowModal(true)
  }

  const handleSave = async () => {
    if (!form.title.trim() || !form.company.trim() || !form.description.trim()) {
      toast.error('Title, Company and Description are required'); return
    }
    setSaving(true)
    try {
      if (editJob) {
        await adminApi.updateJob(editJob.id, form)
        toast.success('Job updated!')
      } else {
        await adminApi.createJob(form)
        toast.success('Job created!')
      }
      setShowModal(false)
      loadJobs()
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to save job')
    } finally { setSaving(false) }
  }

  const handleDelete = async (id: number) => {
    try {
      await adminApi.deleteJob(id)
      toast.success('Job deleted')
      setDeleteConfirm(null)
      loadJobs()
    } catch { toast.error('Failed to delete job') }
  }

  const handleToggle = async (id: number) => {
    try {
      await adminApi.toggleJob(id)
      toast.success('Status updated')
      loadJobs()
    } catch { toast.error('Failed to toggle status') }
  }

  if (isLoading) return <div className="flex justify-center items-center min-h-screen"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" /></div>

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin" className="text-gray-400 hover:text-gray-600"><ChevronLeft className="w-5 h-5" /></Link>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-900">Manage Jobs</h1>
          <p className="text-gray-500 text-sm mt-0.5">{jobs.length} total job listings</p>
        </div>
        <button onClick={openAdd} className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Job
        </button>
      </div>

      {/* Jobs Table */}
      {loading ? (
        <div className="card divide-y divide-gray-100">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="p-4 animate-pulse flex gap-3">
              <div className="h-4 bg-gray-200 rounded flex-1" />
              <div className="h-4 bg-gray-100 rounded w-24" />
            </div>
          ))}
        </div>
      ) : jobs.length === 0 ? (
        <div className="card p-16 text-center">
          <p className="text-gray-500 mb-4">No jobs yet</p>
          <button onClick={openAdd} className="btn-primary">Add First Job</button>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  {['Job Title', 'Company', 'Area', 'Type', 'Status', 'Actions'].map(h => (
                    <th key={h} className="text-left px-4 py-3 font-semibold text-gray-600 text-xs uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {jobs.map(job => (
                  <tr key={job.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="font-medium text-gray-900 max-w-xs truncate">{job.title}</div>
                      {job.isFeatured && <span className="text-xs text-amber-600 font-medium">⭐ Featured</span>}
                    </td>
                    <td className="px-4 py-3 text-gray-600 max-w-[140px] truncate">{job.company}</td>
                    <td className="px-4 py-3 text-gray-500">{AREA_LABELS[job.area] || job.area}</td>
                    <td className="px-4 py-3">
                      <span className="badge bg-blue-50 text-blue-700">{JOB_TYPE_LABELS[job.jobType]}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`badge ${job.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                        {job.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button onClick={() => handleToggle(job.id)} className="text-gray-400 hover:text-blue-600 transition-colors" title="Toggle status">
                          {job.isActive ? <ToggleRight className="w-4 h-4" /> : <ToggleLeft className="w-4 h-4" />}
                        </button>
                        <button onClick={() => openEdit(job)} className="text-gray-400 hover:text-blue-600 transition-colors" title="Edit">
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button onClick={() => setDeleteConfirm(job.id)} className="text-gray-400 hover:text-red-500 transition-colors" title="Delete">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex justify-between items-center p-6 border-b border-gray-200 sticky top-0 bg-white">
              <h3 className="font-bold text-lg text-gray-900">{editJob ? 'Edit Job' : 'Add New Job'}</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Job Title *</label>
                  <input className="input" placeholder="e.g. Java Backend Developer" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Company *</label>
                  <input className="input" placeholder="e.g. TechCorp India" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Job Type</label>
                  <select className="input" value={form.jobType} onChange={e => setForm({ ...form, jobType: e.target.value })}>
                    {['FULL_TIME','PART_TIME','INTERNSHIP','FREELANCE'].map(t => <option key={t} value={t}>{JOB_TYPE_LABELS[t]}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Area</label>
                  <select className="input" value={form.area} onChange={e => setForm({ ...form, area: e.target.value })}>
                    {AREAS.map(a => <option key={a} value={a}>{AREA_LABELS[a]}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Salary</label>
                  <input className="input" placeholder="e.g. 6-10 LPA" value={form.salary} onChange={e => setForm({ ...form, salary: e.target.value })} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Experience</label>
                  <input className="input" placeholder="e.g. 2-4 years" value={form.experience} onChange={e => setForm({ ...form, experience: e.target.value })} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                  <input className="input" placeholder="e.g. Noida Sector 62" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Last Date to Apply</label>
                  <input type="date" className="input" value={form.lastDate} onChange={e => setForm({ ...form, lastDate: e.target.value })} />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Skills (comma separated)</label>
                <input className="input" placeholder="Java, Spring Boot, PostgreSQL, REST APIs" value={form.skills} onChange={e => setForm({ ...form, skills: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Job Description *</label>
                <textarea rows={5} className="input resize-none" placeholder="Describe the role, responsibilities, requirements..." value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.isFeatured} onChange={e => setForm({ ...form, isFeatured: e.target.checked })} className="w-4 h-4 accent-blue-600" />
                <span className="text-sm font-medium text-gray-700">Mark as Featured job</span>
              </label>
            </div>
            <div className="flex gap-3 p-6 border-t border-gray-200">
              <button onClick={() => setShowModal(false)} className="btn-secondary flex-1">Cancel</button>
              <button onClick={handleSave} disabled={saving} className="btn-primary flex-1">
                {saving ? 'Saving...' : (editJob ? 'Update Job' : 'Create Job')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirm */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-sm shadow-2xl">
            <h3 className="font-bold text-gray-900 mb-2">Delete this job?</h3>
            <p className="text-sm text-gray-500 mb-5">This action cannot be undone. All applications for this job will also be removed.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirm(null)} className="btn-secondary flex-1">Cancel</button>
              <button onClick={() => handleDelete(deleteConfirm)} className="btn-danger flex-1">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
