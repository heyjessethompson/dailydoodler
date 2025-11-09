import { projectId, publicAnonKey } from './supabase/info';

const BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-0bd7786b`;

// Helper to get auth token from session storage
export const getAuthToken = (): string | null => {
  return sessionStorage.getItem('doodle_auth_token');
};

export const setAuthToken = (token: string) => {
  sessionStorage.setItem('doodle_auth_token', token);
};

export const clearAuthToken = () => {
  sessionStorage.removeItem('doodle_auth_token');
};

// Helper to make authenticated requests
const makeRequest = async (endpoint: string, options: RequestInit = {}) => {
  const token = getAuthToken();
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token || publicAnonKey}`,
    ...options.headers,
  };
  
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });
  
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(error.error || `Request failed with status ${response.status}`);
  }
  
  return response.json();
};

// Auth API
export const signUp = async (email: string, password: string, name: string) => {
  return makeRequest('/auth/signup', {
    method: 'POST',
    body: JSON.stringify({ email, password, name }),
  });
};

export const signIn = async (email: string, password: string) => {
  const result = await makeRequest('/auth/signin', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  
  if (result.session?.access_token) {
    setAuthToken(result.session.access_token);
  }
  
  return result;
};

export const signOut = () => {
  clearAuthToken();
};

// Doodle API
export const getDoodlesForMonth = async (monthKey: string) => {
  return makeRequest(`/doodles/${monthKey}`);
};

export const addDoodle = async (monthKey: string, day: number, title: string | undefined, imageData: string) => {
  return makeRequest('/doodles', {
    method: 'POST',
    body: JSON.stringify({ monthKey, day, title, imageData }),
  });
};

export const deleteDoodle = async (doodleId: string) => {
  return makeRequest(`/doodles/${doodleId}`, {
    method: 'DELETE',
  });
};
