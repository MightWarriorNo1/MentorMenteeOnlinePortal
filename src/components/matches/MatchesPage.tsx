import React, { useState } from 'react';
import { Users, Star, Clock, CheckCircle, X, MessageSquare, Calendar, TrendingUp, Filter } from 'lucide-react';
import { mockUsers, mockMatches } from '../../data/mockData';
import { useAuth } from '../../contexts/AuthContext';

const MatchesPage: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'active' | 'pending' | 'suggestions'>('active');

  // Get matches based on user role
  const userMatches = mockMatches.filter(match => 
    user?.role === 'mentor' ? match.mentorId === user.id : match.menteeId === user.id
  );

  const activeMatches = userMatches.filter(match => match.status === 'active');
  const pendingMatches = userMatches.filter(match => match.status === 'pending');

  // Generate match suggestions based on skills and interests
  const generateSuggestions = () => {
    if (!user) return [];
    
    const targetRole = user.role === 'mentor' ? 'mentee' : 'mentor';
    const availableUsers = mockUsers.filter(u => 
      u.role === targetRole && 
      !userMatches.some(match => 
        (user.role === 'mentor' && match.menteeId === u.id) ||
        (user.role === 'mentee' && match.mentorId === u.id)
      )
    );

    return availableUsers.map(targetUser => {
      // Calculate match score based on skills overlap
      const userSkills = user.skills || [];
      const targetSkills = targetUser.skills || [];
      const commonSkills = userSkills.filter(skill => targetSkills.includes(skill));
      const matchScore = Math.min(95, Math.max(60, (commonSkills.length / Math.max(userSkills.length, targetSkills.length)) * 100 + Math.random() * 20));

      return {
        id: `suggestion_${targetUser.id}`,
        [user.role === 'mentor' ? 'menteeId' : 'mentorId']: targetUser.id,
        [user.role === 'mentor' ? 'mentorId' : 'menteeId']: user.id,
        status: 'suggestion' as const,
        matchScore: Math.round(matchScore),
        startDate: new Date().toISOString(),
        goals: targetUser.goals || targetUser.expertise || [],
        notes: `High compatibility based on ${commonSkills.length > 0 ? `shared skills: ${commonSkills.join(', ')}` : 'complementary experience levels'}`
      };
    }).sort((a, b) => b.matchScore - a.matchScore).slice(0, 8);
  };

  const suggestions = generateSuggestions();

  const getMatchPartner = (match: any) => {
    const partnerId = user?.role === 'mentor' ? match.menteeId : match.mentorId;
    return mockUsers.find(u => u.id === partnerId);
  };

  const acceptMatch = (matchId: string) => {
    console.log('Accept match:', matchId);
  };

  const declineMatch = (matchId: string) => {
    console.log('Decline match:', matchId);
  };

  const sendMessage = (userId: string) => {
    console.log('Send message to:', userId);
  };

  const scheduleSession = (userId: string) => {
    console.log('Schedule session with:', userId);
  };

  const requestMatch = (userId: string) => {
    console.log('Request match with:', userId);
  };

  const getMatchStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      case 'paused': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-50';
    if (score >= 80) return 'text-blue-600 bg-blue-50';
    if (score >= 70) return 'text-orange-600 bg-orange-50';
    return 'text-red-600 bg-red-50';
  };

  const renderMatchCard = (match: any, isActive = false, isSuggestion = false) => {
    const partner = getMatchPartner(match);
    if (!partner) return null;

    return (
      <div key={match.id} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start space-x-4">
            <img
              src={partner.avatar}
              alt={partner.name}
              className="w-16 h-16 rounded-full"
            />
            <div className="flex-1">
              <div className="flex items-center space-x-2">
                <h3 className="font-semibold text-gray-900">{partner.name}</h3>
                <div className={`w-3 h-3 rounded-full ${partner.isOnline ? 'bg-green-400' : 'bg-gray-300'}`} />
              </div>
              <p className="text-sm text-gray-600 mt-1">{partner.title}</p>
              <p className="text-sm text-gray-500">{partner.company}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <div className={`px-3 py-1 rounded-full text-xs font-medium ${getScoreColor(match.matchScore)}`}>
              {match.matchScore}% match
            </div>
            {!isSuggestion && (
              <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${getMatchStatusColor(match.status)}`}>
                {match.status}
              </span>
            )}
          </div>
        </div>

        <div className="mb-4">
          <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span>{partner.rating}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{partner.experience}y exp</span>
            </div>
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4" />
              <span>{partner.totalSessions} sessions</span>
            </div>
          </div>
          <p className="text-sm text-gray-700 line-clamp-2">{partner.bio}</p>
        </div>

        {match.goals && match.goals.length > 0 && (
          <div className="mb-4">
            <p className="text-xs font-medium text-gray-500 mb-2">
              {user?.role === 'mentor' ? 'MENTEE GOALS' : 'MENTOR EXPERTISE'}
            </p>
            <div className="flex flex-wrap gap-2">
              {match.goals.slice(0, 3).map((goal: string) => (
                <span
                  key={goal}
                  className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full"
                >
                  {goal}
                </span>
              ))}
              {match.goals.length > 3 && (
                <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                  +{match.goals.length - 3} more
                </span>
              )}
            </div>
          </div>
        )}

        <div className="mb-4">
          <div className="flex flex-wrap gap-2">
            {partner.skills.slice(0, 4).map((skill) => (
              <span
                key={skill}
                className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
              >
                {skill}
              </span>
            ))}
            {partner.skills.length > 4 && (
              <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                +{partner.skills.length - 4} more
              </span>
            )}
          </div>
        </div>

        {match.notes && (
          <div className="mb-4 p-3 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-700">{match.notes}</p>
          </div>
        )}

        <div className="flex space-x-3">
          {isSuggestion ? (
            <>
              <button
                onClick={() => requestMatch(partner.id)}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Request Match
              </button>
              <button
                onClick={() => sendMessage(partner.id)}
                className="flex items-center justify-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
              </button>
            </>
          ) : match.status === 'pending' ? (
            <>
              <button
                onClick={() => acceptMatch(match.id)}
                className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <CheckCircle className="w-4 h-4" />
                <span>Accept</span>
              </button>
              <button
                onClick={() => declineMatch(match.id)}
                className="flex items-center justify-center px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => sendMessage(partner.id)}
                className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Message</span>
              </button>
              <button
                onClick={() => scheduleSession(partner.id)}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Schedule
              </button>
            </>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Matches</h1>
        <p className="text-gray-600">
          Manage your mentorship connections and discover new opportunities
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Active Matches</p>
              <p className="text-3xl font-bold text-gray-900">{activeMatches.length}</p>
            </div>
            <div className="p-3 rounded-lg bg-green-50">
              <Users className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Pending</p>
              <p className="text-3xl font-bold text-gray-900">{pendingMatches.length}</p>
            </div>
            <div className="p-3 rounded-lg bg-yellow-50">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Suggestions</p>
              <p className="text-3xl font-bold text-gray-900">{suggestions.length}</p>
            </div>
            <div className="p-3 rounded-lg bg-blue-50">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Success Rate</p>
              <p className="text-3xl font-bold text-gray-900">94%</p>
            </div>
            <div className="p-3 rounded-lg bg-teal-50">
              <CheckCircle className="w-6 h-6 text-teal-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('active')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'active'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Active Matches ({activeMatches.length})
            </button>
            <button
              onClick={() => setActiveTab('pending')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'pending'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Pending ({pendingMatches.length})
            </button>
            <button
              onClick={() => setActiveTab('suggestions')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'suggestions'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Suggestions ({suggestions.length})
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'active' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <p className="text-gray-600">{activeMatches.length} active matches</p>
                <div className="flex items-center space-x-2">
                  <Filter className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-500">Sort by recent activity</span>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {activeMatches.map(match => renderMatchCard(match, true))}
              </div>
              {activeMatches.length === 0 && (
                <div className="text-center py-12">
                  <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No active matches</h3>
                  <p className="text-gray-600">Check out the suggestions tab to find potential matches</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'pending' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <p className="text-gray-600">{pendingMatches.length} pending matches</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {pendingMatches.map(match => renderMatchCard(match))}
              </div>
              {pendingMatches.length === 0 && (
                <div className="text-center py-12">
                  <Clock className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No pending matches</h3>
                  <p className="text-gray-600">All your matches are either active or you can explore new suggestions</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'suggestions' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <p className="text-gray-600">{suggestions.length} suggested matches based on your profile</p>
                <div className="flex items-center space-x-2">
                  <Filter className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-500">Sort by match score</span>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {suggestions.map(match => renderMatchCard(match, false, true))}
              </div>
              {suggestions.length === 0 && (
                <div className="text-center py-12">
                  <TrendingUp className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No suggestions available</h3>
                  <p className="text-gray-600">Complete your profile to get better match suggestions</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MatchesPage;