import axios from 'axios';

export const BASE_URL = 'https://zomato-clone-api-5e4m.onrender.com';

const api = axios.create({
  baseURL: `${BASE_URL}/api`,
});

let store;
export const injectStore = (_store) => {
  store = _store;
};

// Attach JWT token to every request automatically
api.interceptors.request.use((config) => {
  if (store) {
    const token = store.getState().auth.token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// Handle global response errors
api.interceptors.response.use(
  (res) => res,
  (err) => {
    const msg = err.response?.data?.message || 'Something went wrong';
    if (err.response?.status === 401) {
      // Clear token and redirect to login if unauthorized
      if (store) {
        store.dispatch({ type: 'auth/logout' });
      }
      sessionStorage.removeItem('persist:root'); // Clear persist cache
      window.location.href = '/login';
    }
    return Promise.reject(new Error(msg));
  }
);

export const getImageUrl = (path) => {
  if (!path) return '';
  if (path.startsWith('http') || path.startsWith('data:') || path.startsWith('blob:')) return path;
  return `${BASE_URL}${path.startsWith('/') ? '' : '/'}${path}`;
};

export default api;
