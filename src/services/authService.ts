import api from './api';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  name: string;
  password: string;
  role?: 'owner' | 'admin' | 'member' | 'viewer';
  team_name?: string;
  plan?: string;
}

export interface User {
  id: number;
  email: string;
  name: string;
  role: 'owner' | 'admin' | 'member' | 'viewer';
  is_active: boolean;
  avatar?: string;
  last_login?: string;
  created_at: string;
  updated_at: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: User;
}

class AuthService {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await api.post('/auth/login', credentials);
    const authData = response.data;
    
    // Store tokens in localStorage
    localStorage.setItem('access_token', authData.access_token);
    localStorage.setItem('user', JSON.stringify(authData.user));
    
    return authData;
  }

  async register(userData: RegisterData): Promise<AuthResponse> {
    const response = await api.post('/auth/register', userData);
    const authData = response.data;
    
    // Store tokens in localStorage
    localStorage.setItem('access_token', authData.access_token);
    localStorage.setItem('user', JSON.stringify(authData.user));
    
    return authData;
  }

  async logout(): Promise<void> {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Clear local storage regardless of API call success
      localStorage.removeItem('access_token');
      localStorage.removeItem('user');
    }
  }

  async getCurrentUser(): Promise<User> {
    const response = await api.get('/auth/me');
    return response.data;
  }

  async getCurrentUserWithTeam(): Promise<{ user: User; team: any | null }> {
    try {
      const [userResponse, teamResponse] = await Promise.allSettled([
        api.get('/auth/me'),
        api.get('/teams/me')
      ]);

      const user = userResponse.status === 'fulfilled' ? userResponse.value.data : null;
      const team = teamResponse.status === 'fulfilled' ? teamResponse.value.data : null;

      if (!user) {
        throw new Error('Failed to fetch user data');
      }

      return { user, team };
    } catch (error) {
      console.error('Error fetching user and team data:', error);
      throw error;
    }
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('access_token');
  }

  getStoredUser(): User | null {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }

  getToken(): string | null {
    return localStorage.getItem('access_token');
  }
}

export default new AuthService();