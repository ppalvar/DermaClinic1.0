import axios, { type AxiosInstance } from 'axios';

const BASE_URL: string = import.meta.env.VITE_API_URL ?? 'http://localhost:57379/';

const api: AxiosInstance = axios.create({ baseURL: BASE_URL });

// Attach JWT on every request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('gfa_token'); 
    const lang = localStorage.getItem('gfa_lang'); 
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    if (lang) {
        config.headers.Language = lang;
    }
    return config;
});

// Redirect to login on 401
api.interceptors.response.use(
    (res) => res,
    (err: unknown) => {
        if (
            axios.isAxiosError(err) &&
            err.response?.status === 401
        ) {
            localStorage.removeItem('gfa_token');
            localStorage.removeItem('gfa_user');
            window.location.href = '/backoffice/login';
        }
        return Promise.reject(err);
    }
);

export default api;