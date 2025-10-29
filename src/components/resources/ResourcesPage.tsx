import React, { useState } from 'react';
import { Search, Filter, BookOpen, Video, FileText, Link, Download, Star, Eye, Plus, Tag } from 'lucide-react';
import { mockResources, mockUsers } from '../../data/mockData';
import { useAuth } from '../../contexts/AuthContext';
import { format } from 'date-fns';

const ResourcesPage: React.FC = () => {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'my-resources' | 'favorites'>('all');

  // Generate more resources for demo
  const generateResources = () => {
    const resources = [...mockResources];
    const resourceTypes = ['article', 'video', 'document', 'link'] as const;
    const titles = [
      'Advanced React Patterns',
      'Node.js Best Practices',
      'CSS Grid Complete Guide',
      'JavaScript ES2024 Features',
      'Python for Data Science',
      'SQL Query Optimization',
      'Git Workflow Strategies',
      'API Design Principles',
      'Testing Strategies',
      'Performance Optimization',
      'Security Best Practices',
      'Database Design Patterns',
      'Microservices Architecture',
      'DevOps Fundamentals',
      'Machine Learning Basics',
      'UI/UX Design Principles',
      'Agile Development',
      'Code Review Guidelines',
      'System Design Interview',
      'Career Development Tips'
    ];

    const tags = [
      'JavaScript', 'React', 'Node.js', 'Python', 'CSS', 'HTML', 'Git', 'SQL',
      'API', 'Testing', 'Performance', 'Security', 'Design', 'Career', 'Interview',
      'Best Practices', 'Tutorial', 'Advanced', 'Beginner', 'Intermediate'
    ];

    for (let i = 0; i < 25; i++) {
      const type = resourceTypes[Math.floor(Math.random() * resourceTypes.length)];
      const title = titles[i % titles.length];
      const resourceTags = tags.sort(() => 0.5 - Math.random()).slice(0, Math.floor(Math.random() * 4) + 2);
      const uploader = mockUsers[Math.floor(Math.random() * mockUsers.length)];

      resources.push({
        id: `resource_${i}`,
        title: `${title} ${i > titles.length ? `Part ${Math.floor(i / titles.length) + 1}` : ''}`,
        description: `Comprehensive guide covering ${title.toLowerCase()} with practical examples and real-world applications.`,
        type,
        url: `https://example.com/resource-${i}`,
        tags: resourceTags,
        uploadedBy: uploader.id,
        uploadDate: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
        views: Math.floor(Math.random() * 1000) + 50,
        rating: Math.round((Math.random() * 2 + 3) * 10) / 10,
        favorites: Math.floor(Math.random() * 100),
        uploader
      });
    }

    return resources;
  };

  const allResources = generateResources();
  const allTags = Array.from(new Set(allResources.flatMap(resource => resource.tags)));

  const filteredResources = allResources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesType = !selectedType || resource.type === selectedType;
    const matchesTag = !selectedTag || resource.tags.includes(selectedTag);
    
    let matchesTab = true;
    if (activeTab === 'my-resources') {
      matchesTab = resource.uploadedBy === user?.id;
    } else if (activeTab === 'favorites') {
      // Mock favorites - in real app this would come from user data
      matchesTab = Math.random() > 0.7;
    }
    
    return matchesSearch && matchesType && matchesTag && matchesTab;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'article': return <FileText className="w-5 h-5" />;
      case 'video': return <Video className="w-5 h-5" />;
      case 'document': return <BookOpen className="w-5 h-5" />;
      case 'link': return <Link className="w-5 h-5" />;
      default: return <FileText className="w-5 h-5" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'article': return 'bg-blue-50 text-blue-600';
      case 'video': return 'bg-red-50 text-red-600';
      case 'document': return 'bg-green-50 text-green-600';
      case 'link': return 'bg-purple-50 text-purple-600';
      default: return 'bg-gray-50 text-gray-600';
    }
  };

  const openResource = (resource: any) => {
    console.log('Open resource:', resource.url);
    window.open(resource.url, '_blank');
  };

  const toggleFavorite = (resourceId: string) => {
    console.log('Toggle favorite:', resourceId);
  };

  const addNewResource = () => {
    console.log('Add new resource');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Resources</h1>
          <p className="text-gray-600">
            Discover and share learning materials, guides, and tools
          </p>
        </div>
        <button
          onClick={addNewResource}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span>Add Resource</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Total Resources</p>
              <p className="text-3xl font-bold text-gray-900">{allResources.length}</p>
            </div>
            <div className="p-3 rounded-lg bg-blue-50">
              <BookOpen className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">My Resources</p>
              <p className="text-3xl font-bold text-gray-900">
                {allResources.filter(r => r.uploadedBy === user?.id).length}
              </p>
            </div>
            <div className="p-3 rounded-lg bg-green-50">
              <Plus className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Favorites</p>
              <p className="text-3xl font-bold text-gray-900">
                {Math.floor(allResources.length * 0.3)}
              </p>
            </div>
            <div className="p-3 rounded-lg bg-orange-50">
              <Star className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Total Views</p>
              <p className="text-3xl font-bold text-gray-900">
                {allResources.reduce((acc, r) => acc + (r.views || 0), 0).toLocaleString()}
              </p>
            </div>
            <div className="p-3 rounded-lg bg-purple-50">
              <Eye className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('all')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'all'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              All Resources ({allResources.length})
            </button>
            <button
              onClick={() => setActiveTab('my-resources')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'my-resources'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              My Resources ({allResources.filter(r => r.uploadedBy === user?.id).length})
            </button>
            <button
              onClick={() => setActiveTab('favorites')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'favorites'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Favorites ({Math.floor(allResources.length * 0.3)})
            </button>
          </nav>
        </div>

        {/* Search and Filters */}
        <div className="p-6 border-b border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search resources..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Types</option>
              <option value="article">Articles</option>
              <option value="video">Videos</option>
              <option value="document">Documents</option>
              <option value="link">Links</option>
            </select>
            
            <select
              value={selectedTag}
              onChange={(e) => setSelectedTag(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Tags</option>
              {allTags.map(tag => (
                <option key={tag} value={tag}>{tag}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Resources Grid */}
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <p className="text-gray-600">
              {filteredResources.length} resources found
            </p>
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-500">Sort by relevance</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResources.map((resource) => (
              <div key={resource.id} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-2 rounded-lg ${getTypeColor(resource.type)}`}>
                    {getTypeIcon(resource.type)}
                  </div>
                  <button
                    onClick={() => toggleFavorite(resource.id)}
                    className="p-1 text-gray-400 hover:text-orange-500 transition-colors"
                  >
                    <Star className="w-5 h-5" />
                  </button>
                </div>

                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                  {resource.title}
                </h3>
                
                <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                  {resource.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {resource.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                  {resource.tags.length > 3 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                      +{resource.tags.length - 3} more
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Eye className="w-4 h-4" />
                      <span>{resource.views || 0}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span>{resource.rating || 0}</span>
                    </div>
                  </div>
                  <span className="capitalize">{resource.type}</span>
                </div>

                <div className="flex items-center space-x-3 mb-4">
                  <img
                    src={resource.uploader?.avatar || 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=50'}
                    alt={resource.uploader?.name || 'Uploader'}
                    className="w-6 h-6 rounded-full"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {resource.uploader?.name || 'Unknown'}
                    </p>
                    <p className="text-xs text-gray-500">
                      {format(new Date(resource.uploadDate), 'MMM dd, yyyy')}
                    </p>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <button
                    onClick={() => openResource(resource)}
                    className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                    <span>View</span>
                  </button>
                  <button
                    onClick={() => console.log('Download resource:', resource.id)}
                    className="flex items-center justify-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredResources.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-6 h-6 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No resources found</h3>
              <p className="text-gray-600">Try adjusting your search criteria or filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResourcesPage;