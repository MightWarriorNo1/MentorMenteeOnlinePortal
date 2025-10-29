import React, { useState } from 'react';
import { TrendingUp, Target, CheckCircle, Clock, Star, Calendar, BookOpen, Award } from 'lucide-react';
import { mockProgress, mockUsers } from '../../data/mockData';
import { useAuth } from '../../contexts/AuthContext';
import { format } from 'date-fns';

const ProgressPage: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'overview' | 'milestones' | 'skills' | 'achievements'>('overview');

  // Generate progress data for the current user
  const generateUserProgress = () => {
    const mentors = mockUsers.filter(u => u.role === 'mentor').slice(0, 3);
    
    return mentors.map(mentor => ({
      id: `progress_${mentor.id}`,
      menteeId: user?.id || '',
      mentorId: mentor.id,
      mentor,
      overallProgress: Math.floor(Math.random() * 40) + 60,
      lastUpdated: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      milestones: generateMilestones(),
      skills: generateSkillProgress(),
      achievements: generateAchievements()
    }));
  };

  const generateMilestones = () => {
    const milestoneTemplates = [
      'Complete JavaScript Fundamentals',
      'Build First React Application',
      'Learn State Management',
      'Master API Integration',
      'Implement Authentication',
      'Deploy Production App',
      'Code Review Best Practices',
      'Testing Implementation',
      'Performance Optimization',
      'Advanced React Patterns'
    ];

    return milestoneTemplates.slice(0, 6).map((title, index) => ({
      id: `milestone_${index}`,
      title,
      description: `Master the concepts and practical application of ${title.toLowerCase()}`,
      completed: index < 3,
      completedDate: index < 3 ? new Date(Date.now() - Math.random() * 60 * 24 * 60 * 60 * 1000).toISOString() : undefined,
      dueDate: index >= 3 ? new Date(Date.now() + Math.random() * 60 * 24 * 60 * 60 * 1000).toISOString() : undefined,
      progress: index < 3 ? 100 : Math.floor(Math.random() * 80) + 10
    }));
  };

  const generateSkillProgress = () => {
    const skills = ['JavaScript', 'React', 'Node.js', 'Python', 'CSS', 'Git', 'SQL', 'TypeScript'];
    
    return skills.map(skill => ({
      name: skill,
      level: Math.floor(Math.random() * 5) + 1,
      progress: Math.floor(Math.random() * 100),
      lastPracticed: new Date(Date.now() - Math.random() * 14 * 24 * 60 * 60 * 1000).toISOString()
    }));
  };

  const generateAchievements = () => {
    return [
      {
        id: 'first_project',
        title: 'First Project Completed',
        description: 'Successfully completed your first mentorship project',
        icon: '🎉',
        earnedDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
        category: 'milestone'
      },
      {
        id: 'consistent_learner',
        title: 'Consistent Learner',
        description: 'Attended 10 consecutive mentoring sessions',
        icon: '📚',
        earnedDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
        category: 'engagement'
      },
      {
        id: 'skill_master',
        title: 'JavaScript Master',
        description: 'Achieved advanced level in JavaScript',
        icon: '⚡',
        earnedDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
        category: 'skill'
      },
      {
        id: 'feedback_champion',
        title: 'Feedback Champion',
        description: 'Received 5-star rating from mentor',
        icon: '⭐',
        earnedDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        category: 'performance'
      }
    ];
  };

  const userProgress = generateUserProgress();
  const overallProgress = Math.floor(userProgress.reduce((acc, p) => acc + p.overallProgress, 0) / userProgress.length);

  const getSkillLevelColor = (level: number) => {
    switch (level) {
      case 1: return 'bg-red-100 text-red-800';
      case 2: return 'bg-orange-100 text-orange-800';
      case 3: return 'bg-yellow-100 text-yellow-800';
      case 4: return 'bg-blue-100 text-blue-800';
      case 5: return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getSkillLevelText = (level: number) => {
    const levels = ['Beginner', 'Novice', 'Intermediate', 'Advanced', 'Expert'];
    return levels[level - 1] || 'Unknown';
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'milestone': return 'bg-blue-100 text-blue-800';
      case 'engagement': return 'bg-green-100 text-green-800';
      case 'skill': return 'bg-purple-100 text-purple-800';
      case 'performance': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Progress Tracking</h1>
        <p className="text-gray-600">
          Monitor your learning journey and celebrate your achievements
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Overall Progress</p>
              <p className="text-3xl font-bold text-gray-900">{overallProgress}%</p>
            </div>
            <div className="p-3 rounded-lg bg-blue-50">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Completed Milestones</p>
              <p className="text-3xl font-bold text-gray-900">
                {userProgress.reduce((acc, p) => acc + p.milestones.filter(m => m.completed).length, 0)}
              </p>
            </div>
            <div className="p-3 rounded-lg bg-green-50">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Active Goals</p>
              <p className="text-3xl font-bold text-gray-900">
                {userProgress.reduce((acc, p) => acc + p.milestones.filter(m => !m.completed).length, 0)}
              </p>
            </div>
            <div className="p-3 rounded-lg bg-orange-50">
              <Target className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Achievements</p>
              <p className="text-3xl font-bold text-gray-900">
                {userProgress[0]?.achievements.length || 0}
              </p>
            </div>
            <div className="p-3 rounded-lg bg-purple-50">
              <Award className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('overview')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'overview'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('milestones')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'milestones'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Milestones
            </button>
            <button
              onClick={() => setActiveTab('skills')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'skills'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Skills
            </button>
            <button
              onClick={() => setActiveTab('achievements')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'achievements'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Achievements
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Progress by Mentor */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Progress by Mentor</h3>
                  {userProgress.map((progress) => (
                    <div key={progress.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center space-x-3 mb-3">
                        <img
                          src={progress.mentor.avatar}
                          alt={progress.mentor.name}
                          className="w-10 h-10 rounded-full"
                        />
                        <div>
                          <h4 className="font-medium text-gray-900">{progress.mentor.name}</h4>
                          <p className="text-sm text-gray-600">{progress.mentor.title}</p>
                        </div>
                      </div>
                      <div className="mb-2">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-600">Overall Progress</span>
                          <span className="font-medium">{progress.overallProgress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{ width: `${progress.overallProgress}%` }}
                          />
                        </div>
                      </div>
                      <p className="text-xs text-gray-500">
                        Last updated {format(new Date(progress.lastUpdated), 'MMM dd, yyyy')}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Recent Achievements */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Recent Achievements</h3>
                  <div className="space-y-3">
                    {userProgress[0]?.achievements.slice(0, 4).map((achievement) => (
                      <div key={achievement.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                        <div className="text-2xl">{achievement.icon}</div>
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">{achievement.title}</h4>
                          <p className="text-sm text-gray-600">{achievement.description}</p>
                          <p className="text-xs text-gray-500 mt-1">
                            {format(new Date(achievement.earnedDate), 'MMM dd, yyyy')}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'milestones' && (
            <div className="space-y-6">
              {userProgress.map((progress) => (
                <div key={progress.id} className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <img
                      src={progress.mentor.avatar}
                      alt={progress.mentor.name}
                      className="w-8 h-8 rounded-full"
                    />
                    <h3 className="text-lg font-semibold text-gray-900">
                      Milestones with {progress.mentor.name}
                    </h3>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {progress.milestones.map((milestone) => (
                      <div
                        key={milestone.id}
                        className={`border rounded-lg p-4 ${
                          milestone.completed ? 'border-green-200 bg-green-50' : 'border-gray-200'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center space-x-2">
                            {milestone.completed ? (
                              <CheckCircle className="w-5 h-5 text-green-600" />
                            ) : (
                              <Clock className="w-5 h-5 text-orange-600" />
                            )}
                            <h4 className="font-medium text-gray-900">{milestone.title}</h4>
                          </div>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            milestone.completed ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'
                          }`}>
                            {milestone.completed ? 'Completed' : 'In Progress'}
                          </span>
                        </div>
                        
                        <p className="text-sm text-gray-600 mb-3">{milestone.description}</p>
                        
                        {!milestone.completed && (
                          <div className="mb-3">
                            <div className="flex justify-between text-sm mb-1">
                              <span className="text-gray-600">Progress</span>
                              <span className="font-medium">{milestone.progress}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-blue-600 h-2 rounded-full"
                                style={{ width: `${milestone.progress}%` }}
                              />
                            </div>
                          </div>
                        )}
                        
                        <div className="flex items-center text-xs text-gray-500">
                          <Calendar className="w-3 h-3 mr-1" />
                          {milestone.completed && milestone.completedDate ? (
                            <span>Completed {format(new Date(milestone.completedDate), 'MMM dd, yyyy')}</span>
                          ) : milestone.dueDate ? (
                            <span>Due {format(new Date(milestone.dueDate), 'MMM dd, yyyy')}</span>
                          ) : (
                            <span>No due date set</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'skills' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {userProgress[0]?.skills.map((skill) => (
                  <div key={skill.name} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium text-gray-900">{skill.name}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSkillLevelColor(skill.level)}`}>
                        {getSkillLevelText(skill.level)}
                      </span>
                    </div>
                    
                    <div className="mb-3">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">Proficiency</span>
                        <span className="font-medium">{skill.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: `${skill.progress}%` }}
                        />
                      </div>
                    </div>
                    
                    <div className="flex items-center text-xs text-gray-500">
                      <BookOpen className="w-3 h-3 mr-1" />
                      <span>Last practiced {format(new Date(skill.lastPracticed), 'MMM dd')}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'achievements' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {userProgress[0]?.achievements.map((achievement) => (
                  <div key={achievement.id} className="border border-gray-200 rounded-lg p-6 text-center">
                    <div className="text-4xl mb-3">{achievement.icon}</div>
                    <h4 className="font-semibold text-gray-900 mb-2">{achievement.title}</h4>
                    <p className="text-sm text-gray-600 mb-3">{achievement.description}</p>
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(achievement.category)}`}>
                      {achievement.category}
                    </span>
                    <p className="text-xs text-gray-500 mt-2">
                      Earned {format(new Date(achievement.earnedDate), 'MMM dd, yyyy')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProgressPage;