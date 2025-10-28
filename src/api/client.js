//const API_BASE_URL = import.meta?.env?.VITE_API_BASE_URL || 'https://backend-9znf.onrender.com';
const API_BASE_URL ='https://backend-9znf.onrender.com/api';


function getAuthToken() {
  try {
    return localStorage.getItem('token') || '';
  } catch (_) {
    return '';
  }
}

export async function apiRequest(path, options = {}) {
  const url = `${API_BASE_URL}${path}`;
  const headers = new Headers(options.headers || {});
  if (!headers.has('Content-Type') && options.body && !(options.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }
  const token = getAuthToken();
  if (token) headers.set('Authorization', `Bearer ${token}`);

  const response = await fetch(url, { ...options, headers });
  const contentType = response.headers.get('content-type') || '';
  const isJson = contentType.includes('application/json');
  const data = isJson ? await response.json() : await response.text();
  if (!response.ok) {
    const message = (isJson && data && (data.msg || data.error)) || response.statusText || 'Request failed';
    throw new Error(message);
  }
  return data;
}

export const api = {
  // Auth
  signup: (payload) => apiRequest('/auth/signup', { method: 'POST', body: JSON.stringify(payload) }),
  login: (payload) => apiRequest('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),

  // Events
  listEvents: () => apiRequest('/events', { method: 'GET' }),
  getEvent: (id) => apiRequest(`/events/${id}`, { method: 'GET' }),
  createEvent: (payload) => apiRequest('/events', { method: 'POST', body: JSON.stringify(payload) }),
  updateEvent: (id, payload) => apiRequest(`/events/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteEvent: (id) => apiRequest(`/events/${id}`, { method: 'DELETE' }),

  // Registrations
  register: (eventId) => apiRequest('/registrations', { method: 'POST', body: JSON.stringify({ eventId }) }),
};


