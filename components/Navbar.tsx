
import React, { useState, useEffect } from 'react';

interface NavbarProps {
  onOpenConcierge: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onOpenConcierge }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
      
      const sections = ['home', 'collection', 'about', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    
    const targetId = href.replace('#', '');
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
    }
  };

  const navLinks = [
    { name: 'Trang chủ', href: '#home', id: 'home' },
    { name: 'Bộ sưu tập', href: '#collection', id: 'collection' },
    { name: 'Câu chuyện', href: '#about', id: 'about' },
    { name: 'Liên hệ', href: '#contact', id: 'contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-[90] transition-all duration-1000 ease-in-out ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-[0_10px_40px_rgba(0,0,0,0.05)] py-4' : 'bg-transparent py-10'
      }`}
    >
      <div className="container mx-auto px-8 md:px-12 flex justify-between items-center">
        <a 
          href="#home" 
          onClick={(e) => handleNavClick(e, '#home')}
          className={`serif font-bold transition-all duration-700 ease-out relative group ${
            isScrolled 
              ? 'text-velvet text-2xl tracking-[0.3em]' 
              : 'text-white text-3xl md:text-4xl tracking-[0.5em]'
          }`}
        >
          DIỄM LỆ
          <span className={`absolute inset-0 bg-gold/20 blur-xl rounded-full opacity-0 transition-opacity duration-700 ${activeSection === 'home' && !isScrolled ? 'animate-pulse opacity-40' : ''}`}></span>
        </a>

        <div className="hidden md:flex items-center space-x-14">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`text-[9px] uppercase tracking-[0.4em] font-bold transition-all duration-500 relative group ${
                isScrolled ? 'text-gray-900' : 'text-white/90'
              }`}
            >
              <span className={`relative z-10 transition-colors ${activeSection === link.id ? 'text-gold' : 'group-hover:text-gold'}`}>
                {link.name}
              </span>
              <span className={`absolute -bottom-2 left-0 h-[1px] bg-gold transition-all duration-500 ${activeSection === link.id ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              <span className={`absolute -top-4 left-1/2 -translate-x-1/2 w-1 h-1 bg-gold rounded-full transition-opacity duration-500 ${activeSection === link.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}></span>
            </a>
          ))}
          
          <button 
            onClick={onOpenConcierge}
            className={`px-8 py-3 text-[9px] uppercase tracking-[0.3em] font-bold transition-all duration-500 relative overflow-hidden group/btn ${
              isScrolled 
                ? 'bg-velvet text-white' 
                : 'border border-white/30 text-white hover:border-gold'
            }`}
          >
            <span className="relative z-10 group-hover/btn:text-white transition-colors">Concierge</span>
            <div className="absolute inset-0 bg-gold translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500"></div>
          </button>
        </div>

        <button 
          className="md:hidden group relative w-10 h-10 flex items-center justify-center focus:outline-none"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <div className="space-y-2">
            <div className={`w-8 h-[1.5px] transition-all duration-500 ${isScrolled || isMobileMenuOpen ? 'bg-velvet' : 'bg-white'}`}></div>
            <div className={`w-5 h-[1.5px] ml-auto transition-all duration-500 ${isScrolled || isMobileMenuOpen ? 'bg-velvet' : 'bg-white'}`}></div>
          </div>
        </button>
      </div>

      <div 
        className={`fixed inset-0 bg-[#FFFBFA] z-[100] flex flex-col items-center justify-center transition-all duration-1000 ease-[cubic-bezier(0.85,0,0.15,1)] md:hidden ${
          isMobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full'
        }`}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15rem] serif italic text-gray-100/50 pointer-events-none select-none -rotate-12">
          Heritage
        </div>

        <button className="absolute top-12 right-12 group" onClick={() => setIsMobileMenuOpen(false)}>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-velvet group-hover:rotate-90 transition-transform duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="relative z-10 flex flex-col items-center space-y-10">
          <span className="text-gold italic serif text-lg mb-4 tracking-[0.4em] uppercase opacity-60">Menu</span>
          {navLinks.map((link, idx) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`serif text-5xl hover:text-gold transition-all italic hover:scale-110 duration-500 ${activeSection === link.id ? 'text-gold' : 'text-velvet'}`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={() => { setIsMobileMenuOpen(false); onOpenConcierge(); }}
            className="mt-10 serif text-3xl italic text-gold border-b border-gold/30 pb-2"
          >
            Dịch vụ Concierge
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
