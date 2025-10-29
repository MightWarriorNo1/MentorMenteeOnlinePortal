import React from 'react';
import { Calendar, MessageSquare, Users, BookOpen, CheckCircle } from 'lucide-react';
import { format } from 'date-fns';

interface ActivityItem {
  id: string;
  type: 'session' | 'message' | 'match' | 'milestone' | 'resource';
  title: string;
  description: string;
  timestamp: string;
  user?: {
    name: string;
    avatar: string;
  };
}

const getActivityIcon = (type: string) => {
  switch (type) {
    case 'session':
      return <Calendar className="w-5 h-5 text-blue-600" />;
    case 'message':
      return <MessageSquare className="w-5 h-5 text-green-600" />;
    case 'match':
      return <Users className="w-5 h-5 text-purple-600" />;
    case 'milestone':
      return <CheckCircle className="w-5 h-5 text-orange-600" />;
    case 'resource':
      return <BookOpen className="w-5 h-5 text-teal-600" />;
    default:
      return <Calendar className="w-5 h-5 text-gray-600" />;
  }
};

const getActivityColor = (type: string) => {
  switch (type) {
    case 'session':
      return 'bg-blue-50 border-blue-100';
    case 'message':
      return 'bg-green-50 border-green-100';
    case 'match':
      return 'bg-purple-50 border-purple-100';
    case 'milestone':
      return 'bg-orange-50 border-orange-100';
    case 'resource':
      return 'bg-teal-50 border-teal-100';
    default:
      return 'bg-gray-50 border-gray-100';
  }
};

interface RecentActivityProps {
  role: 'mentor' | 'mentee' | 'admin';
}

const RecentActivity: React.FC<RecentActivityProps> = ({ role }) => {
  const mentorActivities: ActivityItem[] = [
    {
      id: '1',
      type: 'session',
      title: 'Session completed with Alex Rodriguez',
      description: 'JavaScript fundamentals - 60 minutes',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      user: {
        name: 'Alex Rodriguez',
        avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=50'
      }
    },
    {
      id: '2',
      type: 'message',
      title: 'New message from Jessica Kim',
      description: 'Thanks for the great session! I have a few follow-up questions.',
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
      user: {
        name: 'Jessica Kim',
        avatar: 'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=50'
      }
    },
    {
      id: '3',
      type: 'match',
      title: 'New mentee match suggestion',
      description: 'David Chen - Frontend Developer seeking React guidance',
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString()
    },
    {
      id: '4',
      type: 'resource',
      title: 'Resource shared: React Best Practices',
      description: 'Comprehensive guide to modern React development',
      timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString()
    }
  ];

  const menteeActivities: ActivityItem[] = [
    {
      id: '1',
      type: 'session',
      title: 'Upcoming session with Sarah Johnson',
      description: 'Advanced JavaScript concepts - Tomorrow at 3:00 PM',
      timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
      user: {
        name: 'Sarah Johnson',
        avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=50'
      }
    },
    {
      id: '2',
      type: 'milestone',
      title: 'Milestone completed: React Fundamentals',
      description: 'Successfully completed all basic React concepts',
      timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString()
    },
    {
      id: '3',
      type: 'message',
      title: 'Message from Mike Chen',
      description: 'Great progress on your product management skills!',
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
      user: {
        name: 'Mike Chen',
        avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=50'
      }
    },
    {
      id: '4',
      type: 'resource',
      title: 'New resource available: Design Systems Guide',
      description: 'Learn how to create and maintain design systems',
      timestamp: new Date(Date.now() - 7 * 60 * 60 * 1000).toISOString()
    }
  ];

  const adminActivities: ActivityItem[] = [
    {
      id: '1',
      type: 'match',
      title: 'New mentor-mentee match created',
      description: 'Sarah Johnson matched with Alex Rodriguez',
      timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString()
    },
    {
      id: '2',
      type: 'session',
      title: 'High session completion rate',
      description: '94% session completion rate this week',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
    },
    {
      id: '3',
      type: 'message',
      title: 'User feedback received',
      description: 'Positive feedback from Jessica Kim about platform experience',
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString()
    },
    {
      id: '4',
      type: 'resource',
      title: 'New resource added to library',
      description: 'JavaScript Best Practices guide uploaded by Sarah Johnson',
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString()
    }
  ];

  const activities = role === 'mentor' ? mentorActivities : role === 'mentee' ? menteeActivities : adminActivities;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="p-6 border-b border-gray-100">
        <h2 className="text-xl font-semibold text-gray-900">Recent Activity</h2>
      </div>
      <div className="p-6">
        <div className="space-y-4">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className={`p-4 rounded-lg border ${getActivityColor(activity.type)} hover:shadow-sm transition-shadow`}
            >
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  {getActivityIcon(activity.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-medium text-gray-900 truncate">
                      {activity.title}
                    </h3>
                    <span className="text-xs text-gray-500 ml-2">
                      {format(new Date(activity.timestamp), 'h:mm a')}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
                  {activity.user && (
                    <div className="flex items-center mt-2 space-x-2">
                      <img
                        src={activity.user.avatar}
                        alt={activity.user.name}
                        className="w-6 h-6 rounded-full"
                      />
                      <span className="text-xs text-gray-500">{activity.user.name}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 text-center">
          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
            View All Activity
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecentActivity;