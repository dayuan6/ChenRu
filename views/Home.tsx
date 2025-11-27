import React from 'react';
import { ArrowRight, CheckCircle, TrendingUp } from 'lucide-react';
import { Page } from '../types';

interface HomeProps {
  onNavigate: (page: Page) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="p-4 space-y-6 animate-fade-in">
      {/* Recent Report Card */}
      <div className="bg-white border border-gray-100 rounded-2xl shadow-lg p-5">
        <h3 className="text-gray-700 font-semibold mb-4">您最近的步态分析报告</h3>
        <p className="text-xs text-gray-400 mb-6">分析日期: 2025年10月28日</p>

        <div className="space-y-4 mb-6">
          <div className="flex justify-between items-center border-b border-gray-50 pb-2">
            <span className="text-gray-600 text-sm">整体步态评分</span>
            <span className="text-blue-600 font-bold text-xl">
              82 <span className="text-sm text-gray-400 font-normal">/ 100</span>
            </span>
          </div>
          <div className="flex justify-between items-center border-b border-gray-50 pb-2">
            <span className="text-gray-600 text-sm">平衡性</span>
            <span className="text-green-500 font-medium text-sm">稳定</span>
          </div>
          <div className="flex justify-between items-center pb-2">
            <span className="text-gray-600 text-sm">步频</span>
            <span className="text-blue-500 font-medium text-sm">略有改善</span>
          </div>
        </div>

        <button
          onClick={() => onNavigate('report')}
          className="w-full bg-blue-500 text-white py-3 rounded-xl font-medium hover:bg-blue-600 transition flex items-center justify-center gap-2"
        >
          查看完整报告 <ArrowRight size={16} />
        </button>
      </div>

      {/* Achievements */}
      <div>
        <h4 className="text-gray-500 text-sm font-bold mb-3">最新成就</h4>
        <div className="flex gap-3">
          <span className="bg-green-100 text-green-700 px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1">
            <CheckCircle size={12} /> 平衡性改善
          </span>
          <span className="bg-blue-100 text-blue-700 px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1">
            <TrendingUp size={12} /> 步频稳定
          </span>
        </div>
      </div>

      {/* Next Step */}
      <div className="pb-20">
        <h4 className="text-gray-500 text-sm font-bold mb-3">下一步</h4>
        <p className="text-xs text-gray-400 mb-3">录制新的行走视频以更新您的步态报告</p>
        <button
          onClick={() => onNavigate('record')}
          className="w-full bg-white border border-blue-400 text-blue-500 py-3 rounded-xl font-medium hover:bg-blue-50 transition"
        >
          录制新步态视频
        </button>
      </div>
    </div>
  );
};

export default Home;