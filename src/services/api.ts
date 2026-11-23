/**
 * IEEE Student Branch JISCE - Unified API Client
 * Connects to the Node.js REST API (/api) with graceful local fallback
 */

import {
  EventItem,
  AnnouncementItem,
  TeamMember,
  GalleryItem,
  SiteConfig,
  InquiryItem,
  ActivityLog,
  AdminUser
} from '../types';

import { eventsData } from '../data/events';
import { initialAnnouncements } from '../data/announcements';
import { teamMembers } from '../data/team';
import { galleryData } from '../data/gallery';
import { siteConfig as initialSiteConfig } from '../data/site';

const API_BASE = '/api';
const TOKEN_KEY = 'ieee_jisce_auth_token';
const USER_KEY = 'ieee_jisce_auth_user';

export const authStorage = {
  getToken: (): string | null => {
    try {
      return localStorage.getItem(TOKEN_KEY);
    } catch {
      return null;
    }
  },
  setToken: (token: string) => {
    try {
      localStorage.setItem(TOKEN_KEY, token);
    } catch {}
  },
  removeToken: () => {
    try {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    } catch {}
  },
  getUser: (): AdminUser | null => {
    try {
      const data = localStorage.getItem(USER_KEY);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  },
  setUser: (user: AdminUser) => {
    try {
      localStorage.setItem(USER_KEY, JSON.stringify(user));
    } catch {}
  }
};

async function apiRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = authStorage.getToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> || {})
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `API request failed with HTTP ${response.status}`);
  }

  return response.json();
}

export const api = {
  // Health
  checkHealth: async () => {
    try {
      const res = await fetch(`${API_BASE}/health`);
      return res.ok;
    } catch {
      return false;
    }
  },

  // Auth
  login: async (username: string, password: string): Promise<{ token: string; user: AdminUser }> => {
    const res = await apiRequest<{ token: string; user: AdminUser }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password })
    });
    authStorage.setToken(res.token);
    authStorage.setUser(res.user);
    return res;
  },

  logout: async () => {
    try {
      await apiRequest('/auth/logout', { method: 'POST' });
    } catch {}
    authStorage.removeToken();
  },

  getCurrentUser: async (): Promise<AdminUser | null> => {
    try {
      const res = await apiRequest<{ user: AdminUser }>('/auth/me');
      authStorage.setUser(res.user);
      return res.user;
    } catch {
      return authStorage.getUser();
    }
  },

  // Events
  getEvents: async (): Promise<EventItem[]> => {
    return apiRequest<EventItem[]>('/events');
  },

  createEvent: async (event: Partial<EventItem>): Promise<EventItem> => {
    return apiRequest<EventItem>('/events', {
      method: 'POST',
      body: JSON.stringify(event)
    });
  },

  updateEvent: async (id: string, event: Partial<EventItem>): Promise<EventItem> => {
    return apiRequest<EventItem>(`/events/${id}`, {
      method: 'PUT',
      body: JSON.stringify(event)
    });
  },

  deleteEvent: async (id: string): Promise<void> => {
    return apiRequest<void>(`/events/${id}`, {
      method: 'DELETE'
    });
  },

  // Announcements
  getAnnouncements: async (): Promise<AnnouncementItem[]> => {
    return apiRequest<AnnouncementItem[]>('/announcements');
  },

  createAnnouncement: async (announcement: Partial<AnnouncementItem>): Promise<AnnouncementItem> => {
    return apiRequest<AnnouncementItem>('/announcements', {
      method: 'POST',
      body: JSON.stringify(announcement)
    });
  },

  updateAnnouncement: async (id: string, announcement: Partial<AnnouncementItem>): Promise<AnnouncementItem> => {
    return apiRequest<AnnouncementItem>(`/announcements/${id}`, {
      method: 'PUT',
      body: JSON.stringify(announcement)
    });
  },

  deleteAnnouncement: async (id: string): Promise<void> => {
    return apiRequest<void>(`/announcements/${id}`, {
      method: 'DELETE'
    });
  },

  // Team
  getTeam: async (): Promise<TeamMember[]> => {
    return apiRequest<TeamMember[]>('/team');
  },

  createTeamMember: async (member: Partial<TeamMember>): Promise<TeamMember> => {
    return apiRequest<TeamMember>('/team', {
      method: 'POST',
      body: JSON.stringify(member)
    });
  },

  updateTeamMember: async (id: string, member: Partial<TeamMember>): Promise<TeamMember> => {
    return apiRequest<TeamMember>(`/team/${id}`, {
      method: 'PUT',
      body: JSON.stringify(member)
    });
  },

  deleteTeamMember: async (id: string): Promise<void> => {
    return apiRequest<void>(`/team/${id}`, {
      method: 'DELETE'
    });
  },

  // Gallery
  getGallery: async (): Promise<GalleryItem[]> => {
    return apiRequest<GalleryItem[]>('/gallery');
  },

  createGalleryItem: async (item: Partial<GalleryItem>): Promise<GalleryItem> => {
    return apiRequest<GalleryItem>('/gallery', {
      method: 'POST',
      body: JSON.stringify(item)
    });
  },

  deleteGalleryItem: async (id: string): Promise<void> => {
    return apiRequest<void>(`/gallery/${id}`, {
      method: 'DELETE'
    });
  },

  // Site Config
  getSiteConfig: async (): Promise<SiteConfig> => {
    return apiRequest<SiteConfig>('/site-config');
  },

  updateSiteConfig: async (config: Partial<SiteConfig>): Promise<SiteConfig> => {
    return apiRequest<SiteConfig>('/site-config', {
      method: 'PUT',
      body: JSON.stringify(config)
    });
  },

  // Inquiries (Contact Form)
  submitInquiry: async (inquiry: { name: string; email: string; subject: string; message: string }): Promise<void> => {
    return apiRequest<void>('/inquiries', {
      method: 'POST',
      body: JSON.stringify(inquiry)
    });
  },

  getInquiries: async (): Promise<InquiryItem[]> => {
    return apiRequest<InquiryItem[]>('/inquiries');
  },

  updateInquiryStatus: async (id: string, status: 'NEW' | 'IN_REVIEW' | 'RESOLVED'): Promise<InquiryItem> => {
    return apiRequest<InquiryItem>(`/inquiries/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ status })
    });
  },

  deleteInquiry: async (id: string): Promise<void> => {
    return apiRequest<void>(`/inquiries/${id}`, {
      method: 'DELETE'
    });
  },

  // Activity Logs
  getActivityLogs: async (): Promise<ActivityLog[]> => {
    return apiRequest<ActivityLog[]>('/activity-logs');
  },

  // Image Upload
  uploadImage: async (fileName: string, base64Data: string): Promise<{ url: string; fileName: string }> => {
    return apiRequest<{ url: string; fileName: string }>('/upload', {
      method: 'POST',
      body: JSON.stringify({ fileName, fileData: base64Data })
    });
  },

  // Backup & Restore
  exportBackupUrl: `${API_BASE}/backup`,

  restoreBackup: async (backupData: any): Promise<{ message: string }> => {
    return apiRequest<{ message: string }>('/backup/restore', {
      method: 'POST',
      body: JSON.stringify(backupData)
    });
  }
};
