
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BrandPhilosophy from './components/BrandPhilosophy';
import Collection from './components/Collection';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ConsultationModal from './components/ConsultationModal';
import ExhibitionOverlay from './components/ExhibitionOverlay';
import HeritageOverlay from './components/HeritageOverlay';
import { CollectionItem } from './types';

// Centralized Data for items
const collectionData: CollectionItem[] = [
  {
    id: 1,
    title: "Hổ Phách Nắng Hạ",
    category: "Modern Heritage",
    imageUrl: "https://dingdangvietnam.com/cdn/shop/files/070.jpg?v=1767788723&width=533",
    description: "Sắc cam hổ phách rạng rỡ như nắng hạ, hòa quyện cùng phom dáng tối giản hiện đại, tôn vinh vẻ đẹp năng động nhưng vẫn giữ trọn nét thanh tao."
  },
  {
    id: 2,
    title: "Mây Họa Ánh Trăng",
    category: "Silk Elegance",
    imageUrl: "https://dingdangvietnam.com/cdn/shop/files/066_c6db6161-55e9-4944-af6a-d574e13993f3.jpg?v=1767788172&width=533",
    description: "Chất liệu lụa trắng ngà tinh khôi tựa làn mây trôi dưới ánh trăng rằm, mang đến vẻ đẹp e ấp và dịu dàng thuần khiết cho quý cô."
  },
  {
    id: 3,
    title: "Hoàng Kim Heritage",
    category: "Royal Collection",
    imageUrl: "https://dingdangvietnam.com/cdn/shop/files/0145.jpg?v=1767843482&width=533",
    description: "Tái hiện vẻ đẹp triều đình với họa tiết vàng son lộng lẫy trên nền gấm cao cấp, khẳng định cốt cách cao quý và vương giả."
  }
];

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isExhibitionOpen, setIsExhibitionOpen] = useState(false);
  const [isHeritageOpen, setIsHeritageOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);
  
  const openExhibition = () => setIsExhibitionOpen(true);
  const closeExhibition = () => setIsExhibitionOpen(false);

  const openHeritage = () => setIsHeritageOpen(true);
  const closeHeritage = () => setIsHeritageOpen(false);

  return (
    <div className="min-h-screen">
      <Navbar onOpenConcierge={openModal} />
      
      <main>
        {/* Entry: Grand Impression */}
        <Hero 
          onOpenExhibition={openExhibition} 
          onOpenHeritage={openHeritage}
        />
        
        {/* Statement: Who we are */}
        <BrandPhilosophy />
        
        {/* Breathing Space: Philosophical Quote */}
        <section className="bg-[#FFFBFA] py-56 border-y border-gold/10 relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <pattern id="quoteSilkPattern" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
                <path d="M0 60 Q 30 30, 60 60 T 120 60" fill="none" stroke="#C5A059" strokeWidth="0.5" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#quoteSilkPattern)" />
            </svg>
          </div>

          <div className="container mx-auto px-6 text-center relative z-10">
            <div className="max-w-5xl mx-auto">
               <span className="serif text-gold text-7xl mb-4 block leading-none opacity-20 select-none">“</span>
               <h2 className="serif text-2xl md:text-3xl lg:text-4xl text-velvet italic leading-relaxed -mt-10 mb-16 px-4 md:px-0 font-light">
                "Cái đẹp của người phụ nữ Việt không nằm ở sự phô trương, <br className="hidden md:block" /> mà ẩn hiện e ấp sau từng nếp áo dài tinh khôi."
               </h2>
               <div className="flex items-center justify-center space-x-6">
                  <div className="w-16 h-[1px] bg-gradient-to-r from-transparent to-gold/40"></div>
                  <div className="w-2 h-2 rotate-45 border border-gold/60"></div>
                  <div className="w-16 h-[1px] bg-gradient-to-l from-transparent to-gold/40"></div>
               </div>
            </div>
          </div>
        </section>

        {/* Showcase: Product Exhibition */}
        <Collection onOpenExhibition={openExhibition} items={collectionData} />

        {/* Narrative: The Heritage Story */}
        <About onOpenExhibition={openExhibition} />

        {/* Social Proof: Trust & Emotion */}
        <Testimonials />

        {/* Dedicated Contact & Concierge Section */}
        <Contact onOpenConsultation={openModal} />
      </main>

      <Footer onOpenConcierge={openModal} />

      <ConsultationModal isOpen={isModalOpen} onClose={closeModal} />
      
      <ExhibitionOverlay 
        isOpen={isExhibitionOpen} 
        onClose={closeExhibition} 
        items={collectionData}
      />

      <HeritageOverlay
        isOpen={isHeritageOpen}
        closeHeritage={closeHeritage}
      />
    </div>
  );
};

export default App;
