
import React, { useEffect, useRef, useState } from 'react';
import { CollectionItem } from '../types';

interface CollectionProps {
  onOpenExhibition: () => void;
  items: CollectionItem[];
}

const Collection: React.FC<CollectionProps> = ({ onOpenExhibition, items }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isSectionActive, setIsSectionActive] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsSectionActive(true);
          entry.target.classList.add('active');
          const itemElements = entry.target.querySelectorAll('.reveal-item');
          itemElements.forEach(item => item.classList.add('active'));
        } else {
          setIsSectionActive(false);
          entry.target.classList.remove('active');
          const itemElements = entry.target.querySelectorAll('.reveal-item');
          itemElements.forEach(item => item.classList.remove('active'));
        }
      });
    }, { threshold: 0.1 });

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    
    return () => observer.disconnect();
  }, []);

  return (
    <section id="collection" ref={sectionRef} className="py-48 bg-[#FFFBFA] overflow-hidden">
      <div className="container mx-auto px-6">
        <div className={`text-center mb-32 transition-all duration-1000 transform ${isSectionActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-gold italic serif text-xl mb-4 block tracking-[0.5em] uppercase">The Collection</span>
          <h2 className="serif text-5xl md:text-8xl text-velvet mb-10">Tuyệt Tác Diễm Lệ</h2>
          <div className={`w-24 h-[1px] bg-gold mx-auto transition-all duration-[1.5s] delay-500 ${isSectionActive ? 'opacity-40 w-32' : 'opacity-0 w-0'}`}></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 lg:gap-x-16 gap-y-24">
          {items.map((item, index) => (
            <div 
              key={item.id} 
              onClick={onOpenExhibition}
              className={`reveal-item flex flex-col group cursor-pointer transition-all duration-1000 transform ${isSectionActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}
              style={{ transitionDelay: `${index * 200 + 300}ms` }}
            >
              <div className="relative overflow-hidden aspect-[3/4] mb-10 bg-gray-50 shadow-sm transition-all duration-700 group-hover:shadow-2xl border border-gold/10">
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-[2.5s] ease-out group-hover:scale-110"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://placehold.co/600x800/720917/C5A059?text=${encodeURIComponent(item.title)}`;
                  }}
                />
                
                {/* Lớp phủ nhung khi hover */}
                <div className="absolute inset-0 bg-velvet/40 opacity-0 group-hover:opacity-100 transition-opacity duration-700 backdrop-blur-[2px]"></div>
                
                {/* Thông tin xuất hiện từ dưới lên */}
                <div className="absolute inset-x-0 bottom-0 p-8 transform translate-y-full group-hover:translate-y-0 transition-transform duration-700 bg-gradient-to-t from-velvet/90 via-velvet/60 to-transparent">
                  <p className="text-white/95 text-sm font-light italic leading-relaxed mb-6">
                    {item.description}
                  </p>
                  <span className="text-gold text-[10px] font-bold uppercase tracking-[0.3em] flex items-center group/btn">
                    Thưởng lãm chi tiết
                    <div className="ml-3 w-8 h-[1px] bg-gold transition-all duration-500 group-hover/btn:w-16"></div>
                  </span>
                </div>

                {/* Decorative border corners */}
                <div className="absolute top-4 left-4 w-4 h-4 border-l border-t border-gold/40 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                <div className="absolute bottom-4 right-4 w-4 h-4 border-r border-b border-gold/40 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              </div>

              <div className="text-center px-4">
                <span className="text-[9px] uppercase tracking-[0.4em] text-gold font-bold mb-4 block opacity-60 group-hover:opacity-100 transition-opacity">{item.category}</span>
                <h4 className="serif text-3xl text-velvet mb-4 group-hover:text-gold transition-colors duration-500">{item.title}</h4>
                <div className="w-8 h-[1px] bg-gold/20 mx-auto group-hover:w-20 group-hover:bg-gold/50 transition-all duration-700"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Collection;
