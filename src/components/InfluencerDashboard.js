'use client';
import { useState } from 'react';
import MetricCard from './MetricCard';

export default function InfluencerDashboard() {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: 'Sarah Beauty',
    username: 'sarahbeauty',
    followers: 250000,
    engagementRate: 4.2,
    niches: ['Beauty', 'Skincare', 'Lifestyle'],
    location: 'Jakarta, Indonesia',
    age: 26,
    gender: 'Female',
    contentTypes: ['Reels', 'Feeds', 'Stories'],
    usp: 'Authentic skincare reviews with before/after transformations. Focus on affordable K-beauty and local brands.',
    bio: 'Beauty enthusiast sharing honest skincare reviews and affordable beauty tips for Indonesian women.',
    demographics: {
      ageRange: { '18-24': 35, '25-34': 45, '35-44': 15, '45+': 5 },
      gender: { Female: 85, Male: 15 },
      topLocations: ['Jakarta', 'Surabaya', 'Bandung', 'Medan']
    }
  });

  const [editData, setEditData] = useState(profileData);

  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  const handleEdit = () => {
    setEditData(profileData);
    setIsEditing(true);
  };

  const handleSave = () => {
    setProfileData(editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData(profileData);
    setIsEditing(false);
  };

  const handleMultiSelect = (field, value) => {
    setEditData(prev => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter(item => item !== value)
        : [...prev[field], value]
    }));
  };

  // Campaign offers data
  const campaignOffers = [
    {
      id: 1,
      brandName: 'Avoskin',
      productName: 'GlowSkin Vitamin C Serum',
      budget: 15000000,
      deliverables: 3,
      contentTypes: ['Reels', 'Feeds'],
      deadline: '2025-03-15',
      status: 'pending',
      matchScore: 95
    },
    {
      id: 2,
      brandName: 'Somethinc',
      productName: 'Niacinamide Serum',
      budget: 12000000,
      deliverables: 2,
      contentTypes: ['Stories', 'Feeds'],
      deadline: '2025-03-20',
      status: 'pending',
      matchScore: 88
    }
  ];

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const nicheOptions = ['Beauty', 'Fashion', 'Lifestyle', 'Food', 'Travel', 'Technology', 'Fitness', 'Gaming'];
  const contentTypeOptions = ['Reels', 'Feeds', 'Stories', 'TikTok', 'YouTube'];

  return (
    <div className="flex-1 bg-gray-50 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Influencer Dashboard</h1>
          <p className="text-gray-600 mt-1">Manage your profile and discover campaign opportunities</p>
        </div>
        <button
          onClick={isEditing ? handleSave : handleEdit}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center space-x-2"
        >
          <span>{isEditing ? '💾' : '✏️'}</span>
          <span>{isEditing ? 'Save Profile' : 'Edit Profile'}</span>
        </button>
      </div>

      {/* Profile Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Profile Card */}
        <div className="lg:col-span-2 bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Profile Information</h2>
          
          {isEditing ? (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                  <input
                    type="text"
                    value={editData.name}
                    onChange={(e) => setEditData({...editData, name: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
                  <input
                    type="text"
                    value={editData.username}
                    onChange={(e) => setEditData({...editData, username: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Followers</label>
                  <input
                    type="number"
                    value={editData.followers}
                    onChange={(e) => setEditData({...editData, followers: parseInt(e.target.value)})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Engagement Rate (%)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={editData.engagementRate}
                    onChange={(e) => setEditData({...editData, engagementRate: parseFloat(e.target.value)})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                  <input
                    type="text"
                    value={editData.location}
                    onChange={(e) => setEditData({...editData, location: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Niches</label>
                <div className="flex flex-wrap gap-2">
                  {nicheOptions.map(option => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => handleMultiSelect('niches', option)}
                      className={`px-3 py-1 rounded-full text-sm font-medium border transition-colors ${
                        editData.niches.includes(option)
                          ? 'bg-blue-100 text-blue-700 border-blue-300'
                          : 'bg-gray-50 text-gray-700 border-gray-300 hover:bg-gray-100'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Content Types</label>
                <div className="flex flex-wrap gap-2">
                  {contentTypeOptions.map(option => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => handleMultiSelect('contentTypes', option)}
                      className={`px-3 py-1 rounded-full text-sm font-medium border transition-colors ${
                        editData.contentTypes.includes(option)
                          ? 'bg-purple-100 text-purple-700 border-purple-300'
                          : 'bg-gray-50 text-gray-700 border-gray-300 hover:bg-gray-100'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
                <textarea
                  value={editData.bio}
                  onChange={(e) => setEditData({...editData, bio: e.target.value})}
                  rows={3}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Unique Selling Proposition (USP)</label>
                <textarea
                  value={editData.usp}
                  onChange={(e) => setEditData({...editData, usp: e.target.value})}
                  rows={3}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={handleCancel}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-2xl">
                    {profileData.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900">{profileData.name}</h3>
                  <p className="text-gray-600">@{profileData.username}</p>
                  <p className="text-gray-700 mt-2">{profileData.bio}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">{formatNumber(profileData.followers)}</div>
                  <div className="text-sm text-gray-600">Followers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">{profileData.engagementRate}%</div>
                  <div className="text-sm text-gray-600">Engagement</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">{profileData.niches.length}</div>
                  <div className="text-sm text-gray-600">Niches</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">{profileData.contentTypes.length}</div>
                  <div className="text-sm text-gray-600">Content Types</div>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-gray-900 mb-2">Niches</h4>
                <div className="flex flex-wrap gap-2">
                  {profileData.niches.map((niche, index) => (
                    <span key={index} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                      {niche}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-medium text-gray-900 mb-2">Content Types</h4>
                <div className="flex flex-wrap gap-2">
                  {profileData.contentTypes.map((type, index) => (
                    <span key={index} className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                      {type}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-medium text-gray-900 mb-2">Unique Selling Proposition</h4>
                <p className="text-gray-700">{profileData.usp}</p>
              </div>
            </div>
          )}
        </div>

        {/* Profile Preview Card */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">How Brands See You</h2>
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-200">
            <div className="flex items-start space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold">
                  {profileData.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900">{profileData.name}</h3>
                <p className="text-sm text-gray-600">@{profileData.username}</p>
                <div className="grid grid-cols-2 gap-2 mt-3 text-xs">
                  <div>
                    <span className="text-gray-500">Followers:</span>
                    <span className="font-medium ml-1">{formatNumber(profileData.followers)}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Engagement:</span>
                    <span className="font-medium ml-1">{profileData.engagementRate}%</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-gray-500">Location:</span>
                    <span className="font-medium ml-1">{profileData.location}</span>
                  </div>
                </div>
                <div className="mt-3">
                  <div className="flex flex-wrap gap-1">
                    {profileData.niches.slice(0, 2).map((niche, index) => (
                      <span key={index} className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                        {niche}
                      </span>
                    ))}
                    {profileData.niches.length > 2 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                        +{profileData.niches.length - 2}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <MetricCard
          title="Profile Views"
          value="1,234"
          change="+18% this week"
          changeType="positive"
          icon="👁️"
        />
        <MetricCard
          title="Campaign Invites"
          value="8"
          change="+3 new invites"
          changeType="positive"
          icon="📧"
        />
        <MetricCard
          title="Avg Campaign Rate"
          value={formatCurrency(8500000)}
          change="+12% vs last month"
          changeType="positive"
          icon="💰"
        />
        <MetricCard
          title="Success Rate"
          value="92%"
          change="High performance"
          changeType="positive"
          icon="⭐"
        />
      </div>

      {/* Campaign Offers */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Campaign Offers</h2>
        
        <div className="space-y-4">
          {campaignOffers.map((campaign) => (
            <div key={campaign.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="font-semibold text-gray-900">{campaign.productName}</h3>
                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                      {campaign.matchScore}% Match
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{campaign.brandName}</p>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500">Budget:</span>
                      <span className="font-medium ml-1">{formatCurrency(campaign.budget)}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Deliverables:</span>
                      <span className="font-medium ml-1">{campaign.deliverables}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Content:</span>
                      <span className="font-medium ml-1">{campaign.contentTypes.join(', ')}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Deadline:</span>
                      <span className="font-medium ml-1">{new Date(campaign.deadline).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex space-x-2 ml-4">
                  <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                    Decline
                  </button>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                    Accept
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Audience Demographics */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Audience Demographics</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Age Distribution */}
          <div>
            <h3 className="font-medium text-gray-900 mb-4">Age Distribution</h3>
            <div className="space-y-3">
              {Object.entries(profileData.demographics.ageRange).map(([age, percentage]) => (
                <div key={age} className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">{age}</span>
                  <div className="flex items-center space-x-2 flex-1 ml-4">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium text-gray-900 w-10 text-right">{percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Gender Distribution */}
          <div>
            <h3 className="font-medium text-gray-900 mb-4">Gender Distribution</h3>
            <div className="space-y-3">
              {Object.entries(profileData.demographics.gender).map(([gender, percentage]) => (
                <div key={gender} className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">{gender}</span>
                  <div className="flex items-center space-x-2 flex-1 ml-4">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          gender === 'Female' ? 'bg-pink-500' : 'bg-blue-500'
                        }`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium text-gray-900 w-10 text-right">{percentage}%</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <h3 className="font-medium text-gray-900 mb-4">Top Locations</h3>
              <div className="space-y-2">
                {profileData.demographics.topLocations.map((location, index) => (
                  <div key={location} className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">{location}</span>
                    <span className="text-sm font-medium text-gray-900">#{index + 1}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
