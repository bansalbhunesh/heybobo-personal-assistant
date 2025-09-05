import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:3001';

// Create axios instance with better configuration
export const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
    console.log('Request config:', config);
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    console.log(`API Response: ${response.status} ${response.config.url}`);
    console.log('Response data:', response.data);
    return response;
  },
  (error) => {
    console.error('API Error:', error);
    console.error('Error response:', error.response);
    console.error('Error message:', error.message);
    
    // Handle 401 errors globally
    if (error.response?.status === 401) {
      console.log('Unauthorized - clearing auth data');
      localStorage.removeItem('token');
      localStorage.removeItem('name');
      localStorage.removeItem('user');
      
      // Redirect to login if not already there
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    
    return Promise.reject(error);
  }
);

// Auth management
export function setAuth(token) {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    console.log('Auth token set');
  } else {
    delete api.defaults.headers.common['Authorization'];
    console.log('Auth token removed');
  }
}

// Clear auth
export function clearAuth() {
  delete api.defaults.headers.common['Authorization'];
  localStorage.removeItem('token');
  localStorage.removeItem('name');
  localStorage.removeItem('user');
  console.log('Auth cleared');
}

// Initialize auth from localStorage
export function initAuth() {
  const token = localStorage.getItem('token');
  if (token) {
    setAuth(token);
    return true;
  }
  return false;
}

// Auth API functions
export const authAPI = {
  register: async (userData) => {
    const response = await api.post('/api/auth/register', userData);
    return response.data;
  },
  
  login: async (credentials) => {
    const response = await api.post('/api/auth/login', credentials);
    return response.data;
  },
  
  verify: async () => {
    const response = await api.get('/api/auth/me');
    return response.data;
  }
};

// Tasks API functions
export const tasksAPI = {
  getAll: async () => {
    const response = await api.get('/api/tasks');
    return response.data;
  },
  
  create: async (taskData) => {
    const response = await api.post('/api/tasks', taskData);
    return response.data;
  },
  
  update: async (id, taskData) => {
    const response = await api.put(`/api/tasks/${id}`, taskData);
    return response.data;
  },
  
  delete: async (id) => {
    const response = await api.delete(`/api/tasks/${id}`);
    return response.data;
  },
  
  getStats: async () => {
    const response = await api.get('/api/tasks/stats/overview');
    return response.data;
  }
};

// Initialize auth on module load
initAuth();
