
import React from 'react';
import { steps, specifications } from './data';
import Steps from './Steps';
import Specifications from './Specifications';

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 dark:bg-gpscop-gray light:bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold dark:text-white light:text-black mb-4">How GPSCop Works</h2>
          <p className="text-lg dark:text-gray-400 light:text-black/70 max-w-2xl mx-auto">
            Getting started with GPSCop tracking is quick and easy. Follow these simple steps.
          </p>
        </div>
        
        <Steps steps={steps} />
        <Specifications specifications={specifications} />
      </div>
    </section>
  );
};

export default HowItWorks;
