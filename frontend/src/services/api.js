// API Service - centralized Axios instance for API calls
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const facultyService = {
  getAll: () => api.get('/faculty'),
  getById: (id) => api.get(`/faculty/${id}`),
  create: (data) => api.post('/faculty', data),
  update: (id, data) => api.put(`/faculty/${id}`, data),
  delete: (id) => api.delete(`/faculty/${id}`),
  getByDepartment: (department) => api.get(`/faculty/department/${department}`)
};

export const roomService = {
  getAll: () => api.get('/rooms'),
  getById: (id) => api.get(`/rooms/${id}`),
  create: (data) => api.post('/rooms', data),
  update: (id, data) => api.put(`/rooms/${id}`, data),
  delete: (id) => api.delete(`/rooms/${id}`),
  getByBuilding: (building) => api.get(`/rooms/building/${building}`)
};

export const timetableService = {
  getAll: () => api.get('/timetable'),
  getById: (id) => api.get(`/timetable/entry/${id}`),
  create: (data) => api.post('/timetable', data),
  update: (id, data) => api.put(`/timetable/${id}`, data),
  delete: (id) => api.delete(`/timetable/${id}`),
  deleteAll: () => api.delete('/timetable'),
  getAvailableNow: () => api.get('/timetable/availability/now'),
  getAvailability: (params) => api.get('/timetable/availability/query', { params }),
  getByDepartment: (department) => api.get(`/timetable/department/${department}`),
  bulkImport: (data) => api.post('/timetable/bulk/import', data)
};

export const authService = {
  login: (username, password) => api.post('/auth/login', { username, password }),
  initAdmin: () => api.post('/auth/init-admin')
};

export default api;
