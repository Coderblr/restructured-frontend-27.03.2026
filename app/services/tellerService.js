import { apiClient } from './apiClient';

export const tellerService = {
    signOn: async (data) => {
        // Expected data: { server, bog, teller_no }
        return await apiClient.post('/sigon', data);
    },

    reset: async (data) => {
        // Expected data: { server, bog, teller_no }
        return await apiClient.post('/tellerr', data);
    },

    create: async (data) => {
        // Expected data: { bog, route, teller_no, group_no, cap_level, user_name, branch_no, user_type }
        return await apiClient.post('/tellercreation', data);
    }
};
