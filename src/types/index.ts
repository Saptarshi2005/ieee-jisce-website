export interface StatItem {
  id: string;
  label: string;
  value: string;
  subtext?: string;
  iconName?: string;
}

export interface SiteConfig {
  branchName: string;
  parentInstitute: string;
  location: string;
  ieeeRegion: string;
  ieeeSection: string;
  establishedYear: string;
  tagline: string;
  description: string;
  logoUrl: string;
  stats: StatItem[];
  socialLinks: {
    linkedin: string;
    instagram: string;
    facebook: string;
    youtube: string;
    github: string;
  };
  contactInfo: {
    email: string;
    phone: string;
    address: string;
    campusLocation: string;
    mapEmbedUrl: string;
  };
}

export interface Chapter {
  id: string;
  name: string;
  shortCode: string;
  tagline: string;
  description: string;
  logoUrl?: string;
  iconName: string;
  activities: string[];
  memberCount: string;
  establishedYear: string;
  leadName?: string;
  ieeeSocietyUrl?: string;
}

export type EventCategory = 
  | 'ALL'
  | 'WORKSHOPS'
  | 'SEMINARS'
  | 'HACKATHONS'
  | 'COMPETITIONS'
  | 'WEBINARS'
  | 'TECHNICAL EVENTS';

export interface EventItem {
  id: string;
  title: string;
  category: EventCategory;
  date: string;
  time: string;
  venue: string;
  isUpcoming: boolean;
  isFeatured?: boolean;
  shortDescription: string;
  fullDescription: string;
  posterUrl: string;
  organizedBy: string;
  speaker?: {
    name: string;
    title: string;
    organization: string;
    photoUrl?: string;
  };
  registrationUrl?: string;
  registrationOpen: boolean;
  capacity?: string;
  prerequisites?: string[];
  highlights?: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  imageUrl: string;
  teamMembers: string[];
  mentors?: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  award?: string;
  year: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  category: 'IEEE Award' | 'Competition' | 'Hackathon' | 'Publication' | 'Leadership';
  date: string;
  recipient: string;
  description: string;
  badge: string;
  imageUrl?: string;
}

export type TeamRoleGroup = 
  | 'Faculty Advisor'
  | 'Executive Committee'
  | 'Student Leadership'
  | 'Core Team';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  roleGroup: TeamRoleGroup;
  department: string;
  yearOfStudy?: string;
  academicYear?: string; // e.g. "2025-2026", "2024-2025"
  photoUrl: string;
  bio?: string;
  linkedinUrl?: string;
  email?: string;
  githubUrl?: string;
  ieeeMemberId?: string;
  isArchived?: boolean;
}

export interface FacultyMentor {
  id: string;
  name: string;
  designation: string;
  department: string;
  ieeeRole: string;
  photoUrl: string;
  message: string;
  researchFocus?: string[];
  linkedinUrl?: string;
  email?: string;
}

export interface SponsorBenefit {
  title: string;
  description: string;
}

export interface SponsorTier {
  id: string;
  tierName: string;
  badgeColor: string;
  benefits: string[];
  idealFor: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'WORKSHOPS' | 'HACKATHONS' | 'SEMINARS' | 'ACTIVITIES' | 'CAMPUS';
  date: string;
  imageUrl: string;
  caption: string;
}

export type AnnouncementCategory = 
  | 'NOTICES'
  | 'EVENTS'
  | 'REGISTRATIONS'
  | 'CALL FOR PAPERS'
  | 'OPPORTUNITIES'
  | 'GENERAL';

export interface AnnouncementItem {
  id: string;
  title: string;
  content: string;
  category: AnnouncementCategory;
  date: string;
  isPinned: boolean;
  isPublished: boolean;
  author?: string;
  externalLink?: string;
  attachmentName?: string;
  attachmentUrl?: string;
}

export interface InquiryItem {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
  status: 'NEW' | 'IN_REVIEW' | 'RESOLVED';
}

export type AdminRole = 'superadmin' | 'editor' | 'viewer';

export interface AdminUser {
  id: string;
  username: string;
  name: string;
  email: string;
  role: AdminRole;
  lastLogin?: string;
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  user: string;
  role: string;
  action: string;
  details: string;
  ip?: string;
}
