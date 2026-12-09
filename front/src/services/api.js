import axios from 'axios';

let inMemoryAuthToken = null;

export const apiClient = axios.create({
  baseURL: '/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    'X-Requested-With': 'DraftwellClient',
  },
});

apiClient.interceptors.request.use((config) => {
  if (inMemoryAuthToken) {
    config.headers.Authorization = `Bearer ${inMemoryAuthToken}`;
  }
  return config;
});

export function setAuthToken(token) {
  inMemoryAuthToken = token || null;
}

export function getApiErrorMessage(error, fallback = 'Something went wrong. Please try again.') {
  if (axios.isAxiosError(error)) {
    const serverMsg = error.response?.data?.message;
    if (serverMsg) return serverMsg;
    if (error.message) return error.message;
  }
  if (error instanceof Error && error.message) return error.message;
  return fallback;
}

export const authService = {
  async login(payload) {
    const { data } = await apiClient.post('/auth/login', payload);
    setAuthToken(data.token);
    return data.user;
  },

  async register(payload) {
    const { data } = await apiClient.post('/auth/register', payload);
    setAuthToken(data.token);
    return data.user;
  },

  async me() {
    const { data } = await apiClient.get('/auth/me');
    return data.user;
  },

  async updateProfile(payload) {
    const { data } = await apiClient.patch('/auth/me', payload);
    return data.user;
  },

  async forgotPassword(email) {
    const { data } = await apiClient.post('/auth/forgot-password', { email });
    return data.message;
  },

  async logout() {
    try {
      await apiClient.post('/auth/logout');
    } finally {
      setAuthToken(null);
    }
  },
};

export const resumeService = {
  async list() {
    const { data } = await apiClient.get('/resumes');
    return data.resumes;
  },

  async get(id) {
    const { data } = await apiClient.get(`/resumes/${id}`);
    return data.resume;
  },

  async create(payload) {
    const { data } = await apiClient.post('/resumes', payload);
    return data.resume;
  },

  async update(id, payload) {
    const { data } = await apiClient.put(`/resumes/${id}`, payload);
    return data.resume;
  },

  async duplicate(id) {
    const { data } = await apiClient.post(`/resumes/${id}/duplicate`);
    return data.resume;
  },

  async remove(id) {
    await apiClient.delete(`/resumes/${id}`);
  },
};
