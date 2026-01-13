
import React, { useState } from 'react';

interface FooterProps {
  onOpenConcierge: () => void;
}

const Footer: React.FC<FooterProps> = ({ onOpenConcierge }) => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLinkClick = (e: React.MouseEvent, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    } else {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setIsLoading(true);
    // Mô phỏng quá trình đăng ký cao cấp
    setTimeout(() => {
      setIsLoading(false);
      setIsSubscribed(true);
    }, 1200);
  };

  return (
    <footer className="bg-[#0F0F0F] text-white relative overflow-hidden">
      {/* Brand Closing Impression - Centered with compensation */}
      <div className="pt-24 pb-16 border-b border-white/5 relative z-10">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="serif text-4xl md:text-5xl text-white/90 mb-6 italic tracking-tight">Diễm Lệ Áo Dài</h2>
            <p className="text-gold/50 text-[10px] uppercase tracking-[0.8em] font-bold mr-[-0.8em] inline-block w-full">
              Luxury Vietnamese Heritage
            </p>
            <div className="w-12 h-[1px] bg-gold/20 mx-auto mt-10"></div>
          </div>
        </div>
      </div>

      {/* Decorative Large Background Text */}
      <div className="absolute top-[60%] left-1/2 -translate-x-1/2 -translate-y-1/2 text-[120px] md:text-[220px] lg:text-[320px] serif italic text-white/[0.02] leading-none pointer-events-none select-none whitespace-nowrap z-0">
        Diễm Lệ
      </div>

      <div className="container mx-auto px-6 pt-20 pb-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-20 mb-24">
          {/* Brand & Mission */}
          <div className="col-span-1 lg:col-span-1">
            <h2 className="serif text-3xl text-gold mb-10 tracking-widest uppercase">DIỄM LỆ</h2>
            <p className="text-gray-500 font-light leading-relaxed text-sm italic">
              Tôn vinh và gìn giữ nét đẹp nguyên bản của phụ nữ Việt Nam thông qua những tuyệt tác may đo thủ công tinh xảo bậc nhất.
            </p>
          </div>

          {/* Luxury Links */}
          <div>
            <h4 className="serif text-xl text-gold mb-10 italic">Danh Mục</h4>
            <ul className="space-y-6 text-gray-400 text-xs font-bold uppercase tracking-[0.2em]">
              <li>
                <a 
                  href="#home" 
                  onClick={(e) => handleLinkClick(e, 'home')}
                  className="hover:text-gold transition-colors duration-300 flex items-center group"
                >
                  Trang chủ
                  <span className="ml-2 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-4"></span>
                </a>
              </li>
              <li>
                <a 
                  href="#collection" 
                  onClick={(e) => handleLinkClick(e, 'collection')}
                  className="hover:text-gold transition-colors duration-300 flex items-center group"
                >
                  Tuyệt tác Heritage
                  <span className="ml-2 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-4"></span>
                </a>
              </li>
              <li>
                <a 
                  href="#about" 
                  onClick={(e) => handleLinkClick(e, 'about')}
                  className="hover:text-gold transition-colors duration-300 flex items-center group"
                >
                  Triết lý Diễm Lệ
                  <span className="ml-2 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-4"></span>
                </a>
              </li>
              <li>
                <button 
                  onClick={(e) => { e.preventDefault(); onOpenConcierge(); }}
                  className="hover:text-gold transition-colors duration-300 flex items-center group uppercase text-left focus:outline-none"
                >
                  Liên hệ Concierge
                  <span className="ml-2 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-4"></span>
                </button>
              </li>
            </ul>
          </div>

          {/* Boutique Info */}
          <div>
            <h4 className="serif text-xl text-gold mb-10 italic">Liên Hệ</h4>
            <ul className="space-y-6 text-gray-500 text-sm font-light leading-relaxed">
              <li className="flex flex-col">
                <span className="text-gold text-[10px] font-bold uppercase tracking-widest mb-1">Địa chỉ</span> 
                123 Nam Kỳ Khởi Nghĩa, Quận 1, TP. HCM
              </li>
              <li className="flex flex-col">
                <span className="text-gold text-[10px] font-bold uppercase tracking-widest mb-1">Hotline</span> 
                +84 (0) 90 123 4567
              </li>
              <li className="flex flex-col">
                <span className="text-gold text-[10px] font-bold uppercase tracking-widest mb-1">Email</span> 
                concierge@diemle.vn
              </li>
            </ul>
          </div>

          {/* Invitation - Updated with Success State */}
          <div>
            <h4 className="serif text-xl text-gold mb-10 italic">Nhận Bản Tin</h4>
            
            {!isSubscribed ? (
              <div className="animate-[fadeIn_0.5s_ease-out]">
                <p className="text-gray-500 mb-8 font-light text-sm">Trở thành người đầu tiên thưởng lãm các bộ sưu tập giới hạn.</p>
                <form onSubmit={handleNewsletterSubmit} className="relative group">
                  <input 
                    required
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="EMAIL CỦA BẠN" 
                    className="w-full bg-transparent border-b border-gray-800 pb-4 focus:outline-none focus:border-gold transition-colors font-bold text-[10px] tracking-widest text-white placeholder-gray-700 disabled:opacity-50"
                    disabled={isLoading}
                  />
                  <button 
                    type="submit"
                    disabled={isLoading}
                    className={`absolute right-0 top-0 text-gold transition-all duration-500 ${isLoading ? 'opacity-50 cursor-wait' : 'group-hover:translate-x-2'}`}
                  >
                    {isLoading ? (
                      <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    )}
                  </button>
                </form>
              </div>
            ) : (
              <div className="animate-[fadeIn_1s_ease-out] pt-2">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-5 h-[1px] bg-gold"></div>
                  <span className="text-gold text-[9px] font-bold uppercase tracking-widest">Gia nhập thành công</span>
                </div>
                <p className="serif italic text-white/90 text-base leading-relaxed">
                  Trân trọng cảm ơn Quý khách. <br />
                  <span className="text-gray-500 text-sm not-italic font-light">Những tuyệt tác mới nhất sẽ sớm hiện diện trong hộp thư của bạn.</span>
                </p>
                <button 
                  onClick={() => setIsSubscribed(false)}
                  className="mt-6 text-[9px] text-gray-600 uppercase tracking-widest hover:text-gold transition-colors font-bold"
                >
                  Đăng ký email khác
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-white/5 pt-16 flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-600 font-bold tracking-[0.3em] uppercase">
          <p className="mb-4 md:mb-0">© 2026 DIỄM LỆ ÁO DÀI. LUXURY HANDCRAFTED.</p>
          <div className="flex space-x-10">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
