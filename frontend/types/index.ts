export interface User {
  id: number
  name: string
  email: string
  phone: string
  role: 'USER' | 'ADMIN'
  resumeUrl?: string
  createdAt: string
}

export interface Job {
  id: number
  title: string
  company: string
  description: string
  jobType: 'FULL_TIME' | 'PART_TIME' | 'INTERNSHIP' | 'FREELANCE'
  area: string
  location: string
  salary: string
  experience: string
  skills: string
  lastDate: string
  isActive: boolean
  isFeatured: boolean
  createdAt: string
}

export interface Application {
  id: number
  jobId: number
  jobTitle: string
  company: string
  area: string
  status: 'APPLIED' | 'SHORTLISTED' | 'REJECTED'
  appliedAt: string
  resumeUrl?: string
}

export interface Applicant {
  applicationId: number
  userId: number
  userName: string
  userEmail: string
  userPhone: string
  status: 'APPLIED' | 'SHORTLISTED' | 'REJECTED'
  appliedAt: string
  resumeUrl?: string
}

export interface AuthResponse {
  token: string
  name: string
  email: string
  role: string
  message: string
}

export interface AdminStats {
  totalJobs: number
  activeJobs: number
  inactiveJobs: number
  totalApplications: number
  totalUsers: number
}

export const JOB_TYPE_LABELS: Record<string, string> = {
  FULL_TIME: 'Full Time',
  PART_TIME: 'Part Time',
  INTERNSHIP: 'Internship',
  FREELANCE: 'Freelance',
}

export const AREA_LABELS: Record<string, string> = {
  ROHINI: 'Rohini',
  DWARKA: 'Dwarka',
  SAKET: 'Saket',
  LAXMI_NAGAR: 'Laxmi Nagar',
  KAROL_BAGH: 'Karol Bagh',
  CONNAUGHT_PLACE: 'Connaught Place',
  JANAKPURI: 'Janakpuri',
  PITAMPURA: 'Pitampura',
  NEHRU_PLACE: 'Nehru Place',
  NOIDA: 'Noida',
  GURUGRAM: 'Gurugram',
  REMOTE: 'Remote',
}

export const STATUS_COLORS: Record<string, string> = {
  APPLIED: 'bg-blue-100 text-blue-700',
  SHORTLISTED: 'bg-green-100 text-green-700',
  REJECTED: 'bg-red-100 text-red-700',
}
