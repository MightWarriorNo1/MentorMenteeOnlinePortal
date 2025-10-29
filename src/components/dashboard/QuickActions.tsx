import React from 'react';
import { 
  Calendar, 
  MessageSquare, 
  Users, 
  BookOpen, 
  Plus,
  Search,
  Settings,
  BarChart3
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface QuickAction {
  icon: React.ReactNode;
  title: string;
  description: string;
  action: () => void;
  color: string;
}

interface QuickActionsProps {
  role: 'mentor' | 'mentee' | 'admin';
}

const QuickActions: React.FC<QuickActionsProps> = ({ role }) => {
  const navigate = useNavigate();

  const mentorActions: QuickAction[] = [
    {
      icon: <Calendar className="w-5 h-5" />,
      title: 'Schedule Session',
      description: 'Book a new mentoring session',
      action: () => navigate('/sessions'),
      color: 'bg-blue-50 text-blue-600 hover:bg-blue-100'
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: 'Find Mentees',
      description: 'Browse available mentees',
      action: () => navigate('/mentees'),
      color: 'bg-teal-50 text-teal-600 hover:bg-teal-100'
    },
    {
      icon: <BookOpen className="w-5 h-5" />,
      title: 'Add Resource',
      description: 'Share learning materials',
      action: () => navigate('/resources'),
      color: 'bg-orange-50 text-orange-600 hover:bg-orange-100'
    },
    {
      icon: <MessageSquare className="w-5 h-5" />,
      title: 'Send Message',
      description: 'Connect with mentees',
      action: () => navigate('/messages'),
      color: 'bg-green-50 text-green-600 hover:bg-green-100'
    }
  ];

  const menteeActions: QuickAction[] = [
    {
      icon: <Search className="w-5 h-5" />,
      title: 'Find Mentors',
      description: 'Search for mentors',
      action: () => navigate('/mentors'),
      color: 'bg-blue-50 text-blue-600 hover:bg-blue-100'
    },
    {
      icon: <Calendar className="w-5 h-5" />,
      title: 'Book Session',
      description: 'Schedule mentoring time',
      action: () => navigate('/sessions'),
      color: 'bg-teal-50 text-teal-600 hover:bg-teal-100'
    },
    {
      icon: <BookOpen className="w-5 h-5" />,
      title: 'Browse Resources',
      description: 'Access learning materials',
      action: () => navigate('/resources'),
      color: 'bg-orange-50 text-orange-600 hover:bg-orange-100'
    },
    {
      icon: <Plus className="w-5 h-5" />,
      title: 'Set Goals',
      description: 'Define learning objectives',
      action: () => navigate('/progress'),
      color: 'bg-green-50 text-green-600 hover:bg-green-100'
    }
  ];

  const adminActions: QuickAction[] = [
    {
      icon: <Users className="w-5 h-5" />,
      title: 'Manage Users',
      description: 'User administration',
      action: () => navigate('/admin/users'),
      color: 'bg-blue-50 text-blue-600 hover:bg-blue-100'
    },
    {
      icon: <BarChart3 className="w-5 h-5" />,
      title: 'View Analytics',
      description: 'Platform insights',
      action: () => navigate('/admin/analytics'),
      color: 'bg-teal-50 text-teal-600 hover:bg-teal-100'
    },
    {
      icon: <MessageSquare className="w-5 h-5" />,
      title: 'Match Review',
      description: 'Review pending matches',
      action: () => navigate('/matches'),
      color: 'bg-orange-50 text-orange-600 hover:bg-orange-100'
    },
    {
      icon: <Settings className="w-5 h-5" />,
      title: 'Platform Settings',
      description: 'Configure system',
      action: () => navigate('/settings'),
      color: 'bg-green-50 text-green-600 hover:bg-green-100'
    }
  ];

  const actions = role === 'mentor' ? mentorActions : role === 'mentee' ? menteeActions : adminActions;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="p-6 border-b border-gray-100">
        <h2 className="text-xl font-semibold text-gray-900">Quick Actions</h2>
      </div>
      <div className="p-6">
        <div className="space-y-3">
          {actions.map((action, index) => (
            <button
              key={index}
              onClick={action.action}
              className={`w-full p-4 rounded-lg border border-gray-100 hover:shadow-sm transition-all text-left ${action.color}`}
            >
              <div className="flex items-center space-x-3">
                <div className="flex-shrink-0">
                  {action.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 text-sm">
                    {action.title}
                  </h3>
                  <p className="text-xs text-gray-600 mt-1">
                    {action.description}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuickActions;