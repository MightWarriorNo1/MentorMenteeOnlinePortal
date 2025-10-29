import React, { useState } from 'react';
import { Search, Filter, Star, MapPin, Clock, MessageSquare } from 'lucide-react';
import { mockUsers } from '../../data/mockData';

const MentorDirectory: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSkill, setSelectedSkill] = useState('');
  const [selectedExperience, setSelectedExperience] = useState('');

  const mentors = mockUsers.filter(user => user.role === 'mentor');
  
  const allSkills = Array.from(new Set(mentors.flatMap(mentor => mentor.skills)));
  
  const filteredMentors = mentors.filter(mentor => {
    const matchesSearch = mentor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         mentor.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         mentor.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesSkill = !selectedSkill || mentor.skills.includes(selectedSkill);
    const matchesExperience = !selectedExperience || 
                             (selectedExperience === '0-2' && mentor.experience <= 2) ||
                             (selectedExperience === '3-5' && mentor.experience >= 3 && mentor.experience <= 5) ||
                             (selectedExperience === '5+' && mentor.experience > 5);
    
    return matchesSearch && matchesSkill && matchesExperience;
  });

  const sendMessage = (mentorId: string) => {
    console.log('Send message to mentor:', mentorId);
    // Navigate to messages or open modal
  };

  const requestMatch = (mentorId: string) => {
    console.log('Request match with mentor:', mentorId);
    // Handle match request logic
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Find Mentors</h1>
        <p className="text-gray-600">
          Connect with experienced professionals who can guide your career growth
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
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
          
          <select
            value={selectedExperience}
            onChange={(e) => setSelectedExperience(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All Experience</option>
            <option value="0-2">0-2 years</option>
            <option value="3-5">3-5 years</option>
            <option value="5+">5+ years</option>
          </select>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-gray-600">
          {filteredMentors.length} mentors found
        </p>
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-gray-400" />
          <span className="text-sm text-gray-500">Sort by relevance</span>
        </div>
      </div>

      {/* Mentor Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMentors.map((mentor) => (
          <div key={mentor.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start space-x-4">
              <img
                src={mentor.avatar}
                alt={mentor.name}
                className="w-16 h-16 rounded-full"
              />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900">{mentor.name}</h3>
                  <div className={`w-3 h-3 rounded-full ${mentor.isOnline ? 'bg-green-400' : 'bg-gray-300'}`} />
                </div>
                <p className="text-sm text-gray-600 mt-1">{mentor.title}</p>
                <p className="text-sm text-gray-500">{mentor.company}</p>
              </div>
            </div>

            <div className="mt-4">
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <div className="flex items-center space-x-1">
                  <MapPin className="w-4 h-4" />
                  <span>{mentor.location}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span>{mentor.rating}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>{mentor.experience}y</span>
                </div>
              </div>
            </div>

            <div className="mt-4">
              <p className="text-sm text-gray-700 line-clamp-2">{mentor.bio}</p>
            </div>

            <div className="mt-4">
              <div className="flex flex-wrap gap-2">
                {mentor.skills.slice(0, 3).map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full"
                  >
                    {skill}
                  </span>
                ))}
                {mentor.skills.length > 3 && (
                  <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                    +{mentor.skills.length - 3} more
                  </span>
                )}
              </div>
            </div>

            <div className="mt-6 flex space-x-3">
              <button
                onClick={() => sendMessage(mentor.id)}
                className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Message</span>
              </button>
              <button
                onClick={() => requestMatch(mentor.id)}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Request Match
              </button>
            </div>

            <div className="mt-3 text-center">
              <p className="text-xs text-gray-500">{mentor.totalSessions} sessions completed</p>
            </div>
          </div>
        ))}
      </div>

      {filteredMentors.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-6 h-6 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No mentors found</h3>
          <p className="text-gray-600">Try adjusting your search criteria or filters</p>
        </div>
      )}
    </div>
  );
};

export default MentorDirectory;