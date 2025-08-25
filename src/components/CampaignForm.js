'use client';
import { useState } from 'react';

export default function CampaignForm({ onSubmit, onClose }) {
  const [formData, setFormData] = useState({
    brandName: '',
    industry: 'Beauty & Skincare',
    productName: '',
    overview: '',
    usp: '',
    marketingObjective: [],
    targetGoals: [],
    timingCampaign: '',
    audiencePreference: {
      countries: [],
      cities: [],
      ageRange: [],
      gender: []
    },
    influencerPersona: '',
    totalInfluencer: 1,
    niche: [],
    budget: '',
    contentTypes: [],
    deliverables: 1,
    riskTolerance: 'Medium',
    esgAlignment: []
  });

  const industryOptions = ['Beauty & Skincare', 'Fashion', 'Food & Beverage', 'Technology', 'Travel', 'Lifestyle'];
  const objectiveOptions = ['Cognitive', 'Affective', 'Behavioral'];
  const goalOptions = ['Awareness', 'Brand Perception', 'Product Education', 'Sales', 'Engagement'];
  const countryOptions = ['Indonesia', 'Malaysia', 'Singapore', 'Thailand', 'Philippines'];
  const cityOptions = ['Jakarta', 'Surabaya', 'Bandung', 'Kuala Lumpur', 'Singapore'];
  const ageOptions = ['13-17', '18-24', '25-34', '35-44', '45-54', '55+'];
  const genderOptions = ['Male', 'Female', 'Non-binary'];
  const nicheOptions = ['Beauty', 'Fashion', 'Lifestyle', 'Food', 'Travel', 'Technology', 'Fitness', 'Gaming'];
  const contentTypeOptions = ['Reels', 'Feeds', 'Stories', 'TikTok', 'YouTube'];
  const esgOptions = ['Cruelty-free', 'Sustainable packaging', 'Vegan', 'Eco-friendly', 'Fair trade'];

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleMultiSelect = (field, value, subField = null) => {
    if (subField) {
      setFormData(prev => ({
        ...prev,
        [field]: {
          ...prev[field],
          [subField]: prev[field][subField].includes(value)
            ? prev[field][subField].filter(item => item !== value)
            : [...prev[field][subField], value]
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: prev[field].includes(value)
          ? prev[field].filter(item => item !== value)
          : [...prev[field], value]
      }));
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">Create New Campaign</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Basic Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Brand Name
              </label>
              <input
                type="text"
                value={formData.brandName}
                onChange={(e) => setFormData({...formData, brandName: e.target.value})}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Industry
              </label>
              <select
                value={formData.industry}
                onChange={(e) => setFormData({...formData, industry: e.target.value})}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {industryOptions.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Product Name
            </label>
            <input
              type="text"
              value={formData.productName}
              onChange={(e) => setFormData({...formData, productName: e.target.value})}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Product Overview
            </label>
            <textarea
              value={formData.overview}
              onChange={(e) => setFormData({...formData, overview: e.target.value})}
              rows={3}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Unique Selling Proposition (USP)
            </label>
            <textarea
              value={formData.usp}
              onChange={(e) => setFormData({...formData, usp: e.target.value})}
              rows={2}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          {/* Marketing Objectives */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Marketing Objectives
            </label>
            <div className="flex flex-wrap gap-2">
              {objectiveOptions.map(option => (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleMultiSelect('marketingObjective', option)}
                  className={`px-3 py-1 rounded-full text-sm font-medium border transition-colors ${
                    formData.marketingObjective.includes(option)
                      ? 'bg-blue-100 text-blue-700 border-blue-300'
                      : 'bg-gray-50 text-gray-700 border-gray-300 hover:bg-gray-100'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {/* Target Goals */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Target Goals
            </label>
            <div className="flex flex-wrap gap-2">
              {goalOptions.map(option => (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleMultiSelect('targetGoals', option)}
                  className={`px-3 py-1 rounded-full text-sm font-medium border transition-colors ${
                    formData.targetGoals.includes(option)
                      ? 'bg-blue-100 text-blue-700 border-blue-300'
                      : 'bg-gray-50 text-gray-700 border-gray-300 hover:bg-gray-100'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {/* Budget & Timeline */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Campaign Start Date
              </label>
              <input
                type="date"
                value={formData.timingCampaign}
                onChange={(e) => setFormData({...formData, timingCampaign: e.target.value})}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Budget (IDR)
              </label>
              <input
                type="number"
                value={formData.budget}
                onChange={(e) => setFormData({...formData, budget: e.target.value})}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Number of Influencers
              </label>
              <input
                type="number"
                min="1"
                value={formData.totalInfluencer}
                onChange={(e) => setFormData({...formData, totalInfluencer: parseInt(e.target.value)})}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
          </div>

          {/* Target Audience */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900">Target Audience</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Countries
                </label>
                <div className="flex flex-wrap gap-2">
                  {countryOptions.map(option => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => handleMultiSelect('audiencePreference', option, 'countries')}
                      className={`px-3 py-1 rounded-full text-sm font-medium border transition-colors ${
                        formData.audiencePreference.countries.includes(option)
                          ? 'bg-green-100 text-green-700 border-green-300'
                          : 'bg-gray-50 text-gray-700 border-gray-300 hover:bg-gray-100'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cities
                </label>
                <div className="flex flex-wrap gap-2">
                  {cityOptions.map(option => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => handleMultiSelect('audiencePreference', option, 'cities')}
                      className={`px-3 py-1 rounded-full text-sm font-medium border transition-colors ${
                        formData.audiencePreference.cities.includes(option)
                          ? 'bg-green-100 text-green-700 border-green-300'
                          : 'bg-gray-50 text-gray-700 border-gray-300 hover:bg-gray-100'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Age Range
                </label>
                <div className="flex flex-wrap gap-2">
                  {ageOptions.map(option => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => handleMultiSelect('audiencePreference', option, 'ageRange')}
                      className={`px-3 py-1 rounded-full text-sm font-medium border transition-colors ${
                        formData.audiencePreference.ageRange.includes(option)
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
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Gender
                </label>
                <div className="flex flex-wrap gap-2">
                  {genderOptions.map(option => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => handleMultiSelect('audiencePreference', option, 'gender')}
                      className={`px-3 py-1 rounded-full text-sm font-medium border transition-colors ${
                        formData.audiencePreference.gender.includes(option)
                          ? 'bg-pink-100 text-pink-700 border-pink-300'
                          : 'bg-gray-50 text-gray-700 border-gray-300 hover:bg-gray-100'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Influencer Preferences */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900">Influencer Preferences</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Niches
              </label>
              <div className="flex flex-wrap gap-2">
                {nicheOptions.map(option => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handleMultiSelect('niche', option)}
                    className={`px-3 py-1 rounded-full text-sm font-medium border transition-colors ${
                      formData.niche.includes(option)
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
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Influencer Persona Description
              </label>
              <textarea
                value={formData.influencerPersona}
                onChange={(e) => setFormData({...formData, influencerPersona: e.target.value})}
                rows={3}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Describe the ideal influencer personality, style, and characteristics..."
              />
            </div>
          </div>

          {/* Content Requirements */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900">Content Requirements</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Content Types
                </label>
                <div className="flex flex-wrap gap-2">
                  {contentTypeOptions.map(option => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => handleMultiSelect('contentTypes', option)}
                      className={`px-3 py-1 rounded-full text-sm font-medium border transition-colors ${
                        formData.contentTypes.includes(option)
                          ? 'bg-orange-100 text-orange-700 border-orange-300'
                          : 'bg-gray-50 text-gray-700 border-gray-300 hover:bg-gray-100'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Total Deliverables
                </label>
                <input
                  type="number"
                  min="1"
                  value={formData.deliverables}
                  onChange={(e) => setFormData({...formData, deliverables: parseInt(e.target.value)})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* ESG Alignment */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              ESG Alignment (Optional)
            </label>
            <div className="flex flex-wrap gap-2">
              {esgOptions.map(option => (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleMultiSelect('esgAlignment', option)}
                  className={`px-3 py-1 rounded-full text-sm font-medium border transition-colors ${
                    formData.esgAlignment.includes(option)
                      ? 'bg-green-100 text-green-700 border-green-300'
                      : 'bg-gray-50 text-gray-700 border-gray-300 hover:bg-gray-100'
                  }`}
                >
                  🌱 {option}
                </button>
              ))}
            </div>
          </div>

          {/* Risk Tolerance */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Risk Tolerance
            </label>
            <div className="flex gap-4">
              {['Low', 'Medium', 'High'].map(option => (
                <label key={option} className="flex items-center">
                  <input
                    type="radio"
                    value={option}
                    checked={formData.riskTolerance === option}
                    onChange={(e) => setFormData({...formData, riskTolerance: e.target.value})}
                    className="mr-2"
                  />
                  <span className="text-sm">{option}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Create Campaign
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
