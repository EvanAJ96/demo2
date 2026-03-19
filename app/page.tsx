'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import MainHeader from '@/components/MainHeader';
import Step1 from '@/components/Step1';
import Step2 from '@/components/Step2';

function DiagnosisContent() {
  return (
    <div className="max-w-4xl mx-auto">
      <Step1 />
      <Step2 />
    </div>
  );
}

function EmptyContent() {
  return <div></div>;
}

export default function Home() {
  const [activeTab, setActiveTab] = useState('diagnosis');

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'diagnosis':
        return <DiagnosisContent />;
      case 'qa':
        return <EmptyContent />;
      case 'user':
        return <EmptyContent />;
      case 'reviews':
        return <EmptyContent />;
      case 'history':
        return <EmptyContent />;
      case 'career':
        return <EmptyContent />;
      default:
        return <DiagnosisContent />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <MainHeader activeTab={activeTab} onTabChange={handleTabChange} />
        <main className="flex-1 overflow-y-auto bg-gray-50 p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
