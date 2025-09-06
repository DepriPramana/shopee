import api from './api';

export interface Notification {
  id: number;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  created_at: string;
  updated_at: string;
}

export interface NotificationCreate {
  title: string;
  message: string;
  type?: 'info' | 'success' | 'warning' | 'error';
}

class NotificationService {
  async getNotifications(unreadOnly: boolean = false): Promise<Notification[]> {
    const url = unreadOnly ? '/notifications/?unread_only=true' : '/notifications/';
    const response = await api.get(url);
    return response.data;
  }

  async getNotification(id: number): Promise<Notification> {
    const response = await api.get(`/notifications/${id}`);
    return response.data;
  }

  async markAsRead(id: number): Promise<void> {
    await api.patch(`/notifications/${id}/read`);
  }

  async markAllAsRead(): Promise<void> {
    await api.patch('/notifications/read-all');
  }

  async deleteNotification(id: number): Promise<void> {
    await api.delete(`/notifications/${id}`);
  }

  async getUnreadCount(): Promise<number> {
    const response = await api.get('/notifications/unread-count');
    return response.data.count;
  }

  async createNotification(notificationData: NotificationCreate): Promise<Notification> {
    const response = await api.post('/notifications', notificationData);
    return response.data;
  }

  // Real-time notifications using Server-Sent Events
  subscribeToNotifications(onNotification: (notification: Notification) => void): EventSource {
    const token = localStorage.getItem('access_token');
    const eventSource = new EventSource(`${api.defaults.baseURL}/notifications/stream?token=${token}`);
    
    eventSource.onmessage = (event) => {
      try {
        const notification = JSON.parse(event.data);
        onNotification(notification);
      } catch (error) {
        console.error('Error parsing notification:', error);
      }
    };

    eventSource.onerror = (error) => {
      console.error('Notification stream error:', error);
    };

    return eventSource;
  }
}

export default new NotificationService();