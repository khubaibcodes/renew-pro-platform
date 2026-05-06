import api from './client'

export const servicesAPI = {
  getAll: () => api.get('/services'),
  getBySlug: (slug: string) => api.get(`/services/${slug}`),
  create: (data: unknown) => api.post('/services', data),
  update: (id: string, data: unknown) => api.put(`/services/${id}`, data),
  delete: (id: string) => api.delete(`/services/${id}`),
  toggleActive: (id: string, active: boolean) => api.patch(`/services/${id}/active`, { active }),
}

export const appointmentsAPI = {
  create: (data: unknown) => api.post('/appointments', data),
  getAll: (params?: { status?: string; page?: number }) => api.get('/appointments', { params }),
  getById: (id: string) => api.get(`/appointments/${id}`),
  updateStatus: (id: string, status: string) => api.put(`/appointments/${id}`, { status }),
}

export const testimonialsAPI = {
  getAll: (params?: { approved?: boolean }) => api.get('/testimonials', { params }),
  approve: (id: string) => api.patch(`/testimonials/${id}/approve`),
  reject: (id: string) => api.patch(`/testimonials/${id}/reject`),
  create: (data: unknown) => api.post('/testimonials', data),
  delete: (id: string) => api.delete(`/testimonials/${id}`),
}

export const blogAPI = {
  getAll: (params?: { page?: number; published?: boolean }) => api.get('/blog', { params }),
  getBySlug: (slug: string) => api.get(`/blog/${slug}`),
  create: (data: unknown) => api.post('/blog', data),
  update: (id: string, data: unknown) => api.put(`/blog/${id}`, data),
  delete: (id: string) => api.delete(`/blog/${id}`),
  togglePublish: (id: string, published: boolean) => api.patch(`/blog/${id}/publish`, { published }),
}

export const chatbotAPI = {
  sendMessage: (message: string, sessionId?: string) =>
    api.post('/chatbot/message', { message, sessionId }),
}

export const analyticsAPI = {
  trackPageView: (path: string) => api.post('/analytics/pageview', { path }),
  getStats: () => api.get('/analytics/stats'),
  getVisitorTrend: (period: 'daily' | 'weekly' | 'monthly') =>
    api.get('/analytics/visitors', { params: { period } }),
}

export const settingsAPI = {
  get: () => api.get('/settings'),
  update: (data: unknown) => api.put('/settings', data),
}
