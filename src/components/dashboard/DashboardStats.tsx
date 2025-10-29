import React from 'react';
import { Users, Calendar, MessageSquare, TrendingUp } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  change?: string;
  changeType?: 'positive' | 'negative';
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, change, changeType, color }) => (
  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
        <p className="text-3xl font-bold text-gray-900">{value}</p>
        {change && (
          <p className={`text-sm mt-2 ${changeType === 'positive' ? 'text-green-600' : 'text-red-600'}`}>
            {changeType === 'positive' ? '+' : '-'}{change} from last month
          </p>
        )}
      </div>
      <div className={`p-3 rounded-lg ${color}`}>
        {icon}
      </div>
    </div>
  </div>
);

interface DashboardStatsProps {
  role: 'mentor' | 'mentee' | 'admin';
}

const DashboardStats: React.FC<DashboardStatsProps> = ({ role }) => {
  const mentorStats = [
    {
      title: 'Active Mentees',
      value: 8,
      icon: <Users className="w-6 h-6 text-blue-600" />,
      change: '2',
      changeType: 'positive' as const,
      color: 'bg-blue-50'
    },
    {
      title: 'This Month Sessions',
      value: 24,
      icon: <Calendar className="w-6 h-6 text-teal-600" />,
      change: '8',
      changeType: 'positive' as const,
      color: 'bg-teal-50'
    },
    {
      title: 'Messages',
      value: 47,
      icon: <MessageSquare className="w-6 h-6 text-orange-600" />,
      change: '12',
      changeType: 'positive' as const,
      color: 'bg-orange-50'
    },
    {
      title: 'Rating',
      value: '4.9',
      icon: <TrendingUp className="w-6 h-6 text-green-600" />,
      color: 'bg-green-50'
    }
  ];

  const menteeStats = [
    {
      title: 'Active Mentors',
      value: 3,
      icon: <Users className="w-6 h-6 text-blue-600" />,
      color: 'bg-blue-50'
    },
    {
      title: 'Completed Sessions',
      value: 12,
      icon: <Calendar className="w-6 h-6 text-teal-600" />,
      change: '4',
      changeType: 'positive' as const,
      color: 'bg-teal-50'
    },
    {
      title: 'New Messages',
      value: 8,
      icon: <MessageSquare className="w-6 h-6 text-orange-600" />,
      color: 'bg-orange-50'
    },
    {
      title: 'Progress',
      value: '78%',
      icon: <TrendingUp className="w-6 h-6 text-green-600" />,
      change: '15%',
      changeType: 'positive' as const,
      color: 'bg-green-50'
    }
  ];

  const adminStats = [
    {
      title: 'Total Users',
      value: 1247,
      icon: <Users className="w-6 h-6 text-blue-600" />,
      change: '89',
      changeType: 'positive' as const,
      color: 'bg-blue-50'
    },
    {
      title: 'Sessions This Month',
      value: 856,
      icon: <Calendar className="w-6 h-6 text-teal-600" />,
      change: '124',
      changeType: 'positive' as const,
      color: 'bg-teal-50'
    },
    {
      title: 'Active Matches',
      value: 423,
      icon: <MessageSquare className="w-6 h-6 text-orange-600" />,
      change: '37',
      changeType: 'positive' as const,
      color: 'bg-orange-50'
    },
    {
      title: 'Platform Rating',
      value: '4.8',
      icon: <TrendingUp className="w-6 h-6 text-green-600" />,
      color: 'bg-green-50'
    }
  ];

  const stats = role === 'mentor' ? mentorStats : role === 'mentee' ? menteeStats : adminStats;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => (
        <StatCard key={index} {...stat} />
      ))}
    </div>
  );
};

export default DashboardStats;