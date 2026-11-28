import axios from 'axios';
export const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'https://navira-ygoi.onrender.com/api',
timeout: 30000,
    withCredentials: true
});
export async function loadProducts() {
    const { data } = await api.get('/products');
    return Array.isArray(data) ? data : [];
}
export async function placeOrder(payload) {
    const { data } = await api.post('/orders', payload);
    return data;
}
