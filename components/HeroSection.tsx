
import React, { useState, useEffect } from 'react';
import WhatsappIcon from './icons/WhatsappIcon';

const slides = [
  {
    imageUrl: 'https://picsum.photos/1920/1080?random=1',
  },
  {
    imageUrl: 'https://picsum.photos/1920/1080?random=2',
  },
  {
    imageUrl: 'https://picsum.photos/1920/1080?random=3',
  },
];

const HeroSection: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [parallaxOffset, setParallaxOffset] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setParallaxOffset(window.pageYOffset * 0.3);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 h-full w-full bg-cover bg-center transition-opacity duration-1000 ease-soft ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ 
            backgroundImage: `url(${slide.imageUrl})`,
            transform: `translate3d(0, ${parallaxOffset}px, 0)`
          }}
        />
      ))}
      <div className="absolute inset-0 bg-brand-charcoal/40" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white px-4">
        <div className="animate-fadeIn">
          <h1 className="font-serif-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-wider mb-4">
            Meubles Sur Mesure en Bois Naturel
          </h1>
          <p className="font-sans-body text-lg md:text-xl max-w-3xl mx-auto mb-8">
            L'art du mobilier haut de gamme pensé pour votre intérieur
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button className="relative group overflow-hidden px-8 py-4 bg-brand-emerald text-brand-cream font-semibold tracking-wider rounded-sm transition-all duration-350 ease-soft hover:bg-opacity-90">
              <span className="absolute top-0 left-0 w-full h-full bg-brand-gold opacity-0 transition-opacity duration-350 ease-soft group-hover:opacity-10"></span>
              Voir le Catalogue
            </button>
            <button className="relative group overflow-hidden px-8 py-4 bg-transparent border border-brand-gold text-brand-gold font-semibold tracking-wider rounded-sm flex items-center space-x-2">
              <span className="absolute inset-0 bg-brand-gold opacity-0 transition-opacity duration-350 ease-soft group-hover:opacity-10"></span>
              <WhatsappIcon className="w-5 h-5" />
              <span>Commander sur WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
