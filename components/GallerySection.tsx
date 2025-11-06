
import React from 'react';

const galleryImages = [
  'https://picsum.photos/600/800?random=10',
  'https://picsum.photos/600/400?random=11',
  'https://picsum.photos/600/900?random=12',
  'https://picsum.photos/600/500?random=13',
  'https://picsum.photos/600/700?random=14',
  'https://picsum.photos/600/600?random=15',
];

const GallerySection: React.FC = () => {
  return (
    <section className="bg-brand-cream py-24 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif-display text-4xl md:text-5xl font-bold text-brand-charcoal">Nos Réalisations</h2>
          <p className="text-gray-600 mt-2 max-w-2xl mx-auto">Découvrez comment nos créations transforment les intérieurs en espaces de vie uniques et élégants.</p>
        </div>
        <div className="columns-1 sm:columns-2 md:columns-3 gap-6 space-y-6">
          {galleryImages.map((src, index) => (
            <div key={index} className="overflow-hidden break-inside-avoid">
              <img
                src={src}
                alt={`Gallery image ${index + 1}`}
                className="w-full h-auto object-cover transition-transform duration-350 ease-soft hover:scale-105 shadow-lg"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
