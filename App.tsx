import React, { useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import BottomNav from './components/BottomNav';
import Home from './views/Home';
import Record from './views/Record';
import Report from './views/Report';
import History from './views/History';
import { Page } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const navigateTo = (page: Page) => {
    window.scrollTo(0, 0);
    setCurrentPage(page);
  };

  const getPageTitle = () => {
    switch (currentPage) {
      case 'record': return '录制新步态视频';
      case 'report': return '完整步态分析报告';
      case 'history': return '历史报告';
      default: return '';
    }
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={navigateTo} />;
      case 'record':
        return <Record onAnalysisComplete={() => navigateTo('report')} />;
      case 'report':
        return <Report onBack={() => navigateTo('home')} />;
      case 'history':
        return <History />;
      default:
        return <Home onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen font-sans">
      <div className="app-container max-w-[480px] mx-auto bg-white min-h-screen relative shadow-2xl">
        
        {/* Header */}
        <header className="bg-blue-500 text-white p-4 sticky top-0 z-40 shadow-md">
          <div className="flex items-center justify-between h-8">
            {currentPage === 'home' ? (
              <div className="flex items-center gap-2">
                <span className="text-lg font-medium">您好，李女士 👋</span>
              </div>
            ) : (
              <div className="flex items-center w-full relative">
                <button 
                  onClick={() => navigateTo('home')} 
                  className="absolute left-0 p-1 hover:bg-blue-600 rounded-full transition"
                >
                  <ChevronLeft size={24} />
                </button>
                <span className="text-lg font-medium mx-auto">{getPageTitle()}</span>
              </div>
            )}
          </div>
        </header>

        {/* Main Content */}
        <main>
            {renderContent()}
        </main>

        {/* Bottom Navigation */}
        <BottomNav 
          currentPage={currentPage} 
          onNavigate={navigateTo} 
        />
      </div>
    </div>
  );
};

export default App;