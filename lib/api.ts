const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

interface FetchOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  body?: any;
  headers?: Record<string, string>;
}

async function apiFetch(endpoint: string, options: FetchOptions = {}) {
  const { method = 'GET', body, headers = {} } = options;

  const config: RequestInit = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || `API Error: ${response.status}`);
    }

    return await response.json();
  } catch (error: any) {
    throw error;
  }
}

// Auth APIs
export const authAPI = {
  register: (data: any) =>
    apiFetch('/api/auth/register', { method: 'POST', body: data }),
  login: (data: any) =>
    apiFetch('/api/auth/login', { method: 'POST', body: data }),
  logout: () =>
    apiFetch('/api/auth/logout', { method: 'POST' }),
  getProfile: () =>
    apiFetch('/api/auth/profile'),
};

// Donor APIs
export const donorAPI = {
  searchDonors: (params: Record<string, any>) => {
    const queryString = new URLSearchParams(params).toString();
    return apiFetch(`/api/donors/search?${queryString}`);
  },
  getAllDonors: (page = 1, limit = 20) =>
    apiFetch(`/api/donors?page=${page}&limit=${limit}`),
  updateProfile: (data: any) =>
    apiFetch('/api/donors/update', { method: 'PUT', body: data }),
  updateDonation: (data: any) =>
    apiFetch('/api/donors/update-donation', { method: 'PUT', body: data }),
};

// Blood Request APIs
export const requestAPI = {
  getAllRequests: (page = 1, limit = 10, status = 'Active') =>
    apiFetch(`/api/requests?page=${page}&limit=${limit}&status=${status}`),
  createRequest: (data: any) =>
    apiFetch('/api/requests', { method: 'POST', body: data }),
  updateRequest: (id: string, data: any) =>
    apiFetch(`/api/requests/${id}`, { method: 'PUT', body: data }),
  deleteRequest: (id: string) =>
    apiFetch(`/api/requests/${id}`, { method: 'DELETE' }),
};

// Contact API
export const contactAPI = {
  sendMessage: (data: any) =>
    apiFetch('/api/contact', { method: 'POST', body: data }),
};

// Admin APIs
export const adminAPI = {
  getStats: () =>
    apiFetch('/api/admin/stats'),
  getUsers: (page = 1, limit = 20, role = 'donor', search = '') =>
    apiFetch(`/api/admin/users?page=${page}&limit=${limit}&role=${role}&search=${search}`),
  updateUser: (id: string, data: any) =>
    apiFetch(`/api/admin/users/${id}`, { method: 'PUT', body: data }),
  deleteUser: (id: string) =>
    apiFetch(`/api/admin/users/${id}`, { method: 'DELETE' }),
  getContactMessages: (page = 1, limit = 20) =>
    apiFetch(`/api/admin/contact?page=${page}&limit=${limit}`),
  deleteContactMessage: (id: string) =>
    apiFetch('/api/admin/contact', { method: 'DELETE', body: { id } }),
};
