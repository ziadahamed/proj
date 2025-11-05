
import React from 'react';
import Navbar from '@/components/layout/Navbar';
import SectionWave from '@/components/layout/SectionWave';
import ShopHero from '@/components/sections/ShopNow/ShopHero';
import ProductCards from '@/components/sections/ShopNow/ProductCards';
import MobileAppSection from '@/components/sections/ShopNow/MobileAppSection';
import AccessoriesSection from '@/components/sections/ShopNow/AccessoriesSection';
import Footer from '@/components/layout/Footer';

const ShopNow = () => {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <main className="pt-16">
        {/* Hero Section - Clean without SVG */}
        <ShopHero />
        
        {/* Wave Separator */}
        <SectionWave />
        
        {/* Product Cards Section */}
        <section className="py-16 bg-gradient-to-br from-black via-gpscop-secondary to-black">
          <ProductCards />
        </section>
        
        {/* Mobile App Section - Single instance only */}
        <section className="py-16 bg-gradient-to-br from-gpscop-secondary via-black to-gpscop-secondary">
          <MobileAppSection />
        </section>
        
        {/* Accessories Section */}
        <section className="py-16 bg-gradient-to-br from-black via-gpscop-secondary to-black">
          <AccessoriesSection />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ShopNow;
