
import React, { useState } from 'react';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ConsultationModal: React.FC<ConsultationModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-6 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-md transition-opacity duration-700"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-white w-full max-w-4xl shadow-[0_50px_100px_rgba(0,0,0,0.5)] overflow-hidden animate-[scaleIn_0.6s_cubic-bezier(0.2,1,0.3,1)]">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-8 right-8 text-gray-400 hover:text-velvet transition-all duration-500 z-10 group"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] mr-4 opacity-0 group-hover:opacity-100 transition-opacity font-bold">Đóng</span>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 inline-block group-hover:rotate-90 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {!submitted ? (
          <div className="flex flex-col lg:flex-row min-h-[600px]">
            {/* Left Decor Side - The Concierge Vibe */}
            <div className="hidden lg:block w-2/5 bg-velvet relative overflow-hidden">
               <div className="absolute inset-0 opacity-40">
                  <img 
                    src="https://images.unsplash.com/photo-1599426184804-5ec8f540bd0a?q=80&w=1974&auto=format&fit=crop" 
                    className="w-full h-full object-cover scale-110 hover:scale-100 transition-transform duration-[10s]" 
                    alt="Concierge Decoration" 
                  />
               </div>
               <div className="absolute inset-0 bg-gradient-to-t from-velvet via-velvet/40 to-transparent"></div>
               <div className="relative h-full flex flex-col justify-end p-12 text-white">
                  <span className="text-gold text-[10px] uppercase tracking-[0.5em] font-bold mb-6 block">Premium Experience</span>
                  <h3 className="serif text-4xl mb-6 leading-tight">Dịch Vụ <br />Tư Vấn Concierge</h3>
                  <div className="w-12 h-[1px] bg-gold mb-8"></div>
                  <p className="text-sm font-light leading-relaxed text-white/70 italic">
                    "Từng tà áo là một câu chuyện riêng biệt. Chúng tôi ở đây để lắng nghe và dệt nên giấc mơ di sản của bạn."
                  </p>
               </div>
            </div>

            {/* Form Side */}
            <div className="flex-1 p-10 lg:p-16 flex flex-col justify-center">
              <div className="mb-12">
                <span className="text-gold serif italic text-lg mb-2 block">The Art of Listening</span>
                <h2 className="serif text-4xl text-velvet mb-4">Kết Nối Cùng Chuyên Gia</h2>
                <div className="w-16 h-[1px] bg-gold/30"></div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2 relative group">
                    <label className="text-[9px] uppercase tracking-[0.3em] text-gray-400 font-bold group-focus-within:text-gold transition-colors">Danh tính quý khách</label>
                    <input required type="text" className="w-full border-b border-gray-100 py-3 focus:outline-none focus:border-gold transition-all font-light text-sm bg-transparent" placeholder="Họ và tên của bạn" />
                  </div>
                  <div className="space-y-2 relative group">
                    <label className="text-[9px] uppercase tracking-[0.3em] text-gray-400 font-bold group-focus-within:text-gold transition-colors">Đường dây liên lạc</label>
                    <input required type="tel" className="w-full border-b border-gray-100 py-3 focus:outline-none focus:border-gold transition-all font-light text-sm bg-transparent" placeholder="Số điện thoại" />
                  </div>
                </div>

                <div className="space-y-2 relative group">
                  <label className="text-[9px] uppercase tracking-[0.3em] text-gray-400 font-bold group-focus-within:text-gold transition-colors">Phương thức ưu tiên</label>
                  <select className="w-full border-b border-gray-100 py-3 focus:outline-none focus:border-gold transition-all font-light text-sm bg-transparent cursor-pointer appearance-none">
                    <option>Tư vấn trực tiếp tại Boutique</option>
                    <option>May đo cá nhân (Premium Concierge)</option>
                    <option>Áo dài Cưới Heritage</option>
                    <option>Yêu cầu thiết kế riêng</option>
                  </select>
                </div>

                <div className="space-y-2 relative group">
                    <label className="text-[9px] uppercase tracking-[0.3em] text-gray-400 font-bold group-focus-within:text-gold transition-colors">Lời nhắn đặc biệt</label>
                    <textarea rows={2} className="w-full border-b border-gray-100 py-3 focus:outline-none focus:border-gold transition-all font-light text-sm bg-transparent resize-none" placeholder="Chia sẻ thêm về mong muốn của bạn..."></textarea>
                </div>

                <button 
                  disabled={loading}
                  type="submit" 
                  className={`w-full py-5 text-white uppercase tracking-[0.5em] text-[10px] font-bold transition-all duration-700 relative overflow-hidden group/submit ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-velvet hover:shadow-[0_20px_40px_rgba(114,9,23,0.3)]'}`}
                >
                  <span className="relative z-10">
                    {loading ? 'Đang khởi tạo kết nối...' : 'Khởi đầu một tuyệt tác'}
                  </span>
                  <div className="absolute inset-0 bg-gold translate-y-full group-hover/submit:translate-y-0 transition-transform duration-500"></div>
                </button>
              </form>
            </div>
          </div>
        ) : (
          <div className="p-24 text-center animate-[fadeIn_0.8s_ease-out]">
            <div className="w-24 h-24 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-10 border border-gold/20 relative">
               <div className="absolute inset-0 rounded-full border border-gold animate-ping opacity-20"></div>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="serif text-5xl text-velvet mb-6 italic">Kính Chào Quý Khách</h2>
            <p className="text-gray-500 font-light mb-12 max-w-lg mx-auto leading-relaxed italic text-lg">
              Yêu cầu của bạn đã được chuyển đến <strong>Phòng Concierge</strong>. Một chuyên viên tư vấn cao cấp sẽ liên lạc với bạn sớm nhất để bắt đầu hành trình sáng tạo này.
            </p>
            <button 
              onClick={onClose}
              className="group relative px-12 py-4 border border-gold text-gold uppercase tracking-[0.4em] text-[10px] font-bold overflow-hidden transition-all duration-500 hover:text-white"
            >
              <span className="relative z-10">Quay lại thưởng lãm</span>
              <div className="absolute inset-0 bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
            </button>
          </div>
        )}
      </div>

      <style>{`
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95) translateY(20px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default ConsultationModal;
