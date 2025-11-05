
import React from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import HomeHero from '../components/sections/Home/HomeHero';
import HomeStats from '../components/sections/Home/HomeStats';
import HomeKeyHighlights from '../components/sections/Home/HomeKeyHighlights';
import HomeSignatureSolutions from '../components/sections/Home/HomeSignatureSolutions';
import HomeIndustries from '../components/sections/Home/HomeIndustries';
import HomeAdditionalSolutions from '../components/sections/Home/HomeAdditionalSolutions';
import HomeReportingAnalytics from '../components/sections/Home/HomeReportingAnalytics';
import HomeEmpowering from '../components/sections/Home/HomeEmpowering';
import Testimonials from '../components/sections/Testimonials';

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col bg-black">
      <Navbar />
      <main className="flex-grow pt-16">
        <HomeHero />
        <HomeStats />
        <HomeKeyHighlights />
        <HomeSignatureSolutions />
        <HomeIndustries />
        <HomeAdditionalSolutions />
        <HomeReportingAnalytics />
        <HomeEmpowering />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
