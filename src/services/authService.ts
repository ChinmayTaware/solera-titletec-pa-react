import { http } from './api';
import type { AuthUser } from '../features/auth/authSlice';

// Dummy credentials for demo. Set VITE_USE_MOCK=false to call the real User microservice.
export const DUMMY_USER = {
    email: 'admin@solera.com',
    password: 'Admin@123',
    name: 'Chinmay Taware',
    role: 'Admin',
};

export async function loginApi(email: string, password: string): Promise<{ user: AuthUser; token: string }> {
    if (import.meta.env.VITE_USE_MOCK !== 'false') {
        await new Promise((r) => setTimeout(r, 500));
        if (email.trim().toLowerCase() === DUMMY_USER.email && password === DUMMY_USER.password) {
            return {
                user: { name: DUMMY_USER.name, email: DUMMY_USER.email, role: DUMMY_USER.role },
                token: 'dummy-jwt-token',
            };
        }
        throw new Error('Invalid email or password');
    }
    const { data } = await http.post('/users/login', { email, password });
    return data;
}

export async function logoutApi() {
    if (import.meta.env.VITE_USE_MOCK === 'false') {
        try { await http.post('/users/logout'); } catch { /* ignore */ }
    }
}