import axios from 'axios';

// Create a mockable Axios client
const apiClient = axios.create({
  baseURL: 'https://api.powermentor.ai/v1',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 5000,
});

// Request Interceptor (adds authorization token if exists)
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('pm_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    // For mockup purposes: Log actual requests out to developer console
    console.log(`[API Mock Request] ${config.method.toUpperCase()} ${config.url}`, config.data || '');
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor (handles errors globally)
apiClient.interceptors.response.use(
  (response) => {
    console.log(`[API Mock Response]`, response.data);
    return response;
  },
  (error) => {
    console.error(`[API Mock Error]`, error.response || error.message);
    return Promise.reject(error);
  }
);

// Auth Services API
export const authService = {
  login: async (email, password) => {
    // Simulation: in production this calls api endpoint
    // return apiClient.post('/auth/login', { email, password });
    await new Promise(resolve => setTimeout(resolve, 800));
    return {
      data: {
        token: 'mock-jwt-token-12345',
        user: { name: 'Julian Smith', email, level: 4, xp: 1450 }
      }
    };
  },
  
  signup: async (username, email, password) => {
    // return apiClient.post('/auth/signup', { username, email, password });
    await new Promise(resolve => setTimeout(resolve, 800));
    return {
      data: {
        token: 'mock-jwt-token-12345',
        user: { name: username, email, level: 1, xp: 0 }
      }
    };
  },

  updateProfile: async (profileData) => {
    // return apiClient.put('/user/profile', profileData);
    await new Promise(resolve => setTimeout(resolve, 600));
    return { data: { success: true, profile: profileData } };
  }
};

// Chat Services API
export const chatService = {
  getChats: async () => {
    // return apiClient.get('/chats');
    await new Promise(resolve => setTimeout(resolve, 500));
    return { data: [] };
  },

  getMessages: async (chatId) => {
    // return apiClient.get(`/chats/${chatId}/messages`);
    await new Promise(resolve => setTimeout(resolve, 500));
    return { data: [] };
  },

  postMessage: async (chatId, text) => {
    // return apiClient.post(`/chats/${chatId}/messages`, { text });
    await new Promise(resolve => setTimeout(resolve, 1000));
    return {
      data: {
        message: { id: `msg-${Date.now()}`, sender: 'ai', text: 'Simulated reply text', timestamp: new Date().toISOString() }
      }
    };
  }
};

// Missions Services API
export const missionService = {
  getMissions: async () => {
    // return apiClient.get('/missions');
    await new Promise(resolve => setTimeout(resolve, 400));
    return { data: [] };
  },

  completeMission: async (missionId) => {
    // return apiClient.post(`/missions/${missionId}/complete`);
    await new Promise(resolve => setTimeout(resolve, 300));
    return { data: { success: true, xpEarned: 150 } };
  }
};

export default apiClient;
