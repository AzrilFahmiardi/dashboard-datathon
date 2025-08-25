'use client';
import Sidebar from '../../../components/Sidebar';
import InfluencerDashboard from '../../../components/InfluencerDashboard';

export default function InfluencerDashboardPage() {
  return (
    <div className="flex h-screen bg-gray-50 font-sans">
      {/* Sidebar */}
      <Sidebar userType="influencer" />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Dashboard Content */}
        <div className="flex-1 overflow-auto">
          <InfluencerDashboard />
        </div>
      </div>
    </div>
  );
}
