import { User, Match, Session, Message, Notification, Progress, Resource } from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    email: 'sarah.johnson@tech.com',
    name: 'Sarah Johnson',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100',
    role: 'mentor',
    title: 'Senior Software Engineer',
    company: 'TechCorp',
    location: 'San Francisco, CA',
    bio: 'Passionate about helping others grow in their tech careers. 8+ years in full-stack development.',
    skills: ['JavaScript', 'React', 'Node.js', 'Python', 'Leadership'],
    experience: 8,
    interests: ['Web Development', 'Career Growth', 'Team Leadership'],
    expertise: ['Frontend Development', 'System Design', 'Mentoring'],
    languages: ['English', 'Spanish'],
    availability: ['Monday', 'Wednesday', 'Friday'],
    rating: 4.9,
    totalSessions: 47,
    joinDate: '2023-01-15',
    isOnline: true,
    completedProfile: true
  },
  {
    id: '2',
    email: 'mike.chen@startup.io',
    name: 'Mike Chen',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100',
    role: 'mentor',
    title: 'Product Manager',
    company: 'InnovateX',
    location: 'New York, NY',
    bio: 'Product leader with experience in scaling startups from 0 to 100M+ users.',
    skills: ['Product Strategy', 'Data Analysis', 'User Research', 'Agile'],
    experience: 12,
    interests: ['Product Management', 'Startups', 'Analytics'],
    expertise: ['Product Strategy', 'Go-to-Market', 'Team Building'],
    languages: ['English', 'Mandarin'],
    availability: ['Tuesday', 'Thursday', 'Saturday'],
    rating: 4.8,
    totalSessions: 63,
    joinDate: '2022-11-20',
    isOnline: false,
    completedProfile: true
  },
  {
    id: '3',
    email: 'emily.davis@design.co',
    name: 'Emily Davis',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100',
    role: 'mentor',
    title: 'UX Design Director',
    company: 'DesignHub',
    location: 'Austin, TX',
    bio: 'Creative leader passionate about user-centered design and building inclusive products.',
    skills: ['UX Design', 'Design Systems', 'User Research', 'Figma'],
    experience: 10,
    interests: ['Design Thinking', 'Accessibility', 'Design Systems'],
    expertise: ['User Experience', 'Design Leadership', 'Prototyping'],
    languages: ['English', 'French'],
    availability: ['Monday', 'Tuesday', 'Thursday'],
    rating: 4.95,
    totalSessions: 89,
    joinDate: '2022-08-10',
    isOnline: true,
    completedProfile: true
  },
  {
    id: '4',
    email: 'alex.rodriguez@data.com',
    name: 'Alex Rodriguez',
    avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=100',
    role: 'mentee',
    title: 'Junior Data Analyst',
    company: 'DataFlow Inc',
    location: 'Chicago, IL',
    bio: 'Recent graduate eager to grow in data science and machine learning.',
    skills: ['Python', 'SQL', 'Excel', 'Statistics'],
    experience: 1,
    interests: ['Data Science', 'Machine Learning', 'Statistics'],
    goals: ['Learn advanced Python', 'Build ML projects', 'Career advancement'],
    languages: ['English', 'Spanish'],
    availability: ['Monday', 'Wednesday', 'Friday', 'Sunday'],
    rating: 4.6,
    totalSessions: 12,
    joinDate: '2024-02-01',
    isOnline: true,
    completedProfile: true
  },
  {
    id: '5',
    email: 'jessica.kim@newgrad.edu',
    name: 'Jessica Kim',
    avatar: 'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=100',
    role: 'mentee',
    title: 'Frontend Developer Intern',
    company: 'WebSolutions',
    location: 'Seattle, WA',
    bio: 'Computer Science student passionate about creating beautiful web experiences.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
    experience: 0,
    interests: ['Frontend Development', 'UI/UX', 'Web Technologies'],
    goals: ['Master React', 'Land first job', 'Build portfolio'],
    languages: ['English', 'Korean'],
    availability: ['Tuesday', 'Thursday', 'Saturday'],
    rating: 4.3,
    totalSessions: 8,
    joinDate: '2024-03-15',
    isOnline: false,
    completedProfile: true
  },
  {
    id: '6',
    email: 'david.wilson@admin.com',
    name: 'David Wilson',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100',
    role: 'admin',
    title: 'Platform Administrator',
    company: 'MentorshipPro',
    location: 'Remote',
    bio: 'Experienced administrator ensuring smooth platform operations and user satisfaction.',
    skills: ['Platform Management', 'User Support', 'Analytics', 'Process Optimization'],
    experience: 6,
    interests: ['Platform Operations', 'User Experience', 'Community Building'],
    languages: ['English'],
    availability: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    rating: 5.0,
    totalSessions: 0,
    joinDate: '2022-01-01',
    isOnline: true,
    completedProfile: true
  }
];

// Add 15 more users to reach 20+ mock data requirement
for (let i = 7; i <= 25; i++) {
  const roles = ['mentor', 'mentee'] as const;
  const role = roles[Math.floor(Math.random() * roles.length)];
  const names = ['John Smith', 'Maria Garcia', 'James Brown', 'Lisa Wang', 'Robert Taylor', 'Anna Martinez', 'Chris Lee', 'Sofia Patel', 'Kevin O\'Brien', 'Maya Singh', 'Thomas Anderson', 'Elena Volkov', 'Marcus Thompson', 'Priya Sharma', 'Daniel Kim', 'Rachel Green', 'Ahmed Hassan', 'Olivia Chen', 'Lucas Johnson'];
  const companies = ['Google', 'Microsoft', 'Amazon', 'Apple', 'Meta', 'Netflix', 'Spotify', 'Uber', 'Airbnb', 'Tesla', 'Startup Inc', 'TechFlow', 'InnovateLab', 'CodeCraft', 'DataSync'];
  const titles = role === 'mentor' 
    ? ['Senior Developer', 'Tech Lead', 'Engineering Manager', 'Principal Engineer', 'VP Engineering', 'CTO', 'Senior Designer', 'Product Manager']
    : ['Junior Developer', 'Software Engineer', 'Data Analyst', 'Product Designer', 'Frontend Developer', 'Backend Developer', 'QA Engineer', 'DevOps Engineer'];
  
  const name = names[i % names.length];
  const email = `${name.toLowerCase().replace(/\s+/g, '.').replace("'", "")}${i}@example.com`;
  
  mockUsers.push({
    id: i.toString(),
    email,
    name,
    avatar: `https://images.pexels.com/photos/${774900 + i}/pexels-photo-${774900 + i}.jpeg?auto=compress&cs=tinysrgb&w=100`,
    role,
    title: titles[Math.floor(Math.random() * titles.length)],
    company: companies[Math.floor(Math.random() * companies.length)],
    location: ['San Francisco, CA', 'New York, NY', 'Austin, TX', 'Seattle, WA', 'Boston, MA', 'Remote'][Math.floor(Math.random() * 6)],
    bio: `${role === 'mentor' ? 'Experienced professional' : 'Aspiring developer'} passionate about technology and growth.`,
    skills: role === 'mentor' 
      ? ['JavaScript', 'Python', 'React', 'Node.js', 'Leadership'].slice(0, Math.floor(Math.random() * 3) + 3)
      : ['HTML', 'CSS', 'JavaScript', 'Python'].slice(0, Math.floor(Math.random() * 2) + 2),
    experience: role === 'mentor' ? Math.floor(Math.random() * 10) + 3 : Math.floor(Math.random() * 2),
    interests: ['Web Development', 'Mobile Apps', 'Data Science', 'AI/ML', 'DevOps'].slice(0, Math.floor(Math.random() * 3) + 2),
    ...(role === 'mentee' ? { goals: ['Learn new skills', 'Get promoted', 'Change careers'].slice(0, Math.floor(Math.random() * 2) + 1) } : 
        { expertise: ['Technical Leadership', 'System Design', 'Mentoring'].slice(0, Math.floor(Math.random() * 2) + 1) }),
    languages: ['English'],
    availability: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].slice(0, Math.floor(Math.random() * 3) + 2),
    rating: Math.round((Math.random() * 1.5 + 3.5) * 10) / 10,
    totalSessions: Math.floor(Math.random() * 50),
    joinDate: new Date(2023, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString(),
    isOnline: Math.random() > 0.3,
    completedProfile: Math.random() > 0.2
  });
}

export const mockMatches: Match[] = [
  {
    id: '1',
    mentorId: '1',
    menteeId: '4',
    status: 'active',
    matchScore: 95,
    startDate: '2024-02-15',
    goals: ['Learn advanced JavaScript', 'Improve problem-solving skills'],
    notes: 'Great match based on technical skills and career goals.'
  },
  {
    id: '2',
    mentorId: '2',
    menteeId: '5',
    status: 'active',
    matchScore: 88,
    startDate: '2024-03-01',
    goals: ['Transition to product management', 'Learn business skills'],
    notes: 'Excellent alignment on product management interests.'
  },
  {
    id: '3',
    mentorId: '3',
    menteeId: '4',
    status: 'pending',
    matchScore: 92,
    startDate: '2024-03-20',
    goals: ['Improve design skills', 'Learn UX research'],
    notes: 'Strong potential for design mentorship.'
  }
];

export const mockSessions: Session[] = [
  {
    id: '1',
    mentorId: '1',
    menteeId: '4',
    title: 'JavaScript Fundamentals Review',
    description: 'Deep dive into ES6+ features and best practices',
    date: '2024-03-25T15:00:00Z',
    duration: 60,
    status: 'scheduled',
    meetingLink: 'https://meet.example.com/abc-123',
    notes: 'Focus on async/await and promises'
  },
  {
    id: '2',
    mentorId: '2',
    menteeId: '5',
    title: 'Product Strategy Session',
    description: 'Discussing market analysis and competitive research',
    date: '2024-03-22T14:00:00Z',
    duration: 45,
    status: 'completed',
    meetingLink: 'https://meet.example.com/def-456',
    notes: 'Covered SWOT analysis framework',
    rating: 5,
    feedback: 'Excellent session! Very insightful.'
  }
];

export const mockMessages: Message[] = [
  {
    id: '1',
    senderId: '1',
    receiverId: '4',
    content: 'Hi Alex! Ready for our session tomorrow? I\'ve prepared some great examples to work through.',
    timestamp: '2024-03-24T10:30:00Z',
    read: true
  },
  {
    id: '2',
    senderId: '4',
    receiverId: '1',
    content: 'Yes, I\'m excited! I\'ve been practicing the concepts we discussed last time.',
    timestamp: '2024-03-24T11:15:00Z',
    read: false
  }
];

export const mockNotifications: Notification[] = [
  {
    id: '1',
    userId: '4',
    type: 'session',
    title: 'Upcoming Session',
    message: 'You have a session with Sarah Johnson in 1 hour',
    timestamp: '2024-03-25T14:00:00Z',
    read: false,
    actionUrl: '/sessions'
  },
  {
    id: '2',
    userId: '4',
    type: 'message',
    title: 'New Message',
    message: 'Sarah Johnson sent you a message',
    timestamp: '2024-03-24T10:30:00Z',
    read: true,
    actionUrl: '/messages'
  }
];

export const mockProgress: Progress[] = [
  {
    id: '1',
    menteeId: '4',
    mentorId: '1',
    overallProgress: 65,
    lastUpdated: '2024-03-20',
    milestones: [
      {
        id: '1',
        title: 'Complete JavaScript Basics',
        description: 'Master fundamental JavaScript concepts',
        completed: true,
        completedDate: '2024-02-28'
      },
      {
        id: '2',
        title: 'Build First React App',
        description: 'Create a functional React application',
        completed: true,
        completedDate: '2024-03-15'
      },
      {
        id: '3',
        title: 'Learn State Management',
        description: 'Understand Redux and Context API',
        completed: false,
        dueDate: '2024-04-01'
      }
    ]
  }
];

export const mockResources: Resource[] = [
  {
    id: '1',
    title: 'JavaScript Best Practices Guide',
    description: 'Comprehensive guide to writing clean, maintainable JavaScript code',
    type: 'article',
    url: 'https://example.com/js-best-practices',
    tags: ['JavaScript', 'Best Practices', 'Clean Code'],
    uploadedBy: '1',
    uploadDate: '2024-02-01'
  },
  {
    id: '2',
    title: 'React Hooks Explained',
    description: 'Video tutorial covering all React hooks with practical examples',
    type: 'video',
    url: 'https://example.com/react-hooks-video',
    tags: ['React', 'Hooks', 'Frontend'],
    uploadedBy: '1',
    uploadDate: '2024-02-15'
  }
];