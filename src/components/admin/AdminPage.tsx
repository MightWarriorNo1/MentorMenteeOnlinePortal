import React from 'react';
import { Users, Calendar, MessageSquare, TrendingUp, Activity, Shield, Settings, BarChart3 } from 'lucide-react';
import { mockUsers, mockSessions, mockMatches } from '../../data/mockData';
import { format, subDays } from 'date-fns';

const AdminPage: React.FC = () => {
  // Calculate platform statistics
  const totalUsers = mockUsers.length;
  const totalMentors = mockUsers.filter(u => u.role === 'mentor').length;
  const totalMentees = mockUsers.filter(u => u.role === 'mentee').length;
  const activeMatches = mockMatches.filter(m => m.status === 'active').length;
  const totalSessions = mockSessions.length;
  const completedSessions = mockSessions.filter(s => s.status === 'completed').length;
  const onlineUsers = mockUsers.filter(u => u.isOnline).length;

  // Generate recent activity data
  const recentActivity = [
    {
      id: '1',
      type: 'user_registration',
      message: 'New mentor registered: Sarah Johnson',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      icon: Users,
      color: 'text-green-600 bg-green-50'
    },
    {
      id: '2',
      type: 'session_completed',
      message: 'Session completed between Mike Chen and Alex Rodriguez',
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
      icon: Calendar,
      color: 'text-blue-600 bg-blue-50'
    },
    {
      id: '3',
      type: 'match_created',
      message: 'New match created: Emily Davis & Jessica Kim',
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
      icon: Users,
      color: 'text-purple-600 bg-purple-50'
    },
    {
      id: '4',
      type: 'system_alert',
      message: 'High session completion rate: 94% this week',
      timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
      icon: TrendingUp,
      color: 'text-orange-600 bg-orange-50'
    },
    {
      id: '5',
      type: 'user_feedback',
      message: 'Positive feedback received from 15 users this week',
      timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
      icon: MessageSquare,
      color: 'text-teal-600 bg-teal-50'
    }
  ];

  // Generate growth data for the last 7 days
  const growthData = Array.from({ length: 7 }, (_, i) => {
    const date = subDays(new Date(), 6 - i);
    return {
      date: format(date, 'MMM dd'),
      users: Math.floor(Math.random() * 20) + 5,
      sessions: Math.floor(Math.random() * 15) + 8,
      matches: Math.floor(Math.random() * 8) + 2
    };
  });

  const quickActions = [
    {
      title: 'Manage Users',
      description: 'View and manage user accounts',
      icon: Users,
      color: 'bg-blue-50 text-blue-600 hover:bg-blue-100',
      action: () => console.log('Navigate to user management')
    },
    {
      title: 'View Analytics',
      description: 'Platform performance insights',
      icon: BarChart3,
      color: 'bg-green-50 text-green-600 hover:bg-green-100',
      action: () => console.log('Navigate to analytics')
    },
    {
      title: 'System Settings',
      description: 'Configure platform settings',
      icon: Settings,
      color: 'bg-orange-50 text-orange-600 hover:bg-orange-100',
      action: () => console.log('Navigate to settings')
    },
    {
      title: 'Security Center',
      description: 'Monitor security and compliance',
      icon: Shield,
      color: 'bg-red-50 text-red-600 hover:bg-red-100',
      action: () => console.log('Navigate to security')
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
        <p className="text-gray-600">
          Monitor platform performance and manage system operations
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Total Users</p>
              <p className="text-3xl font-bold text-gray-900">{totalUsers}</p>
              <p className="text-sm text-green-600 mt-1">+12% from last month</p>
            </div>
            <div className="p-3 rounded-lg bg-blue-50">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Active Matches</p>
              <p className="text-3xl font-bold text-gray-900">{activeMatches}</p>
              <p className="text-sm text-green-600 mt-1">+8% from last month</p>
            </div>
            <div className="p-3 rounded-lg bg-green-50">
              <Users className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Sessions This Month</p>
              <p className="text-3xl font-bold text-gray-900">856</p>
              <p className="text-sm text-green-600 mt-1">+24% from last month</p>
            </div>
            <div className="p-3 rounded-lg bg-teal-50">
              <Calendar className="w-6 h-6 text-teal-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Online Users</p>
              <p className="text-3xl font-bold text-gray-900">{onlineUsers}</p>
              <p className="text-sm text-gray-500 mt-1">Currently active</p>
            </div>
            <div className="p-3 rounded-lg bg-orange-50">
              <Activity className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-xl font-semibold text-gray-900">Recent Activity</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3">
                  <div className={`p-2 rounded-lg ${activity.color}`}>
                    <activity.icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">{activity.message}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {format(new Date(activity.timestamp), 'MMM dd, HH:mm')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-xl font-semibold text-gray-900">Quick Actions</h2>
          </div>
          <div className="p-6">
            <div className="space-y-3">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={action.action}
                  className={`w-full p-4 rounded-lg border border-gray-100 hover:shadow-sm transition-all text-left ${action.color}`}
                >
                  <div className="flex items-center space-x-3">
                    <action.icon className="w-5 h-5" />
                    <div>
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
      </div>

      {/* Platform Statistics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-xl font-semibold text-gray-900">User Distribution</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                  <span className="text-sm font-medium text-gray-700">Mentors</span>
                </div>
                <div className="text-right">
                  <span className="text-sm font-bold text-gray-900">{totalMentors}</span>
                  <span className="text-xs text-gray-500 ml-2">
                    ({Math.round((totalMentors / totalUsers) * 100)}%)
                  </span>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-500 h-2 rounded-full"
                  style={{ width: `${(totalMentors / totalUsers) * 100}%` }}
                ></div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                  <span className="text-sm font-medium text-gray-700">Mentees</span>
                </div>
                <div className="text-right">
                  <span className="text-sm font-bold text-gray-900">{totalMentees}</span>
                  <span className="text-xs text-gray-500 ml-2">
                    ({Math.round((totalMentees / totalUsers) * 100)}%)
                  </span>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full"
                  style={{ width: `${(totalMentees / totalUsers) * 100}%` }}
                ></div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
                  <span className="text-sm font-medium text-gray-700">Admins</span>
                </div>
                <div className="text-right">
                  <span className="text-sm font-bold text-gray-900">
                    {mockUsers.filter(u => u.role === 'admin').length}
                  </span>
                  <span className="text-xs text-gray-500 ml-2">
                    ({Math.round((mockUsers.filter(u => u.role === 'admin').length / totalUsers) * 100)}%)
                  </span>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-orange-500 h-2 rounded-full"
                  style={{ width: `${(mockUsers.filter(u => u.role === 'admin').length / totalUsers) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-xl font-semibold text-gray-900">Session Statistics</h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <p className="text-2xl font-bold text-blue-600">{completedSessions}</p>
                <p className="text-sm text-gray-600">Completed</p>
              </div>
              <div className="text-center p-4 bg-orange-50 rounded-lg">
                <p className="text-2xl font-bold text-orange-600">
                  {totalSessions - completedSessions}
                </p>
                <p className="text-sm text-gray-600">Scheduled</p>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <p className="text-2xl font-bold text-green-600">94%</p>
                <p className="text-sm text-gray-600">Success Rate</p>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <p className="text-2xl font-bold text-purple-600">4.8</p>
                <p className="text-sm text-gray-600">Avg Rating</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Growth Chart */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900">7-Day Growth Trend</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-7 gap-4">
            {growthData.map((day, index) => (
              <div key={index} className="text-center">
                <div className="space-y-2 mb-3">
                  <div
                    className="bg-blue-500 rounded-t"
                    style={{ height: `${(day.users / 25) * 60}px`, minHeight: '10px' }}
                  ></div>
                  <div
                    className="bg-green-500"
                    style={{ height: `${(day.sessions / 25) * 60}px`, minHeight: '10px' }}
                  ></div>
                  <div
                    className="bg-orange-500 rounded-b"
                    style={{ height: `${(day.matches / 10) * 60}px`, minHeight: '10px' }}
                  ></div>
                </div>
                <p className="text-xs text-gray-600">{day.date}</p>
              </div>
            ))}
          </div>
          <div className="flex justify-center space-x-6 mt-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded"></div>
              <span className="text-xs text-gray-600">New Users</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded"></div>
              <span className="text-xs text-gray-600">Sessions</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-orange-500 rounded"></div>
              <span className="text-xs text-gray-600">Matches</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;