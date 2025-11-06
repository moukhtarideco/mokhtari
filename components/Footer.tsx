
import React from 'react';
import WhatsappIcon from './icons/WhatsappIcon';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-emerald text-brand-cream/80 py-16 px-6">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center md:text-left">
          <div className="md:col-span-1">
            <h3 className="font-serif-display text-2xl font-bold text-white mb-4">El Moukhtari</h3>
            <p className="text-sm">Artisans du mobilier d'exception depuis 1988.</p>
          </div>
          
          <div className="md:col-span-1">
            <h4 className="font-semibold tracking-wider text-white uppercase mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-brand-gold transition-colors duration-300">Collections</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors duration-300">Sur Mesure</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors duration-300">Galerie</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors duration-300">Contact</a></li>
            </ul>
          </div>

          <div className="md:col-span-1">
            <h4 className="font-semibold tracking-wider text-white uppercase mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="mailto:contact@elmoukhtari.ma" className="hover:text-brand-gold transition-colors duration-300">contact@elmoukhtari.ma</a></li>
              <li><p>+212 6 00 00 00 00</p></li>
              <li><p>Atelier, Marrakech, Maroc</p></li>
            </ul>
          </div>
          
          <div className="md:col-span-1 flex flex-col items-center md:items-start">
            <h4 className="font-semibold tracking-wider text-white uppercase mb-4">Un Projet ?</h4>
            <button className="relative group w-full max-w-xs overflow-hidden px-6 py-3 bg-transparent border border-brand-gold text-brand-gold font-semibold tracking-wider rounded-sm flex items-center justify-center space-x-2">
              <span className="absolute inset-0 bg-brand-gold opacity-0 transition-opacity duration-350 ease-soft group-hover:opacity-10"></span>
              <WhatsappIcon className="w-5 h-5" />
              <span>Discuter sur WhatsApp</span>
            </button>
          </div>
        </div>

        <div className="border-t border-brand-gold/20 mt-12 pt-8 text-center text-sm text-brand-cream/60">
          <p>&copy; {new Date().getFullYear()} El Moukhtari Patrimoine Décor. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
