import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import DashboardStats from './DashboardStats';
import RecentActivity from './RecentActivity';
import UpcomingSessions from './UpcomingSessions';
import QuickActions from './QuickActions';

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, {user.name}!
        </h1>
        <p className="text-gray-600 capitalize">
          {user.role} Dashboard
        </p>
      </div>

      <DashboardStats role={user.role} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <RecentActivity role={user.role} />
        </div>
        <div className="space-y-6">
          <UpcomingSessions />
          <QuickActions role={user.role} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;