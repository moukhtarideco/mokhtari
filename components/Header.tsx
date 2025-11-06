
import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-350 ease-soft ${
        isScrolled ? 'bg-brand-cream/80 backdrop-blur-md shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" className="font-serif-display text-2xl tracking-wider text-brand-charcoal font-bold">
          El Moukhtari
        </a>
        <nav className="hidden md:flex items-center space-x-10">
          {['Collections', 'Sur Mesure', 'Galerie', 'Contact'].map((item) => (
            <a
              key={item}
              href="#"
              className="group text-brand-charcoal relative transition-colors duration-350 ease-soft hover:text-brand-gold"
            >
              {item}
              <span className="absolute bottom-0 left-0 w-0 h-px bg-brand-gold transition-all duration-350 ease-soft group-hover:w-full"></span>
            </a>
          ))}
        </nav>
        <button className="md:hidden text-brand-charcoal">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
          </svg>
        </button>
      </div>
    </header>
  );
};

export default Header;
