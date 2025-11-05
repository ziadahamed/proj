import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const HomeHero = () => {
  const [displayedText, setDisplayedText] = useState('');
  const fullText = 'Smart GPS & IoT Solutions for Smarter Business Operations';
  
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayedText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 50);
    
    return () => clearInterval(interval);
  }, []);

  const scrollToContact = () => {
    const contactElement = document.getElementById('footer-contact-form-target');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8 py-20">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight min-h-[120px] md:min-h-[140px]">
            <span className="text-white">{displayedText}</span>
            <span className="text-gpscop-accent animate-pulse">|</span>
          </h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.5, duration: 0.8 }}
            className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed"
          >
            Empowering businesses across the Middle East with smart, data-driven tracking and automation systems. 
            From fleets to field operations - GPSCop connects every asset, delivering real-time visibility, operational control, and performance excellence.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center pt-8"
          >
            <Button 
              size="lg"
              className="bg-gpscop-accent hover:bg-gpscop-accent/90 hover:scale-105 text-white text-lg px-8 py-6 transition-all duration-300"
              onClick={scrollToContact}
            >
              Get Started <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HomeHero;
