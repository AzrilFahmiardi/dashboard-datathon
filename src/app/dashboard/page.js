'use client';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Sidebar from '../../components/Sidebar';
import BrandDashboard from '../../components/BrandDashboard';
import InfluencerDashboard from '../../components/InfluencerDashboard';
import CampaignForm from '../../components/CampaignForm';

export default function Dashboard() {
  const [userType, setUserType] = useState('brand');
  const [showCampaignForm, setShowCampaignForm] = useState(false);
  const [campaignData, setCampaignData] = useState(null);
  const searchParams = useSearchParams();

  useEffect(() => {
    const userTypeParam = searchParams.get('userType');
    if (userTypeParam) {
      // Redirect to specific dashboard based on user type
      if (userTypeParam === 'brand') {
        window.location.href = '/dashboard/brand';
      } else if (userTypeParam === 'influencer') {
        window.location.href = '/dashboard/influencer';
      }
    } else {
      // If no userType specified, redirect to login
      window.location.href = '/';
    }
  }, [searchParams]);

  // Sample data berdasarkan sample_json_brief
  const sampleCampaignData = {
    brief_id: "BRIEF_001",
    brand_name: "Avoskin",
    industry: "Skincare & Beauty",
    product_name: "GlowSkin Vitamin C Serum",
    overview: "Premium vitamin C serum untuk mencerahkan dan melindungi kulit dari radikal bebas",
    usp: "Formula 20% Vitamin C dengan teknologi nano-encapsulation untuk penetrasi optimal",
    marketing_objective: ["Cognitive", "Affective"],
    target_goals: ["Awareness", "Brand Perception", "Product Education"],
    timing_campaign: "2025-02-15",
    audience_preference: {
      countries: ["Indonesia", "Malaysia", "Singapore"],
      cities: ["Jakarta", "Surabaya", "Bandung", "Kuala Lumpur"],
      age_range: ["18-24", "25-34"],
      gender: ["Female"]
    },
    influencer_persona: "Beauty enthusiast, skincare expert, authentic product reviewer dengan focus pada natural skincare dan anti-aging",
    total_influencer: 2,
    niche: ["Beauty", "Lifestyle"],
    location_prior: ["Indonesia", "Malaysia"],
    esg_allignment: ["Cruelty-free", "sustainable packaging"],
    budget: 50000000,
    output: {
      content_types: ["Reels", "Feeds"],
      deliverables: 6
    },
    risk_tolerance: "Medium"
  };

  const handleUserTypeChange = (type) => {
    // Remove this functionality - users can't change type after login
    // setUserType(type);
  };

  const handleCreateCampaign = () => {
    setShowCampaignForm(true);
  };

  const handleLoadSampleData = () => {
    setCampaignData(sampleCampaignData);
  };

  const handleCampaignSubmit = (data) => {
    setCampaignData(data);
    setShowCampaignForm(false);
  };

  const handleCloseCampaignForm = () => {
    setShowCampaignForm(false);
  };

  return (
    <div className="flex h-screen bg-gray-50 font-sans">
      {/* Sidebar */}
      <Sidebar userType={userType} />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Demo Data Loader */}
        {!campaignData && userType === 'brand' && (
          <div className="bg-blue-50 border-b border-blue-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-800">
                  <span className="font-medium">Demo Mode:</span> Load sample campaign data to explore the dashboard
                </p>
              </div>
              <button
                onClick={handleLoadSampleData}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
              >
                Load Sample Data
              </button>
            </div>
          </div>
        )}

        {/* Dashboard Content */}
        <div className="flex-1 overflow-auto">
          {userType === 'brand' ? (
            <BrandDashboard 
              onCreateCampaign={handleCreateCampaign}
              campaignData={campaignData}
            />
          ) : (
            <InfluencerDashboard />
          )}
        </div>
      </div>

      {/* Campaign Form Modal */}
      {showCampaignForm && (
        <CampaignForm
          onSubmit={handleCampaignSubmit}
          onClose={handleCloseCampaignForm}
        />
      )}
    </div>
  );
}
