import React from 'react';
import { Calendar, Clock, Video, MapPin } from 'lucide-react';
import { format, addDays } from 'date-fns';

interface Session {
  id: string;
  title: string;
  mentor: string;
  mentee: string;
  date: Date;
  duration: number;
  type: 'video' | 'in-person';
  avatar: string;
}

const UpcomingSessions: React.FC = () => {
  const sessions: Session[] = [
    {
      id: '1',
      title: 'JavaScript Advanced Concepts',
      mentor: 'Sarah Johnson',
      mentee: 'Alex Rodriguez',
      date: addDays(new Date(), 1),
      duration: 60,
      type: 'video',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=50'
    },
    {
      id: '2',
      title: 'Product Strategy Discussion',
      mentor: 'Mike Chen',
      mentee: 'Jessica Kim',
      date: addDays(new Date(), 2),
      duration: 45,
      type: 'video',
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=50'
    },
    {
      id: '3',
      title: 'UX Design Review',
      mentor: 'Emily Davis',
      mentee: 'David Wilson',
      date: addDays(new Date(), 3),
      duration: 90,
      type: 'in-person',
      avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=50'
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">Upcoming Sessions</h2>
          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
            View All
          </button>
        </div>
      </div>
      <div className="p-6">
        <div className="space-y-4">
          {sessions.map((session) => (
            <div
              key={session.id}
              className="p-4 border border-gray-100 rounded-lg hover:shadow-sm transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <img
                    src={session.avatar}
                    alt={session.mentor}
                    className="w-10 h-10 rounded-full"
                  />
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900 text-sm">
                      {session.title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      with {session.mentor}
                    </p>
                    <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-3 h-3" />
                        <span>{format(session.date, 'MMM dd')}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{session.duration}m</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        {session.type === 'video' ? (
                          <Video className="w-3 h-3" />
                        ) : (
                          <MapPin className="w-3 h-3" />
                        )}
                        <span className="capitalize">{session.type}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                  Join
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UpcomingSessions;