import api from './api';

export interface Subscription {
  id: number;
  plan: 'LITE' | 'INTERMEDIATE' | 'ADVANCED';
  status: 'ACTIVE' | 'INACTIVE' | 'CANCELLED' | 'PAST_DUE';
  current_period_start: string;
  current_period_end: string;
  products_analyzed: number;
  products_limit: number;
  created_at: string;
  updated_at: string;
}

export interface TeamMember {
  id: number;
  user_id: number;
  role: 'owner' | 'admin' | 'member' | 'viewer';
  is_active: boolean;
  joined_at: string;
  user: {
    id: number;
    name: string;
    email: string;
    avatar?: string;
  };
}

export interface Team {
  id: number;
  name: string;
  plan: 'LITE' | 'INTERMEDIATE' | 'ADVANCED';
  owner_id: number;
  settings?: Record<string, any>;
  created_at: string;
  updated_at: string;
  subscription?: Subscription;
  members?: TeamMember[];
  owner?: {
    id: number;
    name: string;
    email: string;
    avatar?: string;
  };
}

export interface TeamCreate {
  name: string;
  plan: 'LITE' | 'INTERMEDIATE' | 'ADVANCED';
}

export interface TeamUpdate {
  name?: string;
  settings?: Record<string, any>;
}

class TeamService {
  async getMyTeam(): Promise<Team | null> {
    try {
      const response = await api.get('/teams/me');
      return response.data;
    } catch (error: any) {
      if (error.response?.status === 404) {
        return null;
      }
      throw error;
    }
  }

  async createTeam(teamData: TeamCreate): Promise<Team> {
    const response = await api.post('/teams', teamData);
    return response.data;
  }

  async getTeam(teamId: number): Promise<Team> {
    const response = await api.get(`/teams/${teamId}`);
    return response.data;
  }

  async updateTeam(teamId: number, teamData: TeamUpdate): Promise<Team> {
    const response = await api.put(`/teams/${teamId}`, teamData);
    return response.data;
  }

  async deleteTeam(teamId: number): Promise<void> {
    await api.delete(`/teams/${teamId}`);
  }
}

export default new TeamService();