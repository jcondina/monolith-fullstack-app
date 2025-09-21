import axios from 'axios';

const api = axios.create({
    baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
    timeout: 10000,
});

// Example API calls
export const fetchSampleData = async () => {
    const response = await api.get('/sample');
    return response.data;
};

export const createSampleData = async (data: unknown) => {
    const response = await api.post('/sample', data);
    return response.data;
};

export const loginUser = async (credentials: { email: string; password: string }) => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
};

export const fetchUserData = async () => {
    const response = await api.get('/auth/user');
    return response.data;
};

export default api;