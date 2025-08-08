// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const API_ENDPOINTS = {
    // Auth endpoints
    LOGIN: `${API_BASE_URL}/auth/login`,
    REGISTER: `${API_BASE_URL}/auth/register`,
    LOGOUT: `${API_BASE_URL}/auth/logout`,
    REFRESH_TOKEN: `${API_BASE_URL}/auth/refresh`,
    
    // User endpoints
    PROFILE: `${API_BASE_URL}/user/profile`,
    UPDATE_PROFILE: `${API_BASE_URL}/user/profile`,
    UPLOAD_AVATAR: `${API_BASE_URL}/user/upload-avatar`,
    CHANGE_PASSWORD: `${API_BASE_URL}/user/change-password`,
    
    // Health check
    HEALTH: `${API_BASE_URL.replace('/api', '')}/health`,
};

export const APP_CONFIG = {
    APP_NAME: import.meta.env.VITE_APP_NAME || 'AuthFlow',
    APP_VERSION: import.meta.env.VITE_APP_VERSION || '1.0.0',
    API_TIMEOUT: 10000, // 10 seconds
    MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
};

export default API_BASE_URL;
