
import React from 'react';
import { OutfitRecommendation } from '../types';

interface RecommendationListProps {
  recommendations: OutfitRecommendation[];
  loading: boolean;
}

const RecommendationList: React.FC<RecommendationListProps> = ({ recommendations, loading }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map(i => (
          <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 animate-pulse">
            <div className="h-4 w-3/4 bg-gray-200 rounded mb-4"></div>
            <div className="h-3 w-1/2 bg-gray-200 rounded mb-8"></div>
            <div className="space-y-3">
              <div className="h-3 w-full bg-gray-100 rounded"></div>
              <div className="h-3 w-full bg-gray-100 rounded"></div>
              <div className="h-3 w-5/6 bg-gray-100 rounded"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {recommendations.map((rec, i) => (
        <div 
          key={i} 
          className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 flex flex-col"
        >
          <div className="aspect-[4/5] overflow-hidden bg-gray-100 relative">
            <img 
              src={`https://picsum.photos/seed/${rec.title}/600/800`} 
              alt={rec.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
            />
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
              {rec.occasion}
            </div>
          </div>
          <div className="p-6 flex-grow flex flex-col">
            <h3 className="text-2xl font-semibold mb-2">{rec.title}</h3>
            <p className="text-gray-500 text-sm mb-4 line-clamp-3">{rec.description}</p>
            
            <div className="mb-4">
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Key Items</h4>
              <div className="flex flex-wrap gap-2">
                {rec.items.map((item, j) => (
                  <span key={j} className="text-[11px] bg-gray-50 text-gray-600 px-2 py-1 rounded border border-gray-100">{item}</span>
                ))}
              </div>
            </div>

            <div className="mt-auto">
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Styling Note</h4>
              <ul className="text-xs text-gray-600 space-y-1">
                {rec.stylingTips.slice(0, 2).map((tip, k) => (
                  <li key={k} className="flex items-start gap-1">
                    <span className="text-black">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RecommendationList;
