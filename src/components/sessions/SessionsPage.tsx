import React, { useState } from 'react';
import { Calendar, Clock, Video, MapPin, Plus, Filter, Search, CheckCircle, X, MessageSquare } from 'lucide-react';
import { mockSessions, mockUsers } from '../../data/mockData';
import { useAuth } from '../../contexts/AuthContext';
import { format, addDays, startOfWeek, addWeeks } from 'date-fns';

const SessionsPage: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past' | 'calendar'>('upcoming');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [searchTerm, setSearchTerm] = useState('');

  // Generate more sessions for demo
  const generateSessions = () => {
    const sessions = [...mockSessions];
    const partners = mockUsers.filter(u => u.role !== user?.role);
    
    for (let i = 0; i < 15; i++) {
      const partner = partners[Math.floor(Math.random() * partners.length)];
      const futureDate = addDays(new Date(), Math.floor(Math.random() * 30));
      const pastDate = addDays(new Date(), -Math.floor(Math.random() * 60));
      
      // Future session
      sessions.push({
        id: `future_${i}`,
        mentorId: user?.role === 'mentor' ? user.id : partner.id,
        menteeId: user?.role === 'mentee' ? user.id : partner.id,
        title: `${['JavaScript', 'React', 'Career', 'Product', 'Design'][Math.floor(Math.random() * 5)]} Session`,
        description: 'Regular mentoring session to discuss progress and next steps',
        date: futureDate.toISOString(),
        duration: [30, 45, 60, 90][Math.floor(Math.random() * 4)],
        status: Math.random() > 0.8 ? 'cancelled' : 'scheduled',
        meetingLink: 'https://meet.example.com/session-' + i,
        notes: 'Prepared agenda and materials ready'
      });

      // Past session
      if (i < 10) {
        sessions.push({
          id: `past_${i}`,
          mentorId: user?.role === 'mentor' ? user.id : partner.id,
          menteeId: user?.role === 'mentee' ? user.id : partner.id,
          title: `${['Code Review', 'Career Planning', 'Technical Interview', 'Project Discussion'][Math.floor(Math.random() * 4)]}`,
          description: 'Completed mentoring session',
          date: pastDate.toISOString(),
          duration: [30, 45, 60][Math.floor(Math.random() * 3)],
          status: Math.random() > 0.9 ? 'missed' : 'completed',
          meetingLink: 'https://meet.example.com/past-' + i,
          notes: 'Great session with good progress made',
          rating: Math.floor(Math.random() * 2) + 4,
          feedback: 'Very helpful session, learned a lot!'
        });
      }
    }
    
    return sessions;
  };

  const allSessions = generateSessions();
  
  const userSessions = allSessions.filter(session => 
    session.mentorId === user?.id || session.menteeId === user?.id
  );

  const upcomingSessions = userSessions
    .filter(session => new Date(session.date) > new Date() && session.status !== 'cancelled')
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const pastSessions = userSessions
    .filter(session => new Date(session.date) <= new Date() || session.status === 'completed')
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const filteredSessions = (activeTab === 'upcoming' ? upcomingSessions : pastSessions)
    .filter(session => 
      session.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      session.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

  const getSessionPartner = (session: any) => {
    const partnerId = user?.role === 'mentor' ? session.menteeId : session.mentorId;
    return mockUsers.find(u => u.id === partnerId);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      case 'missed': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const joinSession = (sessionId: string) => {
    console.log('Join session:', sessionId);
  };

  const cancelSession = (sessionId: string) => {
    console.log('Cancel session:', sessionId);
  };

  const rescheduleSession = (sessionId: string) => {
    console.log('Reschedule session:', sessionId);
  };

  const scheduleNewSession = () => {
    console.log('Schedule new session');
  };

  // Calendar view helpers
  const getWeekDays = (date: Date) => {
    const start = startOfWeek(date);
    return Array.from({ length: 7 }, (_, i) => addDays(start, i));
  };

  const getSessionsForDate = (date: Date) => {
    return userSessions.filter(session => 
      format(new Date(session.date), 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd')
    );
  };

  const renderSessionCard = (session: any) => {
    const partner = getSessionPartner(session);
    const sessionDate = new Date(session.date);
    const isUpcoming = sessionDate > new Date();

    return (
      <div key={session.id} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start space-x-4">
            <img
              src={partner?.avatar || 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=50'}
              alt={partner?.name || 'Partner'}
              className="w-12 h-12 rounded-full"
            />
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900">{session.title}</h3>
              <p className="text-sm text-gray-600 mt-1">with {partner?.name || 'Unknown'}</p>
              <p className="text-sm text-gray-500">{session.description}</p>
            </div>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(session.status)}`}>
            {session.status}
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm text-gray-600">
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4" />
            <span>{format(sessionDate, 'MMM dd, yyyy')}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4" />
            <span>{format(sessionDate, 'h:mm a')}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4" />
            <span>{session.duration} min</span>
          </div>
          <div className="flex items-center space-x-2">
            <Video className="w-4 h-4" />
            <span>Video call</span>
          </div>
        </div>

        {session.notes && (
          <div className="mb-4 p-3 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-700">{session.notes}</p>
          </div>
        )}

        {session.feedback && (
          <div className="mb-4 p-3 bg-blue-50 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <div className="flex space-x-1">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className={`w-4 h-4 rounded-full ${
                      i < (session.rating || 0) ? 'bg-yellow-400' : 'bg-gray-200'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm font-medium text-gray-700">Rating: {session.rating}/5</span>
            </div>
            <p className="text-sm text-gray-700">{session.feedback}</p>
          </div>
        )}

        <div className="flex space-x-3">
          {isUpcoming && session.status === 'scheduled' ? (
            <>
              <button
                onClick={() => joinSession(session.id)}
                className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Video className="w-4 h-4" />
                <span>Join Session</span>
              </button>
              <button
                onClick={() => rescheduleSession(session.id)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Reschedule
              </button>
              <button
                onClick={() => cancelSession(session.id)}
                className="px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => console.log('View session details')}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                View Details
              </button>
              <button
                onClick={() => console.log('Send message')}
                className="flex items-center justify-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
              </button>
            </>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Sessions</h1>
          <p className="text-gray-600">
            Manage your mentoring sessions and track your progress
          </p>
        </div>
        <button
          onClick={scheduleNewSession}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span>Schedule Session</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Upcoming</p>
              <p className="text-3xl font-bold text-gray-900">{upcomingSessions.length}</p>
            </div>
            <div className="p-3 rounded-lg bg-blue-50">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Completed</p>
              <p className="text-3xl font-bold text-gray-900">{pastSessions.filter(s => s.status === 'completed').length}</p>
            </div>
            <div className="p-3 rounded-lg bg-green-50">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">This Month</p>
              <p className="text-3xl font-bold text-gray-900">12</p>
            </div>
            <div className="p-3 rounded-lg bg-teal-50">
              <Clock className="w-6 h-6 text-teal-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Avg Rating</p>
              <p className="text-3xl font-bold text-gray-900">4.8</p>
            </div>
            <div className="p-3 rounded-lg bg-orange-50">
              <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">★</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('upcoming')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'upcoming'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Upcoming ({upcomingSessions.length})
            </button>
            <button
              onClick={() => setActiveTab('past')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'past'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Past Sessions ({pastSessions.length})
            </button>
            <button
              onClick={() => setActiveTab('calendar')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'calendar'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Calendar View
            </button>
          </nav>
        </div>

        {activeTab !== 'calendar' && (
          <div className="p-6 border-b border-gray-100">
            <div className="flex space-x-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search sessions..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <Filter className="w-4 h-4" />
                <span>Filter</span>
              </button>
            </div>
          </div>
        )}

        <div className="p-6">
          {activeTab === 'calendar' ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">
                  {format(selectedDate, 'MMMM yyyy')}
                </h2>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setSelectedDate(addWeeks(selectedDate, -1))}
                    className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Previous
                  </button>
                  <button
                    onClick={() => setSelectedDate(addWeeks(selectedDate, 1))}
                    className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Next
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-4">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                  <div key={day} className="text-center font-medium text-gray-500 py-2">
                    {day}
                  </div>
                ))}
                {getWeekDays(selectedDate).map(date => {
                  const sessionsForDate = getSessionsForDate(date);
                  return (
                    <div key={date.toISOString()} className="min-h-32 border border-gray-200 rounded-lg p-2">
                      <div className="text-sm font-medium text-gray-900 mb-2">
                        {format(date, 'd')}
                      </div>
                      <div className="space-y-1">
                        {sessionsForDate.slice(0, 3).map(session => (
                          <div
                            key={session.id}
                            className="text-xs p-1 bg-blue-100 text-blue-800 rounded truncate"
                          >
                            {format(new Date(session.date), 'HH:mm')} - {session.title}
                          </div>
                        ))}
                        {sessionsForDate.length > 3 && (
                          <div className="text-xs text-gray-500">
                            +{sessionsForDate.length - 3} more
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <p className="text-gray-600">
                  {filteredSessions.length} {activeTab} sessions
                </p>
                <div className="flex items-center space-x-2">
                  <Filter className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-500">Sort by date</span>
                </div>
              </div>

              <div className="space-y-4">
                {filteredSessions.map(renderSessionCard)}
              </div>

              {filteredSessions.length === 0 && (
                <div className="text-center py-12">
                  <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    No {activeTab} sessions found
                  </h3>
                  <p className="text-gray-600">
                    {activeTab === 'upcoming' 
                      ? 'Schedule your first session to get started'
                      : 'Your completed sessions will appear here'
                    }
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SessionsPage;