import React from 'react';
import { Home, Video, History, User } from 'lucide-react';
import { Page } from '../types';

interface BottomNavProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ currentPage, onNavigate }) => {
  const navItems = [
    { page: 'home' as Page, label: '首页', icon: Home },
    { page: 'record' as Page, label: '录制', icon: Video },
    { page: 'history' as Page, label: '历史', icon: History },
    // 'my' is not a full page in this demo, just a placeholder
    { page: 'my' as any, label: '我的', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 w-full max-w-[480px] bg-white border-t border-gray-200 flex justify-around py-3 pb-5 z-50 left-0 right-0 mx-auto">
      {navItems.map((item) => {
        const isActive = currentPage === item.page;
        // If it's the 'my' placeholder, we just don't highlight it or we keep it inactive
        const isClickable = item.label !== '我的'; 

        return (
          <button
            key={item.label}
            onClick={() => isClickable && onNavigate(item.page)}
            className={`flex flex-col items-center gap-1 transition-colors duration-200 ${
              isActive ? 'text-blue-500' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <item.icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

export default BottomNav;