export interface User {
  id: string;
  email: string;
  name: string;
  avatar: string;
  role: 'mentor' | 'mentee' | 'admin';
  title: string;
  company: string;
  location: string;
  bio: string;
  skills: string[];
  experience: number;
  interests: string[];
  goals?: string[];
  expertise?: string[];
  languages: string[];
  availability: string[];
  rating: number;
  totalSessions: number;
  joinDate: string;
  isOnline: boolean;
  completedProfile: boolean;
}

export interface Match {
  id: string;
  mentorId: string;
  menteeId: string;
  status: 'pending' | 'active' | 'completed' | 'paused';
  matchScore: number;
  startDate: string;
  goals: string[];
  notes: string;
}

export interface Session {
  id: string;
  mentorId: string;
  menteeId: string;
  title: string;
  description: string;
  date: string;
  duration: number;
  status: 'scheduled' | 'completed' | 'cancelled' | 'missed';
  meetingLink: string;
  notes?: string;
  rating?: number;
  feedback?: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: string;
  read: boolean;
  attachments?: string[];
}

export interface Notification {
  id: string;
  userId: string;
  type: 'session' | 'message' | 'match' | 'system';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}

export interface Progress {
  id: string;
  menteeId: string;
  mentorId: string;
  milestones: Milestone[];
  overallProgress: number;
  lastUpdated: string;
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  completedDate?: string;
  dueDate?: string;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  type: 'article' | 'video' | 'document' | 'link';
  url: string;
  tags: string[];
  uploadedBy: string;
  uploadDate: string;
}