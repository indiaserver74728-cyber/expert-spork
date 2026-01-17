
import React, { useState, useEffect } from 'react';
import { Match, PromoSlide, TournamentCategoryConfig } from '../types';
import { Bell, Trophy, Zap, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';

interface HomeDashboardProps {
  onCategorySelect: (categoryId: string) => void;
  announcement?: string;
  joinedMatches: Match[];
  onMatchSelect: (match: Match) => void;
  promoSlides: PromoSlide[];
  categories: TournamentCategoryConfig[];
  sliderSpeed?: number;
}

const HomeDashboard: React.FC<HomeDashboardProps> = ({ onCategorySelect, announcement, joinedMatches, onMatchSelect, promoSlides, categories, sliderSpeed }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (promoSlides.length === 0) return;
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % promoSlides.length);
    }, sliderSpeed || 4000);
    return () => clearInterval(interval);
  }, [promoSlides, sliderSpeed]);

  const nextSlide = () => setCurrentSlide(prev => (prev + 1) % promoSlides.length);
  const prevSlide = () => setCurrentSlide(prev => (prev - 1 + promoSlides.length) % promoSlides.length);

  return (
    <div className="p-4 space-y-6">
      {/* Announcement Card */}
      <div className="bg-white rounded-2xl p-5 text-black relative overflow-hidden shadow-xl">
        <div className="absolute top-4 left-4 text-[var(--primary)]">
          <Bell size={24} />
        </div>
        <div className="ml-10 space-y-1 font-bold text-sm uppercase leading-tight">
          {announcement ? (
            <p className="text-gray-800">{announcement}</p>
          ) : (
            <>
              <p>🔥 WELCOME TO SJ BATTLE</p>
              <p>🏆 DAILY AND WEEKLY MATCHES</p>
              <p>💎 DIAMONDS & CASH PRIZES</p>
            </>
          )}
        </div>
      </div>

      {/* Joined Matches Section */}
      {joinedMatches.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-xs font-black uppercase text-[var(--primary)] flex items-center gap-2 tracking-widest px-1">
            <Trophy size={14} /> My Active Battles
          </h3>
          <div className="flex gap-4 overflow-x-auto pb-4 custom-scroll snap-x">
            {joinedMatches.map(match => (
              <button 
                key={match.id}
                onClick={() => onMatchSelect(match)}
                className="flex-shrink-0 w-64 glass rounded-3xl p-4 snap-center border-l-4 border-[var(--primary)] space-y-3 active:scale-95 transition-all"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-sm font-black text-white uppercase truncate w-32">{match.title}</h4>
                    <p className="text-[9px] text-gray-500 font-bold uppercase">{match.mapName}</p>
                  </div>
                  <div className="bg-green-500/10 text-green-500 text-[8px] font-black px-2 py-1 rounded-md uppercase">Registered</div>
                </div>
                <div className="flex items-center gap-4 pt-2 border-t border-white/5">
                   <div className="flex items-center gap-1 text-[9px] font-bold text-gray-400">
                      <Calendar size={10} /> {match.startTime.split('T')[0]}
                   </div>
                   {match.roomId && (
                     <div className="animate-pulse flex items-center gap-1 text-[9px] font-black text-[var(--primary)] uppercase">
                        <Zap size={10} fill="currentColor" /> ID Published
                     </div>
                   )}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Featured Banner Promotion Slider */}
      <div className="relative rounded-3xl overflow-hidden aspect-[2/1] bg-gray-900 group shadow-2xl">
        {promoSlides.map((slide, index) => (
          <a 
            key={slide.id} 
            href={slide.linkUrl} 
            className={`absolute inset-0 transition-all duration-700 ease-in-out transform ${index === currentSlide ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-110 z-0'}`}
          >
            <img 
              src={slide.imageUrl} 
              alt={slide.title} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-5">
              <h2 className="text-2xl font-black text-white uppercase leading-none">{slide.title}</h2>
            </div>
          </a>
        ))}
        
        {/* Slider Controls */}
        <button onClick={prevSlide} className="absolute left-2 top-1/2 -translate-y-1/2 z-20 p-2 glass rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
          <ChevronLeft size={16} />
        </button>
        <button onClick={nextSlide} className="absolute right-2 top-1/2 -translate-y-1/2 z-20 p-2 glass rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
          <ChevronRight size={16} />
        </button>
        
        {/* Indicators */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
          {promoSlides.map((_, i) => (
            <div key={i} className={`h-1 rounded-full transition-all duration-300 ${i === currentSlide ? 'w-4 bg-[var(--primary)]' : 'w-1 bg-white/30'}`} />
          ))}
        </div>
      </div>

      {/* Categories Grid */}
      <div className="space-y-3">
        <h3 className="text-xs font-black uppercase text-gray-500 tracking-widest px-1">Tournament Categories</h3>
        <div className="grid grid-cols-3 gap-3">
          {categories.map((cat) => (
            <button 
              key={cat.id}
              onClick={() => onCategorySelect(cat.id)}
              className="relative rounded-2xl overflow-hidden aspect-square group active:scale-95 transition-all shadow-lg border border-gray-900 hover:border-[var(--primary)]/50"
            >
              <img src={cat.imageUrl} alt={cat.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-2">
                <span className="text-[9px] font-black uppercase leading-tight text-white tracking-tighter">{cat.name}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomeDashboard;
