import axios from 'axios'

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
})

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('rh_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
  }
  return config
})

// Handle 401 globally — redirect to login
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('rh_token')
        localStorage.removeItem('rh_user')
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  }
)

export default api

// ── Auth ────────────────────────────────────────
export const authApi = {
  register: (data: { name: string; email: string; password: string; phone?: string }) =>
    api.post('/api/auth/register', data),
  login: (data: { email: string; password: string }) =>
    api.post('/api/auth/login', data),
}

// ── Jobs (Public) ────────────────────────────────
export const jobsApi = {
  getAll: (params?: { title?: string; company?: string; area?: string; jobType?: string }) =>
    api.get('/api/jobs', { params }),
  getFeatured: () => api.get('/api/jobs/featured'),
  getById: (id: number) => api.get(`/api/jobs/${id}`),
}

// ── Applications ─────────────────────────────────
export const applyApi = {
  apply: (jobId: number, formData: FormData) =>
    api.post(`/api/apply/${jobId}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  getMyApplications: () => api.get('/api/user/applications'),
}

// ── User ─────────────────────────────────────────
export const userApi = {
  getProfile: () => api.get('/api/user/profile'),
  changePassword: (data: { currentPassword: string; newPassword: string }) =>
    api.put('/api/user/change-password', data),
  updateResume: (formData: FormData) =>
    api.put('/api/user/update-resume', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
}

// ── Admin ─────────────────────────────────────────
export const adminApi = {
  getStats: () => api.get('/api/admin/stats'),
  // Jobs
  getAllJobs: () => api.get('/api/admin/jobs'),
  createJob: (data: unknown) => api.post('/api/admin/jobs', data),
  updateJob: (id: number, data: unknown) => api.put(`/api/admin/jobs/${id}`, data),
  deleteJob: (id: number) => api.delete(`/api/admin/jobs/${id}`),
  toggleJob: (id: number) => api.patch(`/api/admin/jobs/${id}/toggle`),
  // Applications
  getApplicants: (jobId: number) => api.get(`/api/admin/jobs/${jobId}/applications`),
  updateStatus: (appId: number, status: string) =>
    api.patch(`/api/admin/applications/${appId}/status`, { status }),
  // Users
  getAllUsers: () => api.get('/api/admin/users'),
  deleteUser: (id: number) => api.delete(`/api/admin/users/${id}`),
}
