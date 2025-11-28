// API Configuration
const API_BASE_URL = 'http://localhost:1010';

// API endpoints
export const API_ENDPOINTS = {
  // Auth endpoints
  LOGIN: '/api/auth/login',
  REGISTER: '/api/auth/register',
  
  // Event endpoints
  EVENTS: '/api/events',
  PUBLIC_EVENTS: '/api/public/events',
  
  // Booking endpoints
  BOOKINGS: '/api/bookings',
  
  // User endpoints
  USERS: '/api/users',
  
  // Admin endpoints
  ADMIN: '/api/admin',
};

// API utility functions
export const apiRequest = async (endpoint: string, options: RequestInit = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultOptions: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  // Add auth token if available
  const token = localStorage.getItem('token');
  if (token) {
    defaultOptions.headers = {
      ...defaultOptions.headers,
      'Authorization': `Bearer ${token}`,
    };
  }

  try {
    const response = await fetch(url, defaultOptions);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
};

// Test connection function
export const testConnection = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/public/events`);
    return response.ok;
  } catch (error) {
    console.error('Connection test failed:', error);
    return false;
  }
};

export default API_BASE_URL;