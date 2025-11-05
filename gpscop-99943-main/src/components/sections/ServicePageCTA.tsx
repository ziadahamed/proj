import React from 'react';
import { Button } from '@/components/ui/button';

interface ServicePageCTAProps {
  title: string;
  description: string;
  buttonText?: string;
}

const ServicePageCTA: React.FC<ServicePageCTAProps> = ({ 
  title, 
  description,
  buttonText = "Talk to Us"
}) => {
  const scrollToContact = () => {
    const contactElement = document.getElementById('footer-contact-form-target');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="max-w-4xl mx-auto text-center">
      <div className="bg-white dark:bg-black border-2 border-primary p-12 rounded-2xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-black dark:text-white">
          {title}
        </h2>
        <p className="text-lg md:text-xl text-gray-700 dark:text-white mb-8 leading-relaxed">
          {description}
        </p>
        <Button 
          size="lg" 
          onClick={scrollToContact}
          className="bg-primary hover:bg-primary/90 text-white text-lg px-10 py-6 h-auto rounded-full uppercase font-semibold transition-all duration-300 hover:scale-105"
        >
          {buttonText}
        </Button>
      </div>
    </div>
  );
};

export default ServicePageCTA;
