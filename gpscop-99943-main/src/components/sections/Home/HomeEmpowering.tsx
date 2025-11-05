import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import ScrollReveal from '@/components/effects/ScrollReveal';

const HomeEmpowering = () => {
  const scrollToContact = () => {
    const contactElement = document.getElementById('footer-contact-form-target');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="container mx-auto px-6 relative z-10">
        <ScrollReveal>
          <div className="max-w-4xl mx-auto text-center space-y-8 bg-black/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-white/10">
            <h2 className="text-5xl md:text-6xl font-bold text-white">
              Empowering Smart, <span className="text-gpscop-accent">Connected Operations</span>
            </h2>
            
            <p className="text-xl text-white/80 leading-relaxed">
              GPSCop helps organizations across the Middle East achieve operational excellence through connected intelligence. 
              By combining GPS tracking, IoT automation, and predictive analytics, our systems enable smarter decisions, improved safety, and measurable efficiency gains. 
              Experience the future of intelligent operations - powered by GPSCop.
            </p>

            <Button 
              size="lg"
              className="bg-gpscop-accent hover:bg-gpscop-accent/90 hover:scale-105 text-white text-lg px-8 py-6 mt-8 transition-all duration-300"
              onClick={scrollToContact}
            >
              Start Your Journey <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default HomeEmpowering;
