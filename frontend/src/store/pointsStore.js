import { create } from 'zustand';
import api from '../services/api';

export const usePointsStore = create((set) => ({
    balance: 0,
    isLoading: false,

    fetchBalance: async () => {
        set({ isLoading: true });
        try {
            const response = await api.get('/auth/profile');
            set({ balance: response.data.data.user.points_balance, isLoading: false });
        } catch (error) {
            console.error('Failed to fetch points balance:', error);
            set({ isLoading: false });
        }
    },

    updateBalance: (newBalance) => set({ balance: newBalance }),
}));
