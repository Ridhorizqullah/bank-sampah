import api from './api';

export const redeemService = {
    redeemReward: async (payload) => {
        // payload: { reward_id, phone_number }
        const response = await api.post('/redeem', payload);
        return response.data;
    },
    fetchHistory: async () => {
        const response = await api.get('/redeem/history');
        return response.data.data.redeems;
    },
};
