const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

/**
 * Universal API Client configured to automatically include 
 * HttpOnly credentials/cookies on every request.
 */
export const apiClient = {
    async post(endpoint, data) {
        const response = await fetch(`${BASE_URL}${endpoint}`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        // Even if the response is an error (400, 500), try to parse JSON
        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.detail || result.message || 'API request failed');
        }

        return result;
    },

    async get(endpoint) {
        const response = await fetch(`${BASE_URL}${endpoint}`, {
            method: 'GET',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
            }
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.detail || result.message || 'API request failed');
        }

        return result;
    }
};
