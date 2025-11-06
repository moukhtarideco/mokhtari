
import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import FeaturedCollections from './components/FeaturedCollections';
import CustomDesignSection from './components/CustomDesignSection';
import GallerySection from './components/GallerySection';
import TestimonialsSection from './components/TestimonialsSection';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-brand-cream font-sans-body text-brand-charcoal overflow-x-hidden">
      <Header />
      <main>
        <HeroSection />
        <FeaturedCollections />
        <CustomDesignSection />
        <GallerySection />
        <TestimonialsSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
