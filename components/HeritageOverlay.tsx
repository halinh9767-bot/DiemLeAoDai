
import React, { useEffect, useRef } from 'react';

interface HeritageOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const HeritageOverlay: React.FC<HeritageOverlayProps> = ({ isOpen, onClose }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  if (!isOpen) return null;

  const sections = [
    {
      year: "1992",
      title: "Khởi Nguồn Tâm Huyết",
      content: "Diễm Lệ bắt đầu từ một cửa tiệm may đo nhỏ ven sông, nơi những tà áo dài đầu tiên được ra đời bằng niềm đam mê mãnh liệt với trang phục dân tộc.",
      image: "https://images.unsplash.com/photo-1544731612-de7f96afe55f?q=80&w=2070&auto=format&fit=crop"
    },
    {
      year: "2005",
      title: "Nghệ Thuật Thêu Tay",
      content: "Chúng tôi hội tụ những nghệ nhân thêu tay bậc thầy từ các làng nghề truyền thống, nơi mỗi mũi kim là một nét vẽ tâm hồn lên nền vải lụa.",
      image: "https://dingdangvietnam.com/cdn/shop/files/DINGDANGT115115copy3.jpg?v=1762836423&width=990"
    },
    {
      year: "2018",
      title: "Linh Hồn Của Lụa",
      content: "Hợp tác độc quyền cùng các xưởng dệt lụa tơ tằm Bảo Lộc thượng hạng, đảm bảo mỗi tà áo không chỉ đẹp mà còn mang hơi thở của đất trời Việt Nam.",
      image: "https://dingdangvietnam.com/cdn/shop/files/090_059fdd4d-13ea-4e6c-85c3-57a450538f5b.jpg?v=1767841805&width=990"
    },
    {
      year: "Hiện Tại",
      title: "Di Sản Trường Tồn",
      content: "Diễm Lệ hôm nay là sự kết giao giữa giá trị truyền thống và tư duy hiện đại, khắc họa chân dung người phụ nữ Việt kiêu sa và bản lĩnh.",
      image: "https://dingdangvietnam.com/cdn/shop/files/LEK6197_403f96bd-fe3e-4693-8263-36919371295a.jpg?v=1764862213&width=533"
    }
  ];

  return (
    <div className="fixed inset-0 z-[120] bg-[#FFFBFA] overflow-y-auto scroll-smooth" ref={containerRef}>
      {/* Top Navigation */}
      <div className="sticky top-0 left-0 w-full p-8 md:p-12 flex justify-between items-center bg-[#FFFBFA]/80 backdrop-blur-md z-[130]">
        <div className="serif font-bold text-velvet text-xl tracking-[0.4em]">DIỄM LỆ HERITAGE</div>
        <button 
          onClick={onClose}
          className="group flex items-center gap-4 text-velvet/50 hover:text-velvet transition-colors"
        >
          <span className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-0 group-hover:opacity-100 transition-opacity">Khép lại chương hồi</span>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 group-hover:rotate-90 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Hero Narrative Intro */}
      <div className="min-h-screen flex items-center justify-center text-center px-6 relative">
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
           <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <pattern id="heritagePattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                <circle cx="50" cy="50" r="1" fill="#720917" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#heritagePattern)" />
           </svg>
        </div>
        <div className="max-w-4xl relative z-10 animate-[fadeInUp_1.5s_ease-out]">
           <span className="text-gold serif italic text-xl mb-6 block tracking-[0.6em] uppercase">Mở đầu bản thảo</span>
           <h1 className="serif text-6xl md:text-8xl text-velvet mb-12 leading-tight">Hành Trình <br /> Vượt Thời Gian</h1>
           <div className="w-24 h-[1px] bg-gold mx-auto mb-12"></div>
           <p className="text-gray-500 text-xl font-light italic leading-relaxed">
             "Di sản không phải là những gì để lại phía sau, mà là những giá trị chúng ta mang theo trong từng bước tiến tới tương lai."
           </p>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce">
           <span className="text-[9px] uppercase tracking-[0.3em] text-gold font-bold mb-4">Cuộn để khám phá</span>
           <div className="w-[1px] h-12 bg-gold/30"></div>
        </div>
      </div>

      {/* Narrative Sections */}
      <div className="container mx-auto px-6 space-y-48 pb-48">
        {sections.map((section, idx) => (
          <div key={idx} className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-16 lg:gap-32`}>
            {/* Image Block with Reveal */}
            <div className="w-full lg:w-1/2 relative group">
              <div className="aspect-[4/3] overflow-hidden bg-gray-100 shadow-2xl">
                <img 
                  src={section.image} 
                  alt={section.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[2s]"
                />
              </div>
              <div className="absolute -top-10 -left-10 text-[10rem] serif italic text-gold/10 pointer-events-none select-none">
                {section.year}
              </div>
            </div>

            {/* Text Block */}
            <div className="w-full lg:w-1/2 space-y-8">
              <span className="text-gold text-[10px] font-bold uppercase tracking-[0.5em] block">{idx + 1} / {sections.length}</span>
              <h2 className="serif text-5xl text-velvet leading-tight">{section.title}</h2>
              <div className="w-16 h-[1px] bg-gold/50"></div>
              <p className="text-gray-500 text-lg font-light leading-relaxed italic">
                {section.content}
              </p>
              <div className="pt-8">
                 <div className="flex items-center gap-4 text-velvet font-bold text-[10px] uppercase tracking-[0.3em] group cursor-pointer">
                    Tìm hiểu chi tiết
                    <div className="w-10 h-[1px] bg-gold group-hover:w-20 transition-all duration-500"></div>
                 </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Closing Quote */}
      <div className="bg-velvet py-48 text-center text-white relative overflow-hidden">
         <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/black-linen.png')]"></div>
         <div className="relative z-10 max-w-3xl mx-auto px-6">
            <h3 className="serif italic text-4xl md:text-5xl leading-relaxed mb-12">
              "Mỗi tà áo Diễm Lệ là một lời hứa với quá khứ và một món quà cho tương lai."
            </h3>
            <button 
              onClick={onClose}
              className="px-12 py-5 border border-gold text-gold uppercase tracking-[0.5em] text-[10px] font-bold hover:bg-gold hover:text-white transition-all duration-500"
            >
              Trở về hiện tại
            </button>
         </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default HeritageOverlay;
