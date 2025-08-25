export default function InfluencerCard({ influencer, onSelect }) {
  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-all hover:border-blue-200">
      <div className="flex items-start space-x-4">
        {/* Avatar */}
        <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-white font-bold text-lg">
            {influencer.name.split(' ').map(n => n[0]).join('').toUpperCase()}
          </span>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{influencer.name}</h3>
              <p className="text-sm text-gray-600">@{influencer.username}</p>
            </div>
            <div className="text-right">
              <div className="flex items-center space-x-1 text-green-600">
                <span className="text-sm font-medium">Match: {influencer.matchScore}%</span>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div>
              <p className="text-xs text-gray-500">Followers</p>
              <p className="text-sm font-semibold text-gray-900">{formatNumber(influencer.followers)}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Engagement Rate</p>
              <p className="text-sm font-semibold text-gray-900">{influencer.engagementRate}%</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Location</p>
              <p className="text-sm font-semibold text-gray-900">{influencer.location}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Est. Reach</p>
              <p className="text-sm font-semibold text-gray-900">{formatNumber(influencer.estimatedReach)}</p>
            </div>
          </div>

          {/* Niches */}
          <div className="mt-4">
            <div className="flex flex-wrap gap-2">
              {influencer.niches.map((niche, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200"
                >
                  {niche}
                </span>
              ))}
            </div>
          </div>

          {/* ESG Alignment */}
          {influencer.esgAlignment && influencer.esgAlignment.length > 0 && (
            <div className="mt-3">
              <div className="flex flex-wrap gap-1">
                {influencer.esgAlignment.map((esg, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700 border border-green-200"
                  >
                    🌱 {esg}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Action Button */}
          <div className="mt-4 pt-4 border-t border-gray-100">
            <button
              onClick={() => onSelect(influencer)}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
            >
              Select Influencer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
