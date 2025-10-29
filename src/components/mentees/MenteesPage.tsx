import React, { useState } from 'react';
import { Search, Filter, Star, MapPin, Clock, MessageSquare, Calendar, TrendingUp, Users } from 'lucide-react';
import { mockUsers, mockMatches, mockSessions } from '../../data/mockData';
import { useAuth } from '../../contexts/AuthContext';

const MenteesPage: React.FC = () => {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSkill, setSelectedSkill] = useState('');
  const [activeTab, setActiveTab] = useState<'current' | 'potential'>('current');

  // Get current mentees (active matches)
  const currentMatches = mockMatches.filter(match => 
    match.mentorId === user?.id && match.status === 'active'
  );
  
  const currentMentees = mockUsers.filter(mentee => 
    currentMatches.some(match => match.menteeId === mentee.id)
  );

  // Get potential mentees (all mentees not currently matched)
  const potentialMentees = mockUsers.filter(mentee => 
    mentee.role === 'mentee' && 
    !currentMatches.some(match => match.menteeId === mentee.id)
  );

  const allSkills = Array.from(new Set(potentialMentees.flatMap(mentee => mentee.skills)));
  
  const filteredMentees = (activeTab === 'current' ? currentMentees : potentialMentees).filter(mentee => {
    const matchesSearch = mentee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         mentee.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         mentee.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesSkill = !selectedSkill || mentee.skills.includes(selectedSkill);
    
    return matchesSearch && matchesSkill;
  });

  const sendMessage = (menteeId: string) => {
    console.log('Send message to mentee:', menteeId);
  };

  const scheduleSession = (menteeId: string) => {
    console.log('Schedule session with mentee:', menteeId);
  };

  const acceptMentee = (menteeId: string) => {
    console.log('Accept mentee:', menteeId);
  };

  const getMenteeProgress = (menteeId: string) => {
    // Mock progress calculation
    return Math.floor(Math.random() * 100);
  };

  const getMenteeSessions = (menteeId: string) => {
    return mockSessions.filter(session => session.menteeId === menteeId).length;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Mentees</h1>
        <p className="text-gray-600">
          Manage your current mentees and discover new ones to guide
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Active Mentees</p>
              <p className="text-3xl font-bold text-gray-900">{currentMentees.length}</p>
            </div>
            <div className="p-3 rounded-lg bg-blue-50">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Total Sessions</p>
              <p className="text-3xl font-bold text-gray-900">47</p>
            </div>
            <div className="p-3 rounded-lg bg-teal-50">
              <Calendar className="w-6 h-6 text-teal-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Avg Progress</p>
              <p className="text-3xl font-bold text-gray-900">78%</p>
            </div>
            <div className="p-3 rounded-lg bg-green-50">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Rating</p>
              <p className="text-3xl font-bold text-gray-900">4.9</p>
            </div>
            <div className="p-3 rounded-lg bg-orange-50">
              <Star className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('current')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'current'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Current Mentees ({currentMentees.length})
            </button>
            <button
              onClick={() => setActiveTab('potential')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'potential'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Discover Mentees ({potentialMentees.length})
            </button>
          </nav>
        </div>

        {/* Search and Filters */}
        <div className="p-6 border-b border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search by name, title, or skills..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            
            <select
              value={selectedSkill}
              onChange={(e) => setSelectedSkill(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Skills</option>
              {allSkills.map(skill => (
                <option key={skill} value={skill}>{skill}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Results */}
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <p className="text-gray-600">
              {filteredMentees.length} {activeTab === 'current' ? 'current mentees' : 'potential mentees'} found
            </p>
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-500">Sort by relevance</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMentees.map((mentee) => (
              <div key={mentee.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start space-x-4">
                  <img
                    src={mentee.avatar}
                    alt={mentee.name}
                    className="w-16 h-16 rounded-full"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-gray-900">{mentee.name}</h3>
                      <div className={`w-3 h-3 rounded-full ${mentee.isOnline ? 'bg-green-400' : 'bg-gray-300'}`} />
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{mentee.title}</p>
                    <p className="text-sm text-gray-500">{mentee.company}</p>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-4 h-4" />
                      <span>{mentee.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{mentee.experience}y exp</span>
                    </div>
                    {activeTab === 'current' && (
                      <div className="flex items-center space-x-1">
                        <TrendingUp className="w-4 h-4 text-green-500" />
                        <span>{getMenteeProgress(mentee.id)}%</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-4">
                  <p className="text-sm text-gray-700 line-clamp-2">{mentee.bio}</p>
                </div>

                {mentee.goals && (
                  <div className="mt-4">
                    <p className="text-xs font-medium text-gray-500 mb-2">GOALS</p>
                    <div className="flex flex-wrap gap-1">
                      {mentee.goals.slice(0, 2).map((goal) => (
                        <span
                          key={goal}
                          className="px-2 py-1 bg-green-50 text-green-700 text-xs rounded-full"
                        >
                          {goal}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-4">
                  <div className="flex flex-wrap gap-2">
                    {mentee.skills.slice(0, 3).map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                    {mentee.skills.length > 3 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                        +{mentee.skills.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-6 flex space-x-3">
                  <button
                    onClick={() => sendMessage(mentee.id)}
                    className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Message</span>
                  </button>
                  {activeTab === 'current' ? (
                    <button
                      onClick={() => scheduleSession(mentee.id)}
                      className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Schedule
                    </button>
                  ) : (
                    <button
                      onClick={() => acceptMentee(mentee.id)}
                      className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      Accept
                    </button>
                  )}
                </div>

                {activeTab === 'current' && (
                  <div className="mt-3 text-center">
                    <p className="text-xs text-gray-500">{getMenteeSessions(mentee.id)} sessions completed</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {filteredMentees.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No {activeTab === 'current' ? 'current' : 'potential'} mentees found
              </h3>
              <p className="text-gray-600">
                {activeTab === 'current' 
                  ? 'You don\'t have any active mentees yet'
                  : 'Try adjusting your search criteria'
                }
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MenteesPage;