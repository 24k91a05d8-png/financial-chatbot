import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000';

// API client configuration
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000, // Increased timeout to 30 seconds
  headers: {
    'Content-Type': 'application/json',
  },
});

// Portfolio API
export const portfolioAPI = {
  // Get all portfolio items
  getAll: async () => {
    const response = await apiClient.get('/api/portfolio');
    return response.data;
  },

  // Add new portfolio item
  add: async (item: {
    symbol: string;
    name: string;
    quantity: number;
    currentPrice: number;
    purchasePrice: number;
    type?: string;
  }) => {
    const response = await apiClient.post('/api/portfolio', item);
    return response.data;
  },

  // Update portfolio item
  update: async (id: number, updates: {
    currentPrice?: number;
    quantity?: number;
    name?: string;
  }) => {
    const response = await apiClient.put(`/api/portfolio/${id}`, updates);
    return response.data;
  },

  // Delete portfolio item
  delete: async (id: number) => {
    const response = await apiClient.delete(`/api/portfolio/${id}`);
    return response.data;
  },
};

// Savings Goals API
export const goalsAPI = {
  // Get all savings goals
  getAll: async () => {
    const response = await apiClient.get('/api/goals');
    return response.data;
  },

  // Add new savings goal
  add: async (goal: {
    title: string;
    description?: string;
    targetAmount: number;
    currentAmount?: number;
    targetDate: string;
    category?: string;
  }) => {
    const response = await apiClient.post('/api/goals', goal);
    return response.data;
  },

  // Update savings goal
  update: async (id: number, updates: {
    currentAmount?: number;
    title?: string;
    description?: string;
  }) => {
    const response = await apiClient.put(`/api/goals/${id}`, updates);
    return response.data;
  },
};

// User Profile API
export const profileAPI = {
  // Get user profile
  get: async () => {
    const response = await apiClient.get('/api/profile');
    return response.data;
  },

  // Update user profile
  update: async (updates: {
    riskTolerance?: string;
    monthlyIncome?: number;
    monthlyExpenses?: number;
    financialGoals?: string;
  }) => {
    const response = await apiClient.put('/api/profile', updates);
    return response.data;
  },
};

// Chat API
export const chatAPI = {
  // Send message to AI
  sendMessage: async (message: string, context?: any) => {
    try {
      const response = await apiClient.post('/chat', {
        message,
        context,
      });
      return response.data;
    } catch (error: any) {
      // Enhanced error handling with retry logic
      if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
        console.warn('Request timeout, retrying...');
        // Retry once with longer timeout
        try {
          const retryResponse = await axios.post(`${API_BASE_URL}/chat`, {
            message,
            context,
          }, { timeout: 60000 });
          return retryResponse.data;
        } catch (retryError: any) {
          throw new Error(`Chat service unavailable: ${retryError.message}`);
        }
      }
      throw error;
    }
  },
};

// Database Management API
export const databaseAPI = {
  // Initialize database
  init: async () => {
    const response = await apiClient.post('/init-db');
    return response.data;
  },

  // Health check
  health: async () => {
    const response = await apiClient.get('/health');
    return response.data;
  },
};

// Connection test utility
export const testConnection = async () => {
  try {
    const response = await apiClient.get('/health', { timeout: 5000 });
    return { connected: true, data: response.data };
  } catch (error: any) {
    return { connected: false, error: error.message };
  }
};

// Error handling utility
export const handleAPIError = (error: any) => {
  if (error.response) {
    // Server responded with error status
    console.error('API Error:', error.response.data);
    return error.response.data.error || 'An error occurred';
  } else if (error.request) {
    // Request made but no response
    console.error('Network Error:', error.request);
    return 'Network error - please check your connection';
  } else {
    // Other error
    console.error('Error:', error.message);
    return error.message || 'An unexpected error occurred';
  }
};

export default apiClient;
