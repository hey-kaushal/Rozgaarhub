import Link from 'next/link'
import { Job, JOB_TYPE_LABELS, AREA_LABELS } from '@/types'
import { MapPin, Clock, Banknote, Star } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

const JOB_TYPE_COLORS: Record<string, string> = {
  FULL_TIME: 'bg-green-100 text-green-700',
  PART_TIME: 'bg-yellow-100 text-yellow-700',
  INTERNSHIP: 'bg-purple-100 text-purple-700',
  FREELANCE: 'bg-orange-100 text-orange-700',
}

export default function JobCard({ job }: { job: Job }) {
  return (
    <Link href={`/jobs/${job.id}`}>
      <div className="card p-5 hover:shadow-md hover:border-blue-200 transition-all cursor-pointer group">
        <div className="flex justify-between items-start gap-3">
          <div className="flex-1 min-w-0">
            {/* Company */}
            <div className="flex items-center gap-2 mb-1">
              <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center text-sm font-bold text-blue-600 flex-shrink-0">
                {job.company.charAt(0)}
              </div>
              <span className="text-sm text-gray-500 truncate">{job.company}</span>
              {job.isFeatured && (
                <span className="flex items-center gap-0.5 text-xs text-amber-600 font-medium">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  Featured
                </span>
              )}
            </div>

            {/* Title */}
            <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-1 mb-2">
              {job.title}
            </h3>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              <span className={`badge ${JOB_TYPE_COLORS[job.jobType]}`}>
                {JOB_TYPE_LABELS[job.jobType]}
              </span>
              <span className="badge bg-gray-100 text-gray-600 flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {AREA_LABELS[job.area] || job.area}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-3 text-sm text-gray-500">
            {job.salary && (
              <span className="flex items-center gap-1">
                <Banknote className="w-3.5 h-3.5" />
                {job.salary}
              </span>
            )}
            {job.experience && (
              <span className="text-gray-400">· {job.experience}</span>
            )}
          </div>
          <span className="flex items-center gap-1 text-xs text-gray-400">
            <Clock className="w-3 h-3" />
            {formatDistanceToNow(new Date(job.createdAt), { addSuffix: true })}
          </span>
        </div>
      </div>
    </Link>
  )
}
