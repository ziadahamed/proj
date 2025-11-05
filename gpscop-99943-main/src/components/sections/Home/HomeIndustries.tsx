
import React from 'react';
import ScrollReveal from '@/components/effects/ScrollReveal';
import { Building2, Smartphone, Banknote, Factory, GraduationCap, Car, Snowflake, Shield, Truck, Home, Package, Battery } from 'lucide-react';

const HomeIndustries = () => {
  const industries = [
    { name: 'Construction & Heavy Equipment', icon: Building2 },
    { name: 'Telecom & Utility Companies', icon: Smartphone },
    { name: 'Banking & Cash Logistics', icon: Banknote },
    { name: 'Industrial & Manufacturing', icon: Factory },
    { name: 'Schools & Bus Fleets', icon: GraduationCap },
    { name: 'Car Rental & Leasing', icon: Car },
    { name: 'Pharma & Cold Chain Logistics', icon: Snowflake },
    { name: 'Security & Safety Enterprises', icon: Shield },
    { name: 'Transport & Delivery Services', icon: Truck },
    { name: 'Real Estate & Home Automation', icon: Home },
    { name: 'Courier & E-commerce Logistics', icon: Package },
    { name: 'Battery, Solar & Generator Monitoring', icon: Battery }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-6">
        <h2 className="text-5xl md:text-6xl font-bold text-center text-white mb-4">
          Industries We <span className="text-gpscop-accent">Serve</span>
        </h2>
        <p className="text-xl text-white/70 text-center max-w-3xl mx-auto mb-16">
          GPSCop provides specialized GPS and IoT systems for multiple sectors
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start max-w-7xl mx-auto">
          {/* Left Side - First 6 industries */}
          <div className="space-y-4">
            {industries.slice(0, 6).map((industry, index) => (
              <div 
                key={index}
                className="group flex items-center gap-4 bg-gray-900 border border-gpscop-accent/30 p-6 rounded-xl hover:border-gpscop-accent transition-all duration-300"
              >
                <div className="p-3 rounded-lg bg-gpscop-accent/20 group-hover:bg-gpscop-accent/30 transition-all duration-300">
                  <industry.icon className="w-7 h-7 text-gpscop-accent" />
                </div>
                <span className="text-lg font-semibold text-white group-hover:text-gpscop-accent transition-colors">
                  {industry.name}
                </span>
              </div>
            ))}
          </div>

          {/* Right Side - Last 6 industries */}
          <div className="space-y-4">
            {industries.slice(6).map((industry, index) => (
              <div 
                key={index}
                className="group flex items-center gap-4 bg-gray-900 border border-gpscop-accent/30 p-6 rounded-xl hover:border-gpscop-accent transition-all duration-300"
              >
                <div className="p-3 rounded-lg bg-gpscop-accent/20 group-hover:bg-gpscop-accent/30 transition-all duration-300">
                  <industry.icon className="w-7 h-7 text-gpscop-accent" />
                </div>
                <span className="text-lg font-semibold text-white group-hover:text-gpscop-accent transition-colors">
                  {industry.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeIndustries;
