'use client'

import { useEffect, useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { Job } from '@/types'
import { jobsApi } from '@/lib/api'
import JobCard from '@/components/jobs/JobCard'
import { Search, SlidersHorizontal, X } from 'lucide-react'

const AREAS = [
  { value: '', label: 'All Areas' },
  { value: 'ROHINI', label: 'Rohini' },
  { value: 'DWARKA', label: 'Dwarka' },
  { value: 'SAKET', label: 'Saket' },
  { value: 'LAXMI_NAGAR', label: 'Laxmi Nagar' },
  { value: 'KAROL_BAGH', label: 'Karol Bagh' },
  { value: 'CONNAUGHT_PLACE', label: 'Connaught Place' },
  { value: 'JANAKPURI', label: 'Janakpuri' },
  { value: 'PITAMPURA', label: 'Pitampura' },
  { value: 'NEHRU_PLACE', label: 'Nehru Place' },
  { value: 'NOIDA', label: 'Noida' },
  { value: 'GURUGRAM', label: 'Gurugram' },
  { value: 'REMOTE', label: 'Remote' },
]

const JOB_TYPES = [
  { value: '', label: 'All Types' },
  { value: 'FULL_TIME', label: 'Full Time' },
  { value: 'PART_TIME', label: 'Part Time' },
  { value: 'INTERNSHIP', label: 'Internship' },
  { value: 'FREELANCE', label: 'Freelance' },
]

function JobsContent() {
  const searchParams = useSearchParams()
  const [jobs, setJobs] = useState<Job[]>([])
  const [loading, setLoading] = useState(true)
  const [title, setTitle] = useState(searchParams.get('title') || '')
  const [area, setArea] = useState(searchParams.get('area') || '')
  const [jobType, setJobType] = useState('')

  const fetchJobs = async () => {
    setLoading(true)
    try {
      const res = await jobsApi.getAll({
        title: title || undefined,
        area: area || undefined,
        jobType: jobType || undefined,
      })
      setJobs(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchJobs() }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    fetchJobs()
  }

  const clearFilters = () => {
    setTitle('')
    setArea('')
    setJobType('')
    setTimeout(fetchJobs, 0)
  }

  const hasFilters = title || area || jobType

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Browse Jobs</h1>
        <p className="text-gray-500 mt-1">Find jobs in Delhi, Noida, Gurugram and beyond</p>
      </div>

      {/* Search & Filters */}
      <form onSubmit={handleSearch} className="card p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex items-center gap-2 flex-1 border border-gray-300 rounded-lg px-3 py-2">
            <Search className="w-4 h-4 text-gray-400 flex-shrink-0" />
            <input
              type="text"
              placeholder="Job title, company, or keyword..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="flex-1 outline-none text-sm text-gray-900 placeholder-gray-400"
            />
          </div>

          <select
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="input sm:w-44"
          >
            {AREAS.map((a) => <option key={a.value} value={a.value}>{a.label}</option>)}
          </select>

          <select
            value={jobType}
            onChange={(e) => setJobType(e.target.value)}
            className="input sm:w-36"
          >
            {JOB_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>

          <div className="flex gap-2">
            <button type="submit" className="btn-primary flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4" />
              Filter
            </button>
            {hasFilters && (
              <button type="button" onClick={clearFilters} className="btn-secondary flex items-center gap-1">
                <X className="w-4 h-4" />
                Clear
              </button>
            )}
          </div>
        </div>
      </form>

      {/* Results */}
      <div className="flex justify-between items-center mb-4">
        <p className="text-sm text-gray-500">
          {loading ? 'Searching...' : `${jobs.length} job${jobs.length !== 1 ? 's' : ''} found`}
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(9)].map((_, i) => (
            <div key={i} className="card p-5 animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-3" />
              <div className="h-3 bg-gray-100 rounded w-1/2 mb-2" />
              <div className="h-3 bg-gray-100 rounded w-2/3" />
            </div>
          ))}
        </div>
      ) : jobs.length === 0 ? (
        <div className="card p-16 text-center">
          <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="font-semibold text-gray-700 mb-2">No jobs found</h3>
          <p className="text-sm text-gray-500">Try different keywords or clear the filters</p>
          <button onClick={clearFilters} className="mt-4 btn-secondary text-sm">Clear Filters</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {jobs.map((job) => <JobCard key={job.id} job={job} />)}
        </div>
      )}
    </div>
  )
}

export default function JobsPage() {
  return (
    <Suspense fallback={<div className="flex justify-center items-center min-h-screen"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" /></div>}>
      <JobsContent />
    </Suspense>
  )
}
