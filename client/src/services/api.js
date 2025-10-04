import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Movies API
export const moviesAPI = {
  getAll: async () => {
    const response = await api.get('/movies');
    return response.data;
  },
  getById: async (id) => {
    const response = await api.get(`/movies/${id}`);
    return response.data;
  },
};

// Recommendations API
export const recommendationsAPI = {
  getAll: async () => {
    const response = await api.get('/recommendations');
    return response.data;
  },
};

// Upcoming Movies API
export const upcomingAPI = {
  getAll: async () => {
    const response = await api.get('/upcoming');
    return response.data;
  },
};

export default api;
