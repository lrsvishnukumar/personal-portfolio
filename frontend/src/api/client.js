const rawBase = import.meta.env.VITE_API_BASE_URL || '';
const API_BASE = rawBase.replace(/\/+$/, '');

export function getAuthToken() {
  return localStorage.getItem('portfolio_admin_token');
}

export function setAuthToken(token) {
  if (token) {
    localStorage.setItem('portfolio_admin_token', token);
  } else {
    localStorage.removeItem('portfolio_admin_token');
  }
}

async function request(path, options = {}) {
  const token = getAuthToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message =
      data?.details?.[0]?.message || data?.error || `Request failed (${response.status})`;
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }
  return data;
}

export const api = {
  getPortfolio: () => request('/api/portfolio'),
  getAbout: () => request('/api/about'),
  updateAbout: (payload) =>
    request('/api/about', { method: 'PUT', body: JSON.stringify(payload) }),

  login: (identifier, password) =>
    request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ identifier, password }),
    }),
  getMe: () => request('/api/auth/me'),
  changePassword: (currentPassword, newPassword) =>
    request('/api/auth/password', {
      method: 'PUT',
      body: JSON.stringify({ currentPassword, newPassword }),
    }),

  submitContact: (payload) =>
    request('/api/contact', { method: 'POST', body: JSON.stringify(payload) }),
  listMessages: () => request('/api/contact'),
  markMessageRead: (id, is_read) =>
    request(`/api/contact/${id}/read`, {
      method: 'PATCH',
      body: JSON.stringify({ is_read }),
    }),
  deleteMessage: (id) => request(`/api/contact/${id}`, { method: 'DELETE' }),

  // Generic resource helpers
  listResource: (resource) => request(`/api/${resource}`),
  createResource: (resource, payload) =>
    request(`/api/${resource}`, { method: 'POST', body: JSON.stringify(payload) }),
  updateResource: (resource, id, payload) =>
    request(`/api/${resource}/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteResource: (resource, id) =>
    request(`/api/${resource}/${id}`, { method: 'DELETE' }),
};
