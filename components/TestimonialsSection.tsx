
import React, { useState, useEffect } from 'react';
import type { Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    quote: "Une qualité de fabrication exceptionnelle. Le buffet sur mesure est la pièce maîtresse de notre salon. Un service impeccable du début à la fin.",
    author: "Fatima & Youssef",
    location: "Casablanca",
    imageUrl: 'https://picsum.photos/1200/800?random=16',
  },
  {
    quote: "L'équipe a su comprendre et réaliser exactement ce que nous voulions. Leur attention aux détails est ce qui les distingue. Nous sommes ravis.",
    author: "Amine K.",
    location: "Marrakech",
    imageUrl: 'https://picsum.photos/1200/800?random=17',
  },
  {
    quote: "Artisanat marocain authentique avec une touche de modernité. Chaque meuble raconte une histoire. Je recommande vivement.",
    author: "Léa Dubois",
    location: "Paris",
    imageUrl: 'https://picsum.photos/1200/800?random=18',
  },
];

const TestimonialsSection: React.FC = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev === testimonials.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative bg-brand-charcoal py-32 px-6 text-white overflow-hidden">
        {testimonials.map((testimonial, index) => (
            <div
                key={index}
                className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${index === current ? 'opacity-20' : 'opacity-0'}`}
                style={{ backgroundImage: `url(${testimonial.imageUrl})`}}
            />
        ))}
      <div className="relative container mx-auto text-center max-w-4xl">
        <div className="relative h-48">
            {testimonials.map((testimonial, index) => (
                <div key={index} className={`absolute w-full transition-opacity duration-700 ease-soft ${index === current ? 'opacity-100' : 'opacity-0'}`}>
                    <p className="font-serif-display text-3xl md:text-4xl leading-snug">
                        “{testimonial.quote}”
                    </p>
                    <p className="mt-8 font-sans-body tracking-widest uppercase text-brand-gold">
                        {testimonial.author}, {testimonial.location}
                    </p>
                </div>
            ))}
        </div>
        <div className="flex justify-center space-x-3 mt-12">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`w-2.5 h-2.5 rounded-full transition-colors duration-350 ease-soft ${
                current === index ? 'bg-brand-gold' : 'bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
