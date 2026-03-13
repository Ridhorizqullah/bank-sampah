import api from './api';

export const rewardService = {
    fetchRewards: async () => {
        const response = await api.get('/rewards');
        return response.data.data.rewards;
    },
};
