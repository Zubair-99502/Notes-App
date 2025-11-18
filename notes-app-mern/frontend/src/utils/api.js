// frontend/src/utils/api.js (Updated)

import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Axios Interceptor: Har request se pehle yeh code chalega
api.interceptors.request.use(config => {
    // localStorage se token nikalna
    const token = localStorage.getItem('token');

    // Agar token maujood hai toh header mein shamil kar do
    if (token) {
        config.headers['x-auth-token'] = token;
    }
    return config;
}, error => {
    return Promise.reject(error);
});

export default api;