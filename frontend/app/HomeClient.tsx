'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Job } from '@/types'
import { jobsApi } from '@/lib/api'
import JobCard from '@/components/jobs/JobCard'
import { Search, MapPin, TrendingUp, Users, Briefcase, ArrowRight } from 'lucide-react'

const POPULAR_AREAS = ['Noida', 'Gurugram', 'Rohini', 'Saket', 'Dwarka', 'Remote']

export default function HomeClient() {
  const [featuredJobs, setFeaturedJobs] = useState<Job[]>([])
  const [latestJobs, setLatestJobs] = useState<Job[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const load = async () => {
      try {
        const [featured, latest] = await Promise.all([
          jobsApi.getFeatured(),
          jobsApi.getAll(),
        ])
        setFeaturedJobs(featured.data.slice(0, 4))
        setLatestJobs(latest.data.slice(0, 6))
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/jobs?title=${encodeURIComponent(searchQuery)}`)
    } else {
      router.push('/jobs')
    }
  }

  return (
    <div>
      {/* ── Hero ─────────────────────────────────────── */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-800/50 rounded-full px-4 py-1.5 text-sm font-medium mb-6 border border-blue-600/50">
            <TrendingUp className="w-4 h-4 text-blue-300" />
            <span className="text-blue-200">1000+ Jobs in Delhi NCR</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 leading-tight">
            Find Your Next Job<br />
            <span className="text-blue-300">in Delhi & NCR</span>
          </h1>
          <p className="text-blue-200 text-lg mb-10 max-w-xl mx-auto">
            Search jobs by your area — Rohini, Dwarka, Saket, Noida, Gurugram and more.
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
            <div className="flex gap-3 bg-white rounded-xl p-2 shadow-xl">
              <div className="flex items-center gap-2 flex-1 px-3">
                <Search className="w-5 h-5 text-gray-400 flex-shrink-0" />
                <input
                  type="text"
                  placeholder="Search job title, company, or skill..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full text-gray-900 placeholder-gray-400 outline-none text-sm"
                />
              </div>
              <button type="submit" className="btn-primary px-6 whitespace-nowrap">
                Search Jobs
              </button>
            </div>
          </form>

          {/* Popular Areas */}
          <div className="flex flex-wrap gap-2 justify-center mt-6">
            {POPULAR_AREAS.map((area) => (
              <button
                key={area}
                onClick={() => router.push(`/jobs?area=${area.toUpperCase()}`)}
                className="flex items-center gap-1.5 bg-blue-800/40 hover:bg-blue-700/60 border border-blue-600/40 rounded-full px-3 py-1.5 text-sm text-blue-200 transition-colors"
              >
                <MapPin className="w-3 h-3" />
                {area}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats ────────────────────────────────────── */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 py-8">
          <div className="grid grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-2xl font-bold text-blue-600">500+</div>
              <div className="text-sm text-gray-500 mt-1">Active Jobs</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600">200+</div>
              <div className="text-sm text-gray-500 mt-1">Companies</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600">10K+</div>
              <div className="text-sm text-gray-500 mt-1">Job Seekers</div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* ── Featured Jobs ────────────────────────────── */}
        {featuredJobs.length > 0 && (
          <section className="mb-12">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900">⭐ Featured Jobs</h2>
                <p className="text-sm text-gray-500 mt-1">Hand-picked top opportunities</p>
              </div>
              <Link href="/jobs" className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700">
                View all <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="card p-5 animate-pulse">
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-3" />
                    <div className="h-3 bg-gray-100 rounded w-1/2" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {featuredJobs.map((job) => <JobCard key={job.id} job={job} />)}
              </div>
            )}
          </section>
        )}

        {/* ── Latest Jobs ────────────────────────────── */}
        <section>
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900">🕐 Latest Jobs</h2>
              <p className="text-sm text-gray-500 mt-1">Most recently posted</p>
            </div>
            <Link href="/jobs" className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700">
              See all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="card p-5 animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-3" />
                  <div className="h-3 bg-gray-100 rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {latestJobs.map((job) => <JobCard key={job.id} job={job} />)}
            </div>
          )}
        </section>

        {/* ── CTA ────────────────────────────────────── */}
        <section className="mt-16 bg-blue-600 rounded-2xl p-8 text-center text-white">
          <Briefcase className="w-10 h-10 mx-auto mb-3 text-blue-200" />
          <h2 className="text-2xl font-bold mb-2">Ready to find your job?</h2>
          <p className="text-blue-200 mb-6">Create your free account and start applying today</p>
          <div className="flex gap-3 justify-center">
            <Link href="/register" className="bg-white text-blue-600 font-semibold px-6 py-2.5 rounded-lg hover:bg-blue-50 transition-colors">
              Create Account
            </Link>
            <Link href="/jobs" className="border border-blue-400 text-white font-semibold px-6 py-2.5 rounded-lg hover:bg-blue-700 transition-colors">
              Browse Jobs
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}
