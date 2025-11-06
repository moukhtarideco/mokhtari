
import React from 'react';

const CustomDesignSection: React.FC = () => {
  return (
    <section className="bg-white py-24 px-6">
      <div className="container mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div className="h-[500px] overflow-hidden">
          <img 
            src="https://picsum.photos/800/1200?random=8" 
            alt="Craftsman working on furniture" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="space-y-6">
          <div className="w-16 h-px bg-brand-gold"></div>
          <h2 className="font-serif-display text-4xl md:text-5xl font-bold text-brand-charcoal">
            Le Savoir-Faire du Sur Mesure
          </h2>
          <p className="text-gray-600 leading-relaxed max-w-lg">
            Chez El Moukhtari, chaque pièce est une histoire. Nous collaborons avec vous pour donner vie à vos visions, en créant des meubles uniques qui s'intègrent parfaitement à votre espace et à votre style. Du choix du bois aux finitions en laiton, chaque détail est façonné à la main par nos artisans passionnés.
          </p>
          <div className="pt-4">
            <button className="relative group overflow-hidden px-8 py-3 bg-transparent border border-brand-emerald text-brand-emerald font-semibold tracking-wider transition-all duration-350 ease-soft hover:bg-brand-emerald hover:text-white">
               Créer votre pièce sur mesure
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomDesignSection;
