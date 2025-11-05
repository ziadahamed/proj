
import React from 'react';
import { CheckCircle, Wifi, Settings, Users, Shield, Laptop, Signal } from 'lucide-react';

const WhyGPSCop = () => {
  const benefits = [
    {
      icon: Wifi,
      title: "Built-in 4G LTE eSIM",
      description: "Ready to use out of the box, no extra setup or SIM needed"
    },
    {
      icon: Settings,
      title: "Works Out of the Box",
      description: "No complex wiring or installation required"
    },
    {
      icon: Users,
      title: "One-size-fits-all Approach",
      description: "Adaptable for children, seniors, pets, vehicles, and bags"
    },
    {
      icon: Shield,
      title: "Passive Protection",
      description: "Compatible with your daily routine, non-intrusive security"
    },
    {
      icon: Laptop,
      title: "Multi-lingual Support",
      description: "User interface available in multiple Indian languages"
    }
  ];

  return (
    <div className="bg-gpscop-primary rounded-xl shadow-md p-6 mb-12 text-white">
      <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
        {/* Left Image */}
        <div className="w-full md:w-1/5 lg:w-1/4 flex justify-center order-1 md:order-none relative">
          <img
            src="/lovable-uploads/fe523750-860b-44fa-9628-dfb613c3f99b.png"
            alt="GPSCop Tracker Device"
            className="max-h-60 md:max-h-72 w-auto object-contain rounded-lg z-10"
          />
          {/* Signal waves animation */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-24 h-24 rounded-full border-2 border-gpscop-accent/30 animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite]"></div>
            <div className="w-32 h-32 rounded-full border-2 border-gpscop-accent/20 animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite_0.5s] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
            <div className="w-40 h-40 rounded-full border-2 border-gpscop-accent/10 animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite_1s] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
          </div>
          {/* Signal icon */}
          <div className="absolute top-3 right-3 md:top-6 md:right-6 text-gpscop-accent animate-pulse">
            <Signal size={24} />
          </div>
        </div>

        {/* Central Content Block */}
        <div className="w-full md:w-3/5 lg:w-1/2 order-2 md:order-none">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">Why GPSCop Isn't Just Smart. It's Street Smart.</h3>
          <p className="text-white/80 text-center mb-8 max-w-2xl mx-auto">
            GPSCop addresses growing safety concerns at home and outdoors by combining powerful tracking features with simple usability.
            Designed for home users, GPSCop fills a gap in the market: a single device capable of tracking multiple types of assets without the complexity of installation or maintenance.
          </p>
          
          <h4 className="text-xl font-semibold text-white mb-4 text-center">Key Benefits:</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start">
                <CheckCircle className="h-5 w-5 text-gpscop-accent mr-3 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-white text-base">{benefit.title}</h4>
                  <p className="text-white/80 text-sm">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Image */}
        <div className="w-full md:w-1/5 lg:w-1/4 flex justify-center order-3 md:order-none relative">
          <img
            src="/lovable-uploads/d9d85bfa-6214-43e6-b69e-6ba9e2e3ac11.png"
            alt="GPSCop Mobile App Screenshot"
            className="max-h-80 md:max-h-96 w-auto object-contain rounded-lg z-10"
          />
          {/* Signal icon for app */}
          <div className="absolute top-3 left-3 md:top-6 md:left-6 text-gpscop-accent animate-pulse">
            <Signal size={24} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyGPSCop;
