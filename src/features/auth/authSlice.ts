import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface AuthUser { name: string; email: string; role: string; }
interface AuthState { user: AuthUser | null; token: string | null; }

const saved = localStorage.getItem('titletec-auth');
const initialState: AuthState = saved ? JSON.parse(saved) : { user: null, token: null };

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        login: (state, action: PayloadAction<{ user: AuthUser; token: string }>) => {
            state.user = action.payload.user;
            state.token = action.payload.token;
            localStorage.setItem('titletec-auth', JSON.stringify(action.payload));
            localStorage.setItem('token', action.payload.token);
        },
        logout: (state) => {
            state.user = null;
            state.token = null;
            localStorage.removeItem('titletec-auth');
            localStorage.removeItem('token');
        },
    },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;