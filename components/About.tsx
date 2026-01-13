
import React, { useEffect, useRef, useState } from 'react';

interface AboutProps {
  onOpenExhibition: () => void;
}

const About: React.FC<AboutProps> = ({ onOpenExhibition }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          entry.target.classList.add('active');
        } else {
          setIsVisible(false);
          entry.target.classList.remove('active');
        }
      });
    }, { threshold: 0.15 });

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-56 bg-[#FFFBFA] overflow-hidden relative">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-white to-transparent opacity-60"></div>
      <div className="absolute -left-32 top-1/2 -translate-y-1/2 text-[300px] serif italic text-gold/5 pointer-events-none select-none -rotate-90 origin-center tracking-tighter">
        Heritage
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header with Reveal Animation */}
        <div className={`max-w-4xl mx-auto text-center mb-40 transition-all duration-[1.5s] transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
          <span className="text-gold italic serif text-xl mb-6 block tracking-[0.6em] uppercase font-medium">Di sản Diễm Lệ</span>
          <h2 className="serif text-6xl md:text-8xl text-velvet mb-12 leading-tight">Hồn Việt Trong <br /> Từng Tà Áo</h2>
          <div className={`w-32 h-[1px] bg-gold mx-auto transition-all duration-[2s] delay-500 ${isVisible ? 'scale-x-150 opacity-50' : 'scale-x-0 opacity-0'}`}></div>
        </div>

        {/* The Narrative Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          
          {/* Left Column: The Visual Poetry */}
          <div className={`lg:col-span-5 relative transition-all duration-[2s] delay-300 transform ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
            <div className="relative z-10 group">
              <div className="overflow-hidden aspect-[4/5] bg-gray-100 border border-gold/10">
                <img 
                  src="https://dingdangvietnam.com/cdn/shop/files/DSC_3444copy.jpg?v=1756964351&width=533" 
                  alt="Tuyệt tác Áo dài Diễm Lệ" 
                  className="w-full h-full object-cover grayscale transition-all duration-[3s] group-hover:grayscale-0 group-hover:scale-105"
                />
              </div>
              
              {/* Floating Artistic Labels */}
              <div className="absolute -bottom-10 -right-10 bg-velvet p-8 text-white hidden md:block shadow-2xl">
                <span className="serif italic text-2xl text-gold block mb-2">Since 1992</span>
                <p className="text-[9px] uppercase tracking-[0.4em] font-bold text-white/60">Gìn giữ nét tinh hoa</p>
              </div>

              {/* Decorative Golden Frames */}
              <div className="absolute -top-6 -left-6 w-full h-full border border-gold/20 -z-10 group-hover:top-0 group-hover:left-0 transition-all duration-700"></div>
            </div>
          </div>

          {/* Right Column: The Storytelling */}
          <div className="lg:col-span-7 lg:pl-12 space-y-20">
            <div className={`transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h4 className="serif text-4xl text-velvet mb-8 italic flex items-center">
                <span className="w-16 h-[1px] bg-gold/40 mr-6"></span>
                Khởi nguồn từ Tâm niệm
              </h4>
              <p className="text-gray-500 text-xl font-light leading-relaxed mb-6">
                Mọi tuyệt tác đều bắt đầu bằng một hơi thở nhỏ. Diễm Lệ được sinh ra từ khát khao định nghĩa lại vẻ đẹp Áo Dài - không chỉ là trang phục truyền thống, mà là một tác phẩm nghệ thuật sống động.
              </p>
              <p className="text-gray-400 text-lg font-light leading-relaxed italic">
                "Chúng tôi đi tìm những sợi tơ tằm nguyên bản, những thợ thêu tay già cuối cùng của làng nghề để dệt nên những giấc mơ Việt."
              </p>
            </div>

            <div className={`transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h4 className="serif text-4xl text-velvet mb-8 italic flex items-center">
                <span className="w-16 h-[1px] bg-gold/40 mr-6"></span>
                Triết lý "Diễm & Lệ"
              </h4>
              <p className="text-gray-500 text-xl font-light leading-relaxed">
                Diễm là lộng lẫy, Lệ là kiêu sa. Sự kết hợp giữa hai tính từ này tạo nên một bản thể hoàn hảo của người phụ nữ Việt đương đại: Mạnh mẽ bên trong nhưng mềm mại, uyển chuyển bên ngoài.
              </p>
            </div>

            {/* Founder's Signature Section */}
            <div className={`pt-12 border-t border-gold/10 flex items-center gap-10 transition-all duration-1000 delay-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
              <div className="relative">
                <div className="w-28 h-28 rounded-full border border-gold/30 p-1.5 overflow-hidden group">
                  <img 
                    src="https://dingdangvietnam.com/cdn/shop/files/482347150_1075656027937939_563475008359361059_n.jpg?v=1743656073&width=533" 
                    alt="Giám đốc sáng tạo Minh Diễm" 
                    className="w-full h-full object-cover rounded-full grayscale group-hover:grayscale-0 transition-all duration-700"
                  />
                </div>
                <div className="absolute -bottom-2 -right-2 bg-gold text-white p-2 rounded-full shadow-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                  </svg>
                </div>
              </div>
              <div>
                <p className="serif text-3xl text-velvet font-bold tracking-tight">Minh Diễm</p>
                <p className="text-[10px] uppercase tracking-[0.5em] text-gold font-bold mt-2">Founder & Creative Director</p>
                <div className="mt-4 serif italic text-gray-400 text-sm italic">
                  "Với tôi, mỗi tà áo là một di sản sống."
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Large Cinematic Quote */}
        <div className={`mt-56 bg-velvet py-32 px-10 text-center relative overflow-hidden transition-all duration-[2s] delay-500 transform ${isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-linen.png')] opacity-20"></div>
          
          {/* Floating Gold Petals (Visual touch) */}
          <div className="absolute top-10 left-10 w-4 h-4 bg-gold/20 rounded-full blur-md animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-6 h-6 bg-gold/10 rounded-full blur-lg animate-pulse delay-700"></div>

          <div className="relative z-10 max-w-4xl mx-auto">
            <h3 className="text-gold serif italic text-4xl md:text-6xl leading-[1.3] mb-12">
              "Diễm cho vẻ lộng lẫy, Lệ cho nét kiêu sa. Tại Diễm Lệ, chúng tôi đánh thức cả hai bản ngã."
            </h3>
            <button 
              onClick={onOpenExhibition}
              className="inline-block group text-white text-[11px] uppercase tracking-[0.6em] font-bold relative overflow-hidden pb-4 focus:outline-none"
            >
              Thưởng lãm Tuyệt Tác
              <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white/20"></div>
              <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold group-hover:w-full transition-all duration-700"></div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
