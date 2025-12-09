import axios from 'axios';
import { ACCESS_TOKEN, REFRESH_TOKEN } from './constants';

console.log("URL DA API:", import.meta.env.VITE_API_URL);

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL
});

api.interceptors.request.use(
    (config) => {
        const Token = localStorage.getItem(ACCESS_TOKEN);
        if (Token) {
            config.headers.Authorization = `Bearer ${Token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
)

export default api;