import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import api from '../services/api';

export const useAuthStore = create(
    persist(
        (set) => ({
            user: null,
            token: null,
            isAuthenticated: false,

            login: async (email, password) => {
                const response = await api.post('/auth/login', { email, password });
                const { user, token } = response.data.data;
                set({ user, token, isAuthenticated: true });
                return response.data;
            },

            logout: () => {
                set({ user: null, token: null, isAuthenticated: false });
            },

            fetchProfile: async () => {
                const response = await api.get('/auth/profile');
                set({ user: response.data.data.user });
            },
        }),
        {
            name: 'bank-sampah-auth',
            partialize: (state) => ({ token: state.token }),
        }
    )
);
