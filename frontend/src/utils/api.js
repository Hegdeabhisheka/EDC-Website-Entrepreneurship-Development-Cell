import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' }
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('edc_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('edc_token');
      localStorage.removeItem('edc_user');
    }
    return Promise.reject(error);
  }
);

export default API;

// Auth
export const login = (data) => API.post('/auth/login', data);
export const register = (data) => API.post('/auth/register', data);
export const getMe = () => API.get('/auth/me');

// Events
export const getEvents = (params) => API.get('/events', { params });
export const getEvent = (id) => API.get(`/events/${id}`);
export const createEvent = (data) => API.post('/events', data);
export const updateEvent = (id, data) => API.put(`/events/${id}`, data);
export const deleteEvent = (id) => API.delete(`/events/${id}`);

// Startups
export const submitStartup = (data) => API.post('/startups', data);
export const getStartups = (params) => API.get('/startups', { params });
export const getStartup = (id) => API.get(`/startups/${id}`);
export const updateStartupStatus = (id, data) => API.put(`/startups/${id}/status`, data);
export const deleteStartup = (id) => API.delete(`/startups/${id}`);

// Contact
export const submitContact = (data) => API.post('/contact', data);
export const getContacts = (params) => API.get('/contact', { params });
export const updateContact = (id, data) => API.put(`/contact/${id}`, data);

// MOU
export const getMOUs = (params) => API.get('/mou', { params });
export const createMOU = (data) => API.post('/mou', data);
export const updateMOU = (id, data) => API.put(`/mou/${id}`, data);
export const deleteMOU = (id) => API.delete(`/mou/${id}`);

// Team
export const getTeam = (params) => API.get('/team', { params });
export const createTeamMember = (data) => API.post('/team', data);
export const updateTeamMember = (id, data) => API.put(`/team/${id}`, data);
export const deleteTeamMember = (id) => API.delete(`/team/${id}`);

// Stats
export const getAdminStats = () => API.get('/stats');
export const getPublicStats = () => API.get('/stats/public');
