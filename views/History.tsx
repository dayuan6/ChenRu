import React from 'react';
import { ChevronRight } from 'lucide-react';

const History: React.FC = () => {
  const historyItems = [
    { score: 85, date: '刚刚', time: '录制时长 00:15', color: 'blue', opacity: 'opacity-100' },
    { score: 82, date: '2025年10月28日', time: '下午 14:30', color: 'blue', opacity: 'opacity-80' },
    { score: 76, date: '2025年10月15日', time: '上午 09:15', color: 'yellow', opacity: 'opacity-60' },
  ];

  return (
    <div className="p-4 pb-24">
      <div className="space-y-4">
        {historyItems.map((item, index) => {
            const scoreColor = item.color === 'blue' ? 'text-blue-600 bg-blue-100' : 'text-yellow-600 bg-yellow-50';
            
            return (
                <div key={index} className={`bg-white p-4 rounded-xl shadow-sm flex items-center justify-between border border-gray-100 ${item.opacity}`}>
                    <div className="flex items-center gap-4">
                    <div className={`${scoreColor} w-12 h-12 rounded-lg flex items-center justify-center font-bold text-lg`}>
                        {item.score}
                    </div>
                    <div>
                        <p className="font-bold text-gray-800 text-sm">{item.date}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{item.time}</p>
                    </div>
                    </div>
                    <button className="text-gray-300 hover:text-blue-500">
                        <ChevronRight size={20} />
                    </button>
                </div>
            )
        })}
      </div>
    </div>
  );
};

export default History;