
import React, { useState, useEffect } from 'react';
import { CollectionItem } from '../types';

interface ExhibitionOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  items: CollectionItem[];
}

const ExhibitionOverlay: React.FC<ExhibitionOverlayProps> = ({ isOpen, onClose, items }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  if (!isOpen) return null;

  const nextItem = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
      setIsAnimating(false);
    }, 600);
  };

  const prevItem = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
      setIsAnimating(false);
    }, 600);
  };

  const currentItem = items[activeIndex];

  return (
    <div className="fixed inset-0 z-[110] bg-velvet flex items-center justify-center overflow-hidden">
      {/* Dynamic Background Texture */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/black-linen.png')]"></div>
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-black/80 via-transparent to-black/80"></div>

      {/* Close Button */}
      <button 
        onClick={onClose}
        className="absolute top-12 right-12 text-white/50 hover:text-gold transition-all duration-500 z-[120] group"
      >
        <span className="text-[10px] uppercase tracking-[0.5em] mr-4 opacity-0 group-hover:opacity-100 transition-opacity">Thoát triển lãm</span>
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 inline-block group-hover:rotate-90 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {/* Main Exhibition Stage */}
      <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center justify-between gap-20 relative z-10">
        
        {/* Left: Metadata & Story */}
        <div className={`lg:w-1/3 order-2 lg:order-1 transition-all duration-1000 ${isAnimating ? 'opacity-0 -translate-x-10' : 'opacity-100 translate-x-0'}`}>
          <div className="space-y-10">
            <div>
              <span className="text-gold italic serif text-lg block mb-4 tracking-[0.4em] uppercase">{currentItem.category}</span>
              <h2 className="serif text-5xl md:text-7xl text-white mb-8 leading-tight">{currentItem.title}</h2>
              <div className="w-24 h-[1px] bg-gold/50"></div>
            </div>
            
            <p className="text-white/60 text-lg font-light leading-relaxed italic max-w-md">
              "{currentItem.description}"
            </p>

            <div className="pt-10 grid grid-cols-2 gap-8 border-t border-white/10">
              <div>
                <p className="text-gold text-[9px] uppercase tracking-[0.3em] font-bold mb-2">Chế tác</p>
                <p className="text-white/80 text-sm italic font-light">120 Giờ thêu tay</p>
              </div>
              <div>
                <p className="text-gold text-[9px] uppercase tracking-[0.3em] font-bold mb-2">Chất liệu</p>
                <p className="text-white/80 text-sm italic font-light">Lụa Tơ Tằm Bảo Lộc</p>
              </div>
            </div>
          </div>
        </div>

        {/* Center: The Masterpiece */}
        <div className={`lg:w-1/2 order-1 lg:order-2 relative group transition-all duration-1000 ${isAnimating ? 'opacity-0 scale-95 blur-sm' : 'opacity-100 scale-100 blur-0'}`}>
          <div className="aspect-[3/4] relative overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.5)] border border-white/5">
            <img 
              src={currentItem.imageUrl} 
              alt={currentItem.title} 
              className="w-full h-full object-cover animate-[subtleZoom_20s_infinite]"
            />
            {/* Spotlighting effect */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20 pointer-events-none"></div>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 border-r-2 border-t-2 border-gold/20 -z-10 group-hover:-top-5 group-hover:-right-5 transition-all duration-1000"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 border-l-2 border-b-2 border-gold/20 -z-10 group-hover:-bottom-5 group-hover:-left-5 transition-all duration-1000"></div>
        </div>

      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex items-center gap-12 z-[120]">
        <button onClick={prevItem} className="text-white/30 hover:text-gold transition-colors flex items-center gap-4 group">
          <div className="w-10 h-[1px] bg-current group-hover:w-20 transition-all"></div>
          <span className="text-[10px] uppercase tracking-[0.5em] font-bold">Lùi lại</span>
        </button>
        
        <div className="flex items-center gap-4">
          {items.map((_, idx) => (
            <div 
              key={idx} 
              className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${activeIndex === idx ? 'bg-gold scale-150' : 'bg-white/20'}`}
            ></div>
          ))}
        </div>

        <button onClick={nextItem} className="text-white/30 hover:text-gold transition-colors flex items-center gap-4 group">
          <span className="text-[10px] uppercase tracking-[0.5em] font-bold">Tiếp theo</span>
          <div className="w-10 h-[1px] bg-current group-hover:w-20 transition-all"></div>
        </button>
      </div>

      {/* Counter */}
      <div className="absolute bottom-16 left-16 serif italic text-white/10 text-9xl pointer-events-none select-none">
        0{activeIndex + 1}
      </div>

      <style>{`
        @keyframes subtleZoom {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
      `}</style>
    </div>
  );
};

export default ExhibitionOverlay;
