import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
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
import { siteConfig as defaultSiteConfig } from '../data/site';
import { api, authStorage } from '../services/api';

interface DataContextType {
  // State
  events: EventItem[];
  announcements: AnnouncementItem[];
  team: TeamMember[];
  gallery: GalleryItem[];
  siteConfig: SiteConfig;
  inquiries: InquiryItem[];
  activityLogs: ActivityLog[];
  currentUser: AdminUser | null;
  isLoading: boolean;
  backendConnected: boolean;

  // Auth
  login: (user: AdminUser, token: string) => void;
  logout: () => void;

  // Events CRUD
  addEvent: (event: Omit<EventItem, 'id'>) => Promise<EventItem>;
  updateEvent: (id: string, event: Partial<EventItem>) => Promise<EventItem>;
  deleteEvent: (id: string) => Promise<void>;

  // Announcements CRUD
  addAnnouncement: (announcement: Omit<AnnouncementItem, 'id'>) => Promise<AnnouncementItem>;
  updateAnnouncement: (id: string, announcement: Partial<AnnouncementItem>) => Promise<AnnouncementItem>;
  deleteAnnouncement: (id: string) => Promise<void>;

  // Team CRUD
  addTeamMember: (member: Omit<TeamMember, 'id'>) => Promise<TeamMember>;
  updateTeamMember: (id: string, member: Partial<TeamMember>) => Promise<TeamMember>;
  deleteTeamMember: (id: string) => Promise<void>;

  // Gallery CRUD
  addGalleryItem: (item: Omit<GalleryItem, 'id'>) => Promise<GalleryItem>;
  deleteGalleryItem: (id: string) => Promise<void>;

  // Site Config
  updateSiteConfig: (config: Partial<SiteConfig>) => Promise<SiteConfig>;

  // Inquiries
  submitInquiry: (inquiry: { name: string; email: string; subject: string; message: string }) => Promise<void>;
  updateInquiryStatus: (id: string, status: 'NEW' | 'IN_REVIEW' | 'RESOLVED') => Promise<void>;
  deleteInquiry: (id: string) => Promise<void>;

  // Backup & Restore
  refreshData: () => Promise<void>;
  restoreFullDatabase: (backupData: any) => Promise<void>;
  resetToDefaultSeed: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const LS_PREFIX = 'ieee_jisce_data_';

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [events, setEvents] = useState<EventItem[]>(() => {
    try {
      const saved = localStorage.getItem(`${LS_PREFIX}events`);
      return saved ? JSON.parse(saved) : eventsData;
    } catch {
      return eventsData;
    }
  });

  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>(() => {
    try {
      const saved = localStorage.getItem(`${LS_PREFIX}announcements`);
      return saved ? JSON.parse(saved) : initialAnnouncements;
    } catch {
      return initialAnnouncements;
    }
  });

  const [team, setTeam] = useState<TeamMember[]>(() => {
    try {
      const saved = localStorage.getItem(`${LS_PREFIX}team`);
      return saved ? JSON.parse(saved) : teamMembers;
    } catch {
      return teamMembers;
    }
  });

  const [gallery, setGallery] = useState<GalleryItem[]>(() => {
    try {
      const saved = localStorage.getItem(`${LS_PREFIX}gallery`);
      return saved ? JSON.parse(saved) : galleryData;
    } catch {
      return galleryData;
    }
  });

  const [siteConfig, setSiteConfig] = useState<SiteConfig>(() => {
    try {
      const saved = localStorage.getItem(`${LS_PREFIX}siteConfig`);
      return saved ? JSON.parse(saved) : defaultSiteConfig;
    } catch {
      return defaultSiteConfig;
    }
  });

  const [inquiries, setInquiries] = useState<InquiryItem[]>(() => {
    try {
      const saved = localStorage.getItem(`${LS_PREFIX}inquiries`);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(() => {
    try {
      const saved = localStorage.getItem(`${LS_PREFIX}activityLogs`);
      return saved ? JSON.parse(saved) : [
        {
          id: 'log-init',
          timestamp: new Date().toISOString(),
          user: 'System',
          role: 'system',
          action: 'INIT',
          details: 'IEEE SB JISCE Website initialized.'
        }
      ];
    } catch {
      return [];
    }
  });

  const [currentUser, setCurrentUser] = useState<AdminUser | null>(() => authStorage.getUser());
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [backendConnected, setBackendConnected] = useState<boolean>(false);

  // Sync to localStorage as offline safety backup
  useEffect(() => {
    try {
      localStorage.setItem(`${LS_PREFIX}events`, JSON.stringify(events));
      localStorage.setItem(`${LS_PREFIX}announcements`, JSON.stringify(announcements));
      localStorage.setItem(`${LS_PREFIX}team`, JSON.stringify(team));
      localStorage.setItem(`${LS_PREFIX}gallery`, JSON.stringify(gallery));
      localStorage.setItem(`${LS_PREFIX}siteConfig`, JSON.stringify(siteConfig));
      localStorage.setItem(`${LS_PREFIX}inquiries`, JSON.stringify(inquiries));
      localStorage.setItem(`${LS_PREFIX}activityLogs`, JSON.stringify(activityLogs));
    } catch {}
  }, [events, announcements, team, gallery, siteConfig, inquiries, activityLogs]);

  // Initial load from backend if available
  const refreshData = async () => {
    setIsLoading(true);
    try {
      const isUp = await api.checkHealth();
      setBackendConnected(isUp);
      if (isUp) {
        const [evs, anns, tm, gal, cfg, inqs, logs] = await Promise.all([
          api.getEvents().catch(() => events),
          api.getAnnouncements().catch(() => announcements),
          api.getTeam().catch(() => team),
          api.getGallery().catch(() => gallery),
          api.getSiteConfig().catch(() => siteConfig),
          api.getInquiries().catch(() => inquiries),
          api.getActivityLogs().catch(() => activityLogs)
        ]);

        if (evs && evs.length) setEvents(evs);
        if (anns && anns.length) setAnnouncements(anns);
        if (tm && tm.length) setTeam(tm);
        if (gal && gal.length) setGallery(gal);
        if (cfg && cfg.branchName) setSiteConfig(cfg);
        if (inqs) setInquiries(inqs);
        if (logs && logs.length) setActivityLogs(logs);
      }
    } catch (e) {
      console.warn('Backend server not currently reachable, operating in local-persistence mode:', e);
      setBackendConnected(false);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  const logLocalActivity = (action: string, details: string) => {
    const newLog: ActivityLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      user: currentUser?.name || 'Local Admin',
      role: currentUser?.role || 'admin',
      action,
      details,
      ip: '127.0.0.1'
    };
    setActivityLogs((prev) => [newLog, ...prev.slice(0, 200)]);
  };

  // Auth handlers
  const login = (user: AdminUser, token: string) => {
    authStorage.setToken(token);
    authStorage.setUser(user);
    setCurrentUser(user);
    logLocalActivity('ADMIN_LOGIN', `Administrator ${user.name} logged in`);
  };

  const logout = () => {
    authStorage.removeToken();
    if (currentUser) {
      logLocalActivity('ADMIN_LOGOUT', `User ${currentUser.name} logged out`);
    }
    setCurrentUser(null);
  };

  // Events CRUD
  const addEvent = async (eventData: Omit<EventItem, 'id'>): Promise<EventItem> => {
    const newEvent: EventItem = {
      ...eventData,
      id: `evt-${Date.now()}`
    };

    if (backendConnected) {
      try {
        const created = await api.createEvent(newEvent);
        setEvents((prev) => [created, ...prev]);
        logLocalActivity('CREATE_EVENT', `Created event: ${created.title}`);
        return created;
      } catch (err) {
        console.warn('API error, saving locally:', err);
      }
    }

    setEvents((prev) => [newEvent, ...prev]);
    logLocalActivity('CREATE_EVENT', `Created event (local): ${newEvent.title}`);
    return newEvent;
  };

  const updateEvent = async (id: string, updatedFields: Partial<EventItem>): Promise<EventItem> => {
    if (backendConnected) {
      try {
        const updated = await api.updateEvent(id, updatedFields);
        setEvents((prev) => prev.map((e) => (e.id === id ? updated : e)));
        logLocalActivity('UPDATE_EVENT', `Updated event: ${updated.title}`);
        return updated;
      } catch (err) {
        console.warn('API error, updating locally:', err);
      }
    }

    let resultEvent: EventItem | undefined;
    setEvents((prev) =>
      prev.map((e) => {
        if (e.id === id) {
          resultEvent = { ...e, ...updatedFields };
          return resultEvent;
        }
        return e;
      })
    );
    logLocalActivity('UPDATE_EVENT', `Updated event (local): ${id}`);
    return resultEvent!;
  };

  const deleteEvent = async (id: string): Promise<void> => {
    if (backendConnected) {
      try {
        await api.deleteEvent(id);
      } catch (err) {
        console.warn('API error, deleting locally:', err);
      }
    }
    setEvents((prev) => prev.filter((e) => e.id !== id));
    logLocalActivity('DELETE_EVENT', `Deleted event: ${id}`);
  };

  // Announcements CRUD
  const addAnnouncement = async (annData: Omit<AnnouncementItem, 'id'>): Promise<AnnouncementItem> => {
    const newAnn: AnnouncementItem = {
      ...annData,
      id: `ann-${Date.now()}`
    };

    if (backendConnected) {
      try {
        const created = await api.createAnnouncement(newAnn);
        setAnnouncements((prev) => [created, ...prev]);
        logLocalActivity('CREATE_ANNOUNCEMENT', `Published notice: ${created.title}`);
        return created;
      } catch (err) {
        console.warn('API error, saving locally:', err);
      }
    }

    setAnnouncements((prev) => [newAnn, ...prev]);
    logLocalActivity('CREATE_ANNOUNCEMENT', `Published notice (local): ${newAnn.title}`);
    return newAnn;
  };

  const updateAnnouncement = async (id: string, fields: Partial<AnnouncementItem>): Promise<AnnouncementItem> => {
    if (backendConnected) {
      try {
        const updated = await api.updateAnnouncement(id, fields);
        setAnnouncements((prev) => prev.map((a) => (a.id === id ? updated : a)));
        logLocalActivity('UPDATE_ANNOUNCEMENT', `Updated notice: ${updated.title}`);
        return updated;
      } catch (err) {
        console.warn('API error, updating locally:', err);
      }
    }

    let result: AnnouncementItem | undefined;
    setAnnouncements((prev) =>
      prev.map((a) => {
        if (a.id === id) {
          result = { ...a, ...fields };
          return result;
        }
        return a;
      })
    );
    logLocalActivity('UPDATE_ANNOUNCEMENT', `Updated notice (local): ${id}`);
    return result!;
  };

  const deleteAnnouncement = async (id: string): Promise<void> => {
    if (backendConnected) {
      try {
        await api.deleteAnnouncement(id);
      } catch (err) {
        console.warn('API error, deleting locally:', err);
      }
    }
    setAnnouncements((prev) => prev.filter((a) => a.id !== id));
    logLocalActivity('DELETE_ANNOUNCEMENT', `Deleted notice: ${id}`);
  };

  // Team CRUD
  const addTeamMember = async (memberData: Omit<TeamMember, 'id'>): Promise<TeamMember> => {
    const newMember: TeamMember = {
      ...memberData,
      id: `tm-${Date.now()}`
    };

    if (backendConnected) {
      try {
        const created = await api.createTeamMember(newMember);
        setTeam((prev) => [...prev, created]);
        logLocalActivity('CREATE_TEAM_MEMBER', `Added member: ${created.name}`);
        return created;
      } catch (err) {
        console.warn('API error, saving locally:', err);
      }
    }

    setTeam((prev) => [...prev, newMember]);
    logLocalActivity('CREATE_TEAM_MEMBER', `Added member (local): ${newMember.name}`);
    return newMember;
  };

  const updateTeamMember = async (id: string, fields: Partial<TeamMember>): Promise<TeamMember> => {
    if (backendConnected) {
      try {
        const updated = await api.updateTeamMember(id, fields);
        setTeam((prev) => prev.map((m) => (m.id === id ? updated : m)));
        logLocalActivity('UPDATE_TEAM_MEMBER', `Updated member: ${updated.name}`);
        return updated;
      } catch (err) {
        console.warn('API error, updating locally:', err);
      }
    }

    let result: TeamMember | undefined;
    setTeam((prev) =>
      prev.map((m) => {
        if (m.id === id) {
          result = { ...m, ...fields };
          return result;
        }
        return m;
      })
    );
    logLocalActivity('UPDATE_TEAM_MEMBER', `Updated member (local): ${id}`);
    return result!;
  };

  const deleteTeamMember = async (id: string): Promise<void> => {
    if (backendConnected) {
      try {
        await api.deleteTeamMember(id);
      } catch (err) {
        console.warn('API error, deleting locally:', err);
      }
    }
    setTeam((prev) => prev.filter((m) => m.id !== id));
    logLocalActivity('DELETE_TEAM_MEMBER', `Deleted member: ${id}`);
  };

  // Gallery CRUD
  const addGalleryItem = async (itemData: Omit<GalleryItem, 'id'>): Promise<GalleryItem> => {
    const newItem: GalleryItem = {
      ...itemData,
      id: `gal-${Date.now()}`
    };

    if (backendConnected) {
      try {
        const created = await api.createGalleryItem(newItem);
        setGallery((prev) => [created, ...prev]);
        logLocalActivity('CREATE_GALLERY_ITEM', `Uploaded photo: ${created.title}`);
        return created;
      } catch (err) {
        console.warn('API error, saving locally:', err);
      }
    }

    setGallery((prev) => [newItem, ...prev]);
    logLocalActivity('CREATE_GALLERY_ITEM', `Uploaded photo (local): ${newItem.title}`);
    return newItem;
  };

  const deleteGalleryItem = async (id: string): Promise<void> => {
    if (backendConnected) {
      try {
        await api.deleteGalleryItem(id);
      } catch (err) {
        console.warn('API error, deleting locally:', err);
      }
    }
    setGallery((prev) => prev.filter((g) => g.id !== id));
    logLocalActivity('DELETE_GALLERY_ITEM', `Deleted photo: ${id}`);
  };

  // Site Config
  const updateSiteConfig = async (newConfig: Partial<SiteConfig>): Promise<SiteConfig> => {
    if (backendConnected) {
      try {
        const updated = await api.updateSiteConfig(newConfig);
        setSiteConfig(updated);
        logLocalActivity('UPDATE_SITE_CONFIG', 'Updated website settings and statistics');
        return updated;
      } catch (err) {
        console.warn('API error, updating locally:', err);
      }
    }

    const merged = { ...siteConfig, ...newConfig };
    setSiteConfig(merged);
    logLocalActivity('UPDATE_SITE_CONFIG', 'Updated website settings (local)');
    return merged;
  };

  // Inquiries
  const submitInquiry = async (data: { name: string; email: string; subject: string; message: string }): Promise<void> => {
    const newInquiry: InquiryItem = {
      id: `inq-${Date.now()}`,
      ...data,
      submittedAt: new Date().toISOString(),
      status: 'NEW'
    };

    if (backendConnected) {
      try {
        await api.submitInquiry(data);
        setInquiries((prev) => [newInquiry, ...prev]);
        return;
      } catch (err) {
        console.warn('API submit error, saving locally:', err);
      }
    }

    setInquiries((prev) => [newInquiry, ...prev]);
  };

  const updateInquiryStatus = async (id: string, status: 'NEW' | 'IN_REVIEW' | 'RESOLVED'): Promise<void> => {
    if (backendConnected) {
      try {
        await api.updateInquiryStatus(id, status);
      } catch (err) {}
    }
    setInquiries((prev) => prev.map((i) => (i.id === id ? { ...i, status } : i)));
    logLocalActivity('UPDATE_INQUIRY', `Changed inquiry status: ${id} -> ${status}`);
  };

  const deleteInquiry = async (id: string): Promise<void> => {
    if (backendConnected) {
      try {
        await api.deleteInquiry(id);
      } catch (err) {}
    }
    setInquiries((prev) => prev.filter((i) => i.id !== id));
    logLocalActivity('DELETE_INQUIRY', `Deleted inquiry: ${id}`);
  };

  // Backup & Restore
  const restoreFullDatabase = async (backupData: any): Promise<void> => {
    if (backendConnected) {
      try {
        await api.restoreBackup(backupData);
      } catch (err) {
        console.warn('Backend restore failed, applying locally:', err);
      }
    }

    if (backupData.events) setEvents(backupData.events);
    if (backupData.announcements) setAnnouncements(backupData.announcements);
    if (backupData.team) setTeam(backupData.team);
    if (backupData.gallery) setGallery(backupData.gallery);
    if (backupData.siteConfig) setSiteConfig(backupData.siteConfig);
    if (backupData.inquiries) setInquiries(backupData.inquiries);
    logLocalActivity('RESTORE_DATABASE', 'Restored database from imported backup');
  };

  const resetToDefaultSeed = () => {
    setEvents(eventsData);
    setAnnouncements(initialAnnouncements);
    setTeam(teamMembers);
    setGallery(galleryData);
    setSiteConfig(defaultSiteConfig);
    logLocalActivity('RESET_TO_SEED', 'Reset all records to factory verified defaults');
  };

  return (
    <DataContext.Provider
      value={{
        events,
        announcements,
        team,
        gallery,
        siteConfig,
        inquiries,
        activityLogs,
        currentUser,
        isLoading,
        backendConnected,
        login,
        logout,
        addEvent,
        updateEvent,
        deleteEvent,
        addAnnouncement,
        updateAnnouncement,
        deleteAnnouncement,
        addTeamMember,
        updateTeamMember,
        deleteTeamMember,
        addGalleryItem,
        deleteGalleryItem,
        updateSiteConfig,
        submitInquiry,
        updateInquiryStatus,
        deleteInquiry,
        refreshData,
        restoreFullDatabase,
        resetToDefaultSeed
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
