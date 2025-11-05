
import React from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import HeroSection from '../components/sections/HeroSection';
import VideoSection from '../components/sections/VideoSection';
import ProductShowcase from '../components/sections/ProductShowcase';
import HowItWorks from '../components/sections/HowItWorks';
import Testimonials from '../components/sections/Testimonials';
import FAQ from '../components/sections/FAQ';
import CompactSection from '../components/sections/CompactSection';
import UseCases from '../components/sections/UseCases';
import PricingSection from '../components/sections/PricingSection';
import AppFeatures from '../components/sections/AppFeatures';

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-16">
        <HeroSection />
        <VideoSection />
        <ProductShowcase />
        <UseCases />
        {/* AppFeatures and PricingSection moved lower */}
        <CompactSection />
        <HowItWorks /> {/* "Tech Specs" is part of this section */}
        <PricingSection /> {/* Now after HowItWorks */}
        <AppFeatures />    {/* Now after PricingSection */}
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
