import React from 'react';
import { Page } from '../types';
import { AlertTriangle, CheckCircle } from 'lucide-react';

interface ReportProps {
  onBack: () => void;
}

const Report: React.FC<ReportProps> = ({ onBack }) => {
  return (
    <div className="p-4 space-y-4 pb-24">
      {/* Score Dashboard */}
      <div className="bg-white rounded-2xl p-6 shadow-sm text-center relative overflow-hidden border border-gray-100">
        <div className="absolute top-0 left-0 w-full h-1.5 bg-blue-500"></div>
        <p className="text-gray-500 text-sm mb-2">综合步态评分</p>
        <h1 className="text-6xl font-bold text-blue-600 mb-2 tracking-tighter">85</h1>
        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium">
          状态：优秀
        </span>
      </div>

      {/* Grid Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <p className="text-gray-400 text-xs">步频 (步/分)</p>
          <p className="text-xl font-bold text-gray-800 mt-1">
            112 <span className="text-xs font-normal text-green-500 ml-1">↑ 正常</span>
          </p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <p className="text-gray-400 text-xs">平均步幅 (cm)</p>
          <p className="text-xl font-bold text-gray-800 mt-1">
            62 <span className="text-xs font-normal text-yellow-500 ml-1">↓ 偏小</span>
          </p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <p className="text-gray-400 text-xs">双脚支撑期</p>
          <p className="text-xl font-bold text-gray-800 mt-1">
            22% <span className="text-xs font-normal text-gray-400 ml-1">标准</span>
          </p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <p className="text-gray-400 text-xs">对称性偏差</p>
          <p className="text-xl font-bold text-gray-800 mt-1">
            3.5% <span className="text-xs font-normal text-green-500 ml-1">良好</span>
          </p>
        </div>
      </div>

      {/* Diagnosis */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <h3 className="font-bold text-gray-700 mb-4 border-l-4 border-blue-500 pl-3">
          AI 诊断建议
        </h3>
        <ul className="space-y-4">
          <li className="flex items-start gap-3">
            <AlertTriangle className="text-yellow-500 mt-0.5 flex-shrink-0" size={18} />
            <p className="text-sm text-gray-600 leading-relaxed">
              检测到<span className="font-bold text-gray-800">左腿抬起高度略低</span>，
              可能存在轻微的拖步现象。建议加强髋关节灵活性训练。
            </p>
          </li>
          <li className="flex items-start gap-3">
            <CheckCircle className="text-green-500 mt-0.5 flex-shrink-0" size={18} />
            <p className="text-sm text-gray-600 leading-relaxed">
              上身姿态保持良好，摆臂幅度对称，行走时重心稳定。
            </p>
          </li>
        </ul>
      </div>

      <button
        onClick={onBack}
        className="w-full border border-gray-300 text-gray-600 py-3 rounded-xl mt-4 hover:bg-gray-50 transition"
      >
        返回首页
      </button>
    </div>
  );
};

export default Report;