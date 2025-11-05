import React from 'react';
import { Button } from "@/components/ui/button";
import { Link } from 'react-router-dom';
import { Cloud, Cpu, TrendingUp } from 'lucide-react';

const HomeIoTIntelligence = () => {
  const scrollToContact = () => {
    const contactElement = document.getElementById('footer-contact-form-target');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative py-12 sm:py-16 md:py-20 overflow-hidden dark:bg-black/80 light:bg-white">
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold dark:text-foreground light:text-black mb-4 uppercase tracking-tight">
              IoT-Driven Intelligence
            </h2>
            <p className="text-lg sm:text-xl md:text-2xl text-gpscop-accent mb-6 font-semibold uppercase">
              Operate Smarter & Safer
            </p>
            <p className="text-base sm:text-lg dark:text-foreground/70 light:text-black/70 mb-8">
              Cloud-based tracking solutions with customized firmware and AI-driven analytics. Enhance safety, productivity, and operational efficiency across all industries.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-gpscop-accent/20 rounded-lg">
                  <Cloud className="h-5 w-5 text-gpscop-accent" />
                </div>
                <div>
                  <h3 className="font-semibold dark:text-foreground light:text-black mb-1">Cloud-Based Platform</h3>
                  <p className="dark:text-foreground/60 light:text-black/60 text-sm">Access your data anywhere with secure cloud infrastructure</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-gpscop-accent/20 rounded-lg">
                  <Cpu className="h-5 w-5 text-gpscop-accent" />
                </div>
                <div>
                  <h3 className="font-semibold dark:text-foreground light:text-black mb-1">Custom Firmware</h3>
                  <p className="dark:text-foreground/60 light:text-black/60 text-sm">Tailored solutions designed for your specific needs</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-gpscop-accent/20 rounded-lg">
                  <TrendingUp className="h-5 w-5 text-gpscop-accent" />
                </div>
                <div>
                  <h3 className="font-semibold dark:text-foreground light:text-black mb-1">Enhanced Efficiency</h3>
                  <p className="dark:text-foreground/60 light:text-black/60 text-sm">Boost productivity and optimize operations across all sectors</p>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg"
                className="bg-gpscop-accent hover:bg-gpscop-accent/80 text-white font-semibold px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg uppercase"
                asChild
              >
                <Link to="/b2c">Explore Solutions</Link>
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-gpscop-accent text-gpscop-accent hover:bg-gpscop-accent hover:text-white font-semibold px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg uppercase"
                onClick={scrollToContact}
              >
                Get a Quote
              </Button>
            </div>
          </div>
          
          <div>
            <img
              src="/lovable-uploads/e149e978-c0e6-46d4-b617-44006c8acdfb.png"
              alt="IoT-Driven Intelligence"
              className="rounded-lg shadow-2xl w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeIoTIntelligence;
