import axios from 'axios';
export const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8083/api',
    timeout: 12000,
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
