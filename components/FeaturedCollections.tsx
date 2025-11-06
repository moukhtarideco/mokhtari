
import React from 'react';
import type { Collection } from '../types';

const collections: Collection[] = [
  { name: 'Tables à Manger', imageUrl: 'https://picsum.photos/800/1000?random=4' },
  { name: 'Buffets & Consoles', imageUrl: 'https://picsum.photos/800/1000?random=5' },
  { name: 'Chambres à Coucher', imageUrl: 'https://picsum.photos/800/1000?random=6' },
  { name: 'Décor & Miroirs', imageUrl: 'https://picsum.photos/800/1000?random=7' },
];

const CollectionCard: React.FC<{ collection: Collection }> = ({ collection }) => (
  <div className="group relative overflow-hidden cursor-pointer">
    <img
      src={collection.imageUrl}
      alt={collection.name}
      className="w-full h-full object-cover transition-transform duration-350 ease-soft group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
    <div className="absolute bottom-0 left-0 p-8 text-white">
      <h3 className="relative inline-block font-serif-display text-3xl font-bold transition-transform duration-350 ease-soft group-hover:-translate-y-2">
        {collection.name}
        <span className="absolute bottom-[-4px] left-0 h-0.5 bg-brand-gold w-0 transition-all duration-350 ease-soft group-hover:w-full"></span>
      </h3>
    </div>
  </div>
);

const FeaturedCollections: React.FC = () => {
  return (
    <section className="bg-brand-cream py-24 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif-display text-4xl md:text-5xl font-bold text-brand-charcoal">Nos Collections</h2>
          <div className="w-24 h-px bg-brand-gold mx-auto mt-4"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {collections.map((collection) => (
            <CollectionCard key={collection.name} collection={collection} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollections;
