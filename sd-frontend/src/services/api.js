import axios from 'axios'

const API = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL || 'http://localhost:8000',
})

export const startInterview = (data) => API.post('/api/interviews/start', data)
export const listInterviews = () => API.get('/api/interviews/list')
export const getInterview = (id) => API.get(`/api/interviews/${id}`)