
import React, { useEffect, useRef, useState } from 'react';

interface HeroProps {
  onOpenExhibition: () => void;
  onOpenHeritage: () => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenExhibition, onOpenHeritage }) => {
  const heroRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        } else {
          setIsVisible(false);
        }
      },
      { threshold: 0.2 }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleExhibitionClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onOpenExhibition();
  };

  const handleHeritageClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onOpenHeritage();
  };

  return (
    <section 
      id="home" 
      ref={heroRef}
      className="relative h-screen flex items-center justify-center overflow-hidden bg-black"
    >
      <div 
        className="absolute inset-0 bg-cover bg-center animate-[kenburns_30s_ease-out_infinite]"
        style={{ backgroundImage: `url('https://dingdangvietnam.com/cdn/shop/files/DINGDANGT115115copy3.jpg?v=1762836423&width=990')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/90"></div>
      </div>

      <div className="relative z-10 text-center px-4 md:px-6">
        <div className="mb-10 overflow-hidden">
          <span className={`block text-gold serif italic text-sm md:text-xl tracking-[0.6em] uppercase transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
            The Essence of Vietnamese Soul
          </span>
        </div>
        
        <div className="relative mb-12">
          <h1 className={`text-white serif text-6xl md:text-[9rem] lg:text-[13rem] leading-none transition-all duration-[2s] delay-300 tracking-tighter ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
            DIỄM LỆ
          </h1>
          <div className={`mt-4 flex items-center justify-center gap-4 transition-all duration-1000 delay-[1.2s] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
             <div className="w-12 h-[1px] bg-gold/50"></div>
             <span className="text-gold serif italic text-2xl md:text-4xl tracking-widest font-light">Couture Áo Dài</span>
             <div className="w-12 h-[1px] bg-gold/50"></div>
          </div>
        </div>

        <p className={`text-white/60 max-w-2xl mx-auto text-sm md:text-lg font-light italic mb-16 leading-relaxed transition-all duration-1000 delay-[1.5s] px-4 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          "Khắc họa cốt cách phượng hoàng của người phụ nữ Việt đương đại qua nghệ thuật may đo di sản."
        </p>

        <div className={`flex flex-col sm:flex-row items-center justify-center gap-10 transition-all duration-1000 delay-1.8s ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <button 
            onClick={handleExhibitionClick}
            className="text-white text-[10px] font-bold uppercase tracking-[0.5em] group flex flex-col items-center focus:outline-none"
          >
            <span>Thưởng lãm Tuyệt Tác</span>
            <div className="w-0 h-[1px] bg-gold transition-all duration-500 group-hover:w-full mt-2"></div>
          </button>
          <div className="hidden sm:block w-[1px] h-10 bg-white/10"></div>
          <button 
            onClick={handleHeritageClick}
            className="text-white text-[10px] font-bold uppercase tracking-[0.5em] group flex flex-col items-center focus:outline-none"
          >
            <span>Khám phá Di Sản</span>
            <div className="w-0 h-[1px] bg-gold transition-all duration-500 group-hover:w-full mt-2"></div>
          </button>
        </div>
      </div>

      <div className={`absolute bottom-10 left-1/2 -translate-x-1/2 transition-opacity duration-1000 delay-[2.5s] ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <div className="h-24 w-[1px] bg-gradient-to-b from-transparent via-gold/40 to-gold relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-white animate-[scrollLine_3s_infinite]"></div>
        </div>
      </div>

      <style>{`
        @keyframes kenburns { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.1); } }
        @keyframes scrollLine { 0% { transform:translateY(-100%); } 100% { transform:translateY(200%); } }
      `}</style>
    </section>
  );
};

export default Hero;
