import React, { useState } from 'react';
import { TrendingUp, Users, Calendar, MessageSquare, Star, Download, Filter, BarChart3 } from 'lucide-react';
import { mockUsers, mockSessions, mockMatches } from '../../data/mockData';
import { format, subDays, startOfMonth, endOfMonth } from 'date-fns';

const AdminAnalyticsPage: React.FC = () => {
  const [dateRange, setDateRange] = useState('30d');
  const [selectedMetric, setSelectedMetric] = useState('users');

  // Calculate analytics data
  const totalUsers = mockUsers.length;
  const totalMentors = mockUsers.filter(u => u.role === 'mentor').length;
  const totalMentees = mockUsers.filter(u => u.role === 'mentee').length;
  const activeMatches = mockMatches.filter(m => m.status === 'active').length;
  const completedSessions = mockSessions.filter(s => s.status === 'completed').length;
  const averageRating = mockUsers.reduce((acc, u) => acc + u.rating, 0) / mockUsers.length;

  // Generate time series data
  const generateTimeSeriesData = (days: number) => {
    return Array.from({ length: days }, (_, i) => {
      const date = subDays(new Date(), days - 1 - i);
      return {
        date: format(date, 'MMM dd'),
        users: Math.floor(Math.random() * 20) + 5,
        sessions: Math.floor(Math.random() * 15) + 8,
        matches: Math.floor(Math.random() * 8) + 2,
        messages: Math.floor(Math.random() * 50) + 20
      };
    });
  };

  const timeSeriesData = generateTimeSeriesData(30);

  // User engagement metrics
  const engagementMetrics = {
    dailyActiveUsers: Math.floor(totalUsers * 0.3),
    weeklyActiveUsers: Math.floor(totalUsers * 0.6),
    monthlyActiveUsers: Math.floor(totalUsers * 0.8),
    sessionCompletionRate: 94,
    averageSessionDuration: 52,
    messageResponseRate: 87
  };

  // Geographic distribution (mock data)
  const geographicData = [
    { region: 'North America', users: Math.floor(totalUsers * 0.45), percentage: 45 },
    { region: 'Europe', users: Math.floor(totalUsers * 0.25), percentage: 25 },
    { region: 'Asia Pacific', users: Math.floor(totalUsers * 0.20), percentage: 20 },
    { region: 'Latin America', users: Math.floor(totalUsers * 0.07), percentage: 7 },
    { region: 'Other', users: Math.floor(totalUsers * 0.03), percentage: 3 }
  ];

  // Skills distribution
  const skillsData = [
    { skill: 'JavaScript', mentors: 12, mentees: 18 },
    { skill: 'React', mentors: 10, mentees: 15 },
    { skill: 'Python', mentors: 8, mentees: 12 },
    { skill: 'Node.js', mentors: 7, mentees: 10 },
    { skill: 'CSS', mentors: 6, mentees: 14 },
    { skill: 'Product Management', mentors: 5, mentees: 8 },
    { skill: 'UX Design', mentors: 4, mentees: 9 },
    { skill: 'Data Science', mentors: 3, mentees: 6 }
  ];

  const exportData = (type: string) => {
    console.log(`Exporting ${type} data...`);
  };

  const getMetricColor = (metric: string) => {
    switch (metric) {
      case 'users': return 'bg-blue-500';
      case 'sessions': return 'bg-green-500';
      case 'matches': return 'bg-purple-500';
      case 'messages': return 'bg-orange-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics Dashboard</h1>
          <p className="text-gray-600">
            Comprehensive insights into platform performance and user behavior
          </p>
        </div>
        <div className="flex space-x-3">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
          <button
            onClick={() => exportData('analytics')}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Export Report</span>
          </button>
        </div>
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
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Completed Sessions</p>
              <p className="text-3xl font-bold text-gray-900">{completedSessions}</p>
              <p className="text-sm text-green-600 mt-1">+24% from last month</p>
            </div>
            <div className="p-3 rounded-lg bg-purple-50">
              <Calendar className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Average Rating</p>
              <p className="text-3xl font-bold text-gray-900">{averageRating.toFixed(1)}</p>
              <p className="text-sm text-green-600 mt-1">+0.2 from last month</p>
            </div>
            <div className="p-3 rounded-lg bg-orange-50">
              <Star className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Time Series Chart */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">Growth Trends</h2>
            <div className="flex space-x-2">
              {['users', 'sessions', 'matches', 'messages'].map((metric) => (
                <button
                  key={metric}
                  onClick={() => setSelectedMetric(metric)}
                  className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${
                    selectedMetric === metric
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {metric}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="p-6">
          <div className="h-64 flex items-end space-x-2">
            {timeSeriesData.slice(-14).map((day, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div
                  className={`w-full rounded-t ${getMetricColor(selectedMetric)}`}
                  style={{
                    height: `${(day[selectedMetric as keyof typeof day] as number / 50) * 200}px`,
                    minHeight: '10px'
                  }}
                ></div>
                <span className="text-xs text-gray-500 mt-2 transform -rotate-45 origin-left">
                  {day.date}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Engagement */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-xl font-semibold text-gray-900">User Engagement</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Daily Active Users</span>
                <span className="text-sm font-bold text-gray-900">{engagementMetrics.dailyActiveUsers}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-500 h-2 rounded-full"
                  style={{ width: `${(engagementMetrics.dailyActiveUsers / totalUsers) * 100}%` }}
                ></div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Weekly Active Users</span>
                <span className="text-sm font-bold text-gray-900">{engagementMetrics.weeklyActiveUsers}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full"
                  style={{ width: `${(engagementMetrics.weeklyActiveUsers / totalUsers) * 100}%` }}
                ></div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Monthly Active Users</span>
                <span className="text-sm font-bold text-gray-900">{engagementMetrics.monthlyActiveUsers}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-purple-500 h-2 rounded-full"
                  style={{ width: `${(engagementMetrics.monthlyActiveUsers / totalUsers) * 100}%` }}
                ></div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <p className="text-2xl font-bold text-blue-600">{engagementMetrics.sessionCompletionRate}%</p>
                <p className="text-sm text-gray-600">Session Completion</p>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <p className="text-2xl font-bold text-green-600">{engagementMetrics.averageSessionDuration}m</p>
                <p className="text-sm text-gray-600">Avg Session Duration</p>
              </div>
            </div>
          </div>
        </div>

        {/* Geographic Distribution */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-xl font-semibold text-gray-900">Geographic Distribution</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {geographicData.map((region) => (
                <div key={region.region} className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700">{region.region}</span>
                      <span className="text-sm text-gray-500">{region.users} users ({region.percentage}%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: `${region.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Skills Analysis */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900">Skills Distribution</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Most Popular Skills</h3>
              <div className="space-y-3">
                {skillsData.slice(0, 5).map((skill) => (
                  <div key={skill.skill} className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">{skill.skill}</span>
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                        <span className="text-sm text-gray-600">{skill.mentors} mentors</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span className="text-sm text-gray-600">{skill.mentees} mentees</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Skill Demand vs Supply</h3>
              <div className="space-y-3">
                {skillsData.slice(0, 5).map((skill) => {
                  const ratio = skill.mentees / skill.mentors;
                  const demand = ratio > 2 ? 'High' : ratio > 1.5 ? 'Medium' : 'Low';
                  const demandColor = ratio > 2 ? 'text-red-600' : ratio > 1.5 ? 'text-orange-600' : 'text-green-600';
                  
                  return (
                    <div key={skill.skill} className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">{skill.skill}</span>
                      <div className="flex items-center space-x-2">
                        <span className={`text-sm font-medium ${demandColor}`}>{demand} Demand</span>
                        <span className="text-sm text-gray-500">({ratio.toFixed(1)}:1)</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Match Success Rate</h3>
            <BarChart3 className="w-5 h-5 text-gray-400" />
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-green-600">87%</p>
            <p className="text-sm text-gray-600 mt-1">Successful matches</p>
            <div className="mt-4 w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full" style={{ width: '87%' }}></div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Platform Satisfaction</h3>
            <Star className="w-5 h-5 text-gray-400" />
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-blue-600">4.8/5</p>
            <p className="text-sm text-gray-600 mt-1">Average rating</p>
            <div className="mt-4 flex justify-center space-x-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-4 h-4 ${star <= 4.8 ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Response Time</h3>
            <MessageSquare className="w-5 h-5 text-gray-400" />
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-purple-600">2.4h</p>
            <p className="text-sm text-gray-600 mt-1">Average response time</p>
            <p className="text-xs text-green-600 mt-2">-15% from last month</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAnalyticsPage;