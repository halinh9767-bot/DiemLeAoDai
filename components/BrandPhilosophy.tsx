
import React, { useEffect, useRef } from 'react';

const BrandPhilosophy: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
      });
    }, { threshold: 0.1 });

    const elements = sectionRef.current?.querySelectorAll('.reveal-item');
    elements?.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const values = [
    {
      label: "Authenticity",
      title: "Di Sản",
      description: "Chúng tôi gìn giữ kỹ thuật may đo cung đình, nơi mỗi đường kim là một lời tri ân quá khứ."
    },
    {
      label: "Artisan",
      title: "Nghệ Thuật",
      description: "Mỗi tuyệt tác mất hàng trăm giờ thêu tay bởi nghệ nhân bậc thầy để đạt đến sự hoàn mỹ."
    },
    {
      label: "Exclusivity",
      title: "Độc Bản",
      description: "Cá nhân hóa từng chi tiết nhỏ nhất để phản ánh đúng khí chất riêng biệt của mỗi quý cô."
    }
  ];

  return (
    <section ref={sectionRef} className="py-48 bg-white border-b border-gold/5">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-end mb-32 reveal-item">
            <div className="lg:col-span-7">
              <span className="text-gold italic serif text-xl mb-6 block tracking-[0.4em] uppercase">The Philosophy</span>
              <h2 className="serif text-5xl md:text-7xl text-velvet leading-[1.1]">Triết Lý Về Sự <br /> Diễm Lệ Trường Tồn</h2>
            </div>
            <div className="lg:col-span-5 pb-4">
              <p className="text-gray-500 font-light leading-extra text-lg italic border-l border-gold/20 pl-8">
                "Tại Diễm Lệ, Áo Dài không chỉ là trang phục. Đó là bản tuyên ngôn về vẻ đẹp thanh tao, kiêu hãnh của tâm hồn Việt."
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 lg:gap-24">
            {values.map((v, i) => (
              <div key={i} className="reveal-item flex flex-col group" style={{ transitionDelay: `${i * 200}ms` }}>
                <span className="text-[9px] uppercase tracking-[0.6em] text-gold font-bold mb-6 opacity-40 group-hover:opacity-100 transition-opacity">0{i + 1} / {v.label}</span>
                <h4 className="serif text-3xl text-velvet mb-6 group-hover:text-gold transition-colors">{v.title}</h4>
                <div className="w-12 h-[1px] bg-gold/30 mb-8 gold-line"></div>
                <p className="text-gray-400 text-sm font-light leading-relaxed">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandPhilosophy;
