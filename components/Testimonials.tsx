
import React from 'react';
import { Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Lê Thu Thảo",
    role: "Khách hàng thân thiết",
    comment: "Tôi đã mặc áo dài của Diễm Lệ trong ngày cưới của mình. Phom dáng cực kỳ chuẩn, giúp tôi cảm thấy tự tin và thanh lịch vô cùng. Sự tinh xảo trong từng đường kim mũi chỉ thực sự đẳng cấp!",
    avatar: "https://dingdangvietnam.com/cdn/shop/files/484002510_1079055104264698_6295958622105312250_n.jpg?v=1743585654&width=533"
  },
  {
    id: 2,
    name: "Trần Mai Anh",
    role: "Người mẫu ảnh",
    comment: "Áo dài Diễm Lệ có một sức hút rất riêng, vừa truyền thống lại vừa mang hơi thở đương đại. Chất liệu vải luôn là điểm cộng lớn nhất, mặc vào rất nhẹ nhàng và thoáng mát.",
    avatar: "https://dingdangvietnam.com/cdn/shop/files/483931026_1075666924603516_969194049724987340_n.jpg?v=1743654601&width=533"
  },
  {
    id: 3,
    name: "Nguyễn Hương Giang",
    role: "Doanh nhân",
    comment: "Dịch vụ tư vấn và may đo tại đây vô cùng chuyên nghiệp. Đội ngũ thiết kế rất am hiểu và tinh tế trong việc lựa chọn màu sắc phù hợp với cá tính của tôi.",
    avatar: "https://dingdangvietnam.com/cdn/shop/files/42.jpg?v=1731057520&width=533"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-velvet text-white overflow-hidden relative">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gold opacity-10 rounded-full blur-3xl -mr-32 -mt-32"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold opacity-5 rounded-full blur-3xl -ml-48 -mb-48"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h3 className="text-gold italic serif text-lg mb-2">Cảm Nhận Từ Trái Tim</h3>
          <h2 className="serif text-4xl md:text-5xl">Lời Khen Ngợi</h2>
          <div className="w-20 h-0.5 bg-gold mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {testimonials.map((t) => (
            <div key={t.id} className="bg-white/5 p-8 border border-white/10 backdrop-blur-sm hover:border-gold transition-colors duration-300">
              <div className="flex justify-center mb-6">
                <div className="text-gold flex space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
              <p className="italic text-white/80 leading-relaxed mb-8 text-center font-light">
                "{t.comment}"
              </p>
              <div className="flex items-center justify-center">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full border-2 border-gold mr-4 object-cover" />
                <div className="text-left">
                  <h4 className="font-bold text-gold">{t.name}</h4>
                  <p className="text-xs text-white/50 uppercase tracking-widest">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
