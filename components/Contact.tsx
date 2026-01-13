
import React, { useEffect, useRef, useState } from 'react';

interface ContactProps {
  onOpenConsultation: () => void;
}

const Contact: React.FC<ContactProps> = ({ onOpenConsultation }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        } else {
          setIsVisible(false);
        }
      });
    }, { threshold: 0.2 });

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="py-48 bg-white relative overflow-hidden">
      {/* Decorative Silk Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <pattern id="silkPattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
            <path d="M0 50 Q 25 25, 50 50 T 100 50" fill="none" stroke="#C5A059" strokeWidth="0.5" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#silkPattern)" />
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          
          {/* Left: Artistic Information */}
          <div className={`transition-all duration-[1.5s] ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
            <span className="text-gold italic serif text-xl mb-6 block tracking-[0.5em] uppercase">Connect With Us</span>
            <h2 className="serif text-5xl md:text-7xl text-velvet mb-12 leading-tight">Khởi Đầu Một <br /> Tuyệt Tác</h2>
            
            <div className="space-y-12 mb-16">
              <div className="flex items-start gap-8 group">
                <div className="w-12 h-12 flex-shrink-0 border border-gold/30 rounded-full flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-white transition-all duration-500">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.4em] text-gold font-bold mb-3">Boutique Flagship</h4>
                  <p className="text-gray-500 text-lg font-light leading-relaxed">
                    123 Nam Kỳ Khởi Nghĩa, Quận 1, <br />Thành phố Hồ Chí Minh, Việt Nam
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-8 group">
                <div className="w-12 h-12 flex-shrink-0 border border-gold/30 rounded-full flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-white transition-all duration-500">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.4em] text-gold font-bold mb-3">Concierge Hotline</h4>
                  <p className="text-gray-500 text-lg font-light leading-relaxed">
                    +84 (0) 90 123 4567 <br />
                    concierge@diemle.vn
                  </p>
                </div>
              </div>
            </div>

            <button 
              onClick={onOpenConsultation}
              className="group relative px-12 py-5 bg-velvet text-white uppercase tracking-[0.4em] text-[10px] font-bold overflow-hidden transition-all duration-500 hover:shadow-[0_20px_50px_rgba(114,9,23,0.3)]"
            >
              <span className="relative z-10">Đặt lịch hẹn tư vấn</span>
              <div className="absolute inset-0 bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
            </button>
          </div>

          {/* Right: Map/Visual Side */}
          <div className={`relative transition-all duration-[2s] delay-300 transform ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
            <div className="aspect-square relative group">
              {/* Artistic Boutique Photo */}
              <div className="absolute inset-0 bg-gray-100 overflow-hidden border border-gold/10">
                <img 
                  src="https://dingdangvietnam.com/cdn/shop/files/LEK8857_608bfcbb-f393-4a7b-bdc9-19173e8c1df4.jpg?v=1735533141&width=533" 
                  alt="Diem Le Boutique Space" 
                  className="w-full h-full object-cover transition-transform duration-[4s] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-velvet/10 group-hover:opacity-0 transition-opacity duration-1000"></div>
              </div>

              {/* Floating Address Card */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 bg-white/95 backdrop-blur-md p-10 shadow-2xl border border-gold/20 text-center transform group-hover:scale-105 transition-transform duration-700">
                <h5 className="serif text-2xl text-velvet mb-4">Flagship Boutique</h5>
                <div className="w-12 h-[1px] bg-gold mx-auto mb-6"></div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-gray-400 font-bold mb-4">Giờ đón khách</p>
                <p className="text-gray-600 text-sm font-light italic">
                  Thứ 2 - Chủ Nhật <br />
                  09:00 AM - 09:00 PM
                </p>
              </div>

              {/* Decorative Frame */}
              <div className="absolute -top-6 -right-6 w-32 h-32 border-r border-t border-gold/30"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 border-l border-b border-gold/30"></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
