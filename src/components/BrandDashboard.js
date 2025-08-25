import MetricCard from './MetricCard';
import InfluencerCard from './InfluencerCard';

export default function BrandDashboard({ onCreateCampaign, campaignData }) {
  // Mock data untuk influencer recommendations
  const recommendedInfluencers = [
    {
      id: 1,
      name: 'Sarah Beauty',
      username: 'sarahbeauty',
      followers: 250000,
      engagementRate: 4.2,
      location: 'Jakarta, Indonesia',
      estimatedReach: 180000,
      matchScore: 95,
      niches: ['Beauty', 'Skincare'],
      esgAlignment: ['Cruelty-free', 'Sustainable packaging']
    },
    {
      id: 2,
      name: 'Maya Lifestyle',
      username: 'mayalifestyle',
      followers: 180000,
      engagementRate: 3.8,
      location: 'Surabaya, Indonesia',
      estimatedReach: 140000,
      matchScore: 92,
      niches: ['Beauty', 'Lifestyle'],
      esgAlignment: ['Cruelty-free']
    },
    {
      id: 3,
      name: 'Rina Skincare',
      username: 'rinaskincare',
      followers: 320000,
      engagementRate: 5.1,
      location: 'Bandung, Indonesia',
      estimatedReach: 220000,
      matchScore: 89,
      niches: ['Beauty', 'Wellness'],
      esgAlignment: ['Sustainable packaging', 'Vegan']
    }
  ];

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const calculateBudgetUsage = () => {
    if (!campaignData) return 0;
    // Assuming 70% budget allocation for selected influencers
    return 70;
  };

  const calculateAudienceMatch = () => {
    if (!campaignData) return 0;
    // Average match score of top 3 influencers
    const avgMatch = recommendedInfluencers.slice(0, 3).reduce((acc, inf) => acc + inf.matchScore, 0) / 3;
    return Math.round(avgMatch);
  };

  const calculateTotalReach = () => {
    return recommendedInfluencers.slice(0, campaignData?.totalInfluencer || 2)
      .reduce((acc, inf) => acc + inf.estimatedReach, 0);
  };

  const handleInfluencerSelect = (influencer) => {
    alert(`Selected influencer: ${influencer.name}`);
  };

  return (
    <div className="flex-1 bg-gray-50 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Brand Dashboard</h1>
          <p className="text-gray-600 mt-1">Manage your influencer campaigns and discover new partnerships</p>
        </div>
        <button
          onClick={onCreateCampaign}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center space-x-2"
        >
          <span>✨</span>
          <span>Create Campaign</span>
        </button>
      </div>

      {/* Campaign Summary */}
      {campaignData && (
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Active Campaign</h2>
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
              Active
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-medium text-gray-900">{campaignData.productName}</h3>
              <p className="text-sm text-gray-600 mt-1">{campaignData.brandName}</p>
              <p className="text-sm text-gray-500 mt-2">{campaignData.overview}</p>
            </div>
            <div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Budget:</span>
                  <span className="text-sm font-medium">{formatCurrency(campaignData.budget)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Influencers:</span>
                  <span className="text-sm font-medium">{campaignData.totalInfluencer}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Deliverables:</span>
                  <span className="text-sm font-medium">{campaignData.output.deliverables}</span>
                </div>
              </div>
            </div>
            <div>
              <div className="space-y-2">
                <div className="text-sm text-gray-600">Target Goals:</div>
                <div className="flex flex-wrap gap-1">
                  {campaignData.targetGoals.map((goal, index) => (
                    <span key={index} className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                      {goal}
                    </span>
                  ))}
                </div>
                <div className="text-sm text-gray-600 mt-2">Niches:</div>
                <div className="flex flex-wrap gap-1">
                  {campaignData.niche.map((niche, index) => (
                    <span key={index} className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">
                      {niche}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Metrics Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <MetricCard
          title="Budget Usage"
          value={`${calculateBudgetUsage()}%`}
          change="+5% vs target"
          changeType="positive"
          icon="💰"
        />
        <MetricCard
          title="Audience Match"
          value={`${calculateAudienceMatch()}%`}
          change="+12% vs last campaign"
          changeType="positive"
          icon="🎯"
        />
        <MetricCard
          title="Avg Engagement Rate"
          value="4.4%"
          change="+0.8% vs industry avg"
          changeType="positive"
          icon="💬"
        />
        <MetricCard
          title="Potential Reach"
          value={`${(calculateTotalReach() / 1000).toFixed(0)}K`}
          change="+25% vs target"
          changeType="positive"
          icon="📈"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <MetricCard
          title="ESG Alignment Score"
          value="85%"
          change="+15% vs last quarter"
          changeType="positive"
          icon="🌱"
        />
        <MetricCard
          title="Content Progress"
          value="3/6 Delivered"
          change="On schedule"
          changeType="neutral"
          icon="📝"
        />
        <MetricCard
          title="Risk Tolerance"
          value="Medium"
          change="Optimal level"
          changeType="neutral"
          icon="⚠️"
        />
      </div>

      {/* Top Influencer Recommendations */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Top Influencer Recommendations</h2>
            <p className="text-gray-600 mt-1">Best matches for your campaign objectives</p>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <span>Sorted by:</span>
            <select className="border border-gray-300 rounded px-2 py-1">
              <option>Match Score</option>
              <option>Engagement Rate</option>
              <option>Followers</option>
              <option>Estimated Reach</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {recommendedInfluencers.map((influencer, index) => (
            <div key={influencer.id} className="relative">
              {index === 0 && (
                <div className="absolute -top-2 -right-2 z-10">
                  <span className="bg-yellow-400 text-yellow-900 px-2 py-1 rounded-full text-xs font-bold">
                    🏆 Best Match
                  </span>
                </div>
              )}
              <InfluencerCard
                influencer={influencer}
                onSelect={handleInfluencerSelect}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Campaign Insights */}
      {campaignData && (
        <div className="bg-white rounded-lg border border-gray-200 p-6 mt-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">💡 Campaign Insights</h2>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <span className="text-blue-500 mt-1">📊</span>
              <div>
                <p className="font-medium text-gray-900">Audience Alignment</p>
                <p className="text-sm text-gray-600">
                  Your target audience (Female, 18-34, {campaignData.audiencePreference?.countries?.[0]}) 
                  matches well with our top recommended influencers&apos; demographics.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <span className="text-green-500 mt-1">🎯</span>
              <div>
                <p className="font-medium text-gray-900">Content Strategy</p>
                <p className="text-sm text-gray-600">
                  Based on your {campaignData.output.contentTypes.join(' and ')} requirements, 
                  the recommended influencers have strong performance in visual content formats.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <span className="text-purple-500 mt-1">💰</span>
              <div>
                <p className="font-medium text-gray-900">Budget Optimization</p>
                <p className="text-sm text-gray-600">
                  Your {formatCurrency(campaignData.budget)} budget allows for premium 
                  influencer partnerships while maintaining cost-effective reach.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
