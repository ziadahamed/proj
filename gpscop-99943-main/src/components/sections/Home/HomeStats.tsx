import React from 'react';
import { Radio, Settings, Users, Clock, Rocket, UserCheck, Globe, CheckCircle } from 'lucide-react';
import ScrollReveal from '@/components/effects/ScrollReveal';

const HomeStats = () => {
  const stats = [
    { icon: Radio, value: '125,000+', label: 'Active Devices' },
    { icon: Settings, value: '100,000+', label: 'Units Manufactured' },
    { icon: Users, value: '1,000+', label: 'Clients' },
    { icon: Clock, value: '14+', label: 'Years Experience' },
    { icon: Rocket, value: '105+', label: 'Projects Delivered' },
    { icon: UserCheck, value: '100+', label: 'Professionals' },
    { icon: Globe, value: '10+', label: 'Countries Served' },
    { icon: CheckCircle, value: '98%', label: 'Client Satisfaction' }
  ];

  return (
    <section className="py-20 relative">
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="container mx-auto px-6 relative z-10">
        <ScrollReveal>
          <div className="bg-black/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-white/10">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Unified Intelligence for <span className="text-gpscop-accent">Modern Businesses</span>
              </h2>
              <p className="text-xl text-white/80 max-w-4xl mx-auto">
                GPSCop delivers intelligent GPS tracking and IoT-based management platforms that simplify complex operations. 
                Our unified ecosystem combines data, automation, and analytics to help businesses track, optimize, and scale with precision - all from a single, powerful dashboard.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {stats.map((stat, index) => (
                <ScrollReveal key={index} delay={index * 0.1}>
                  <div 
                    className="bg-black border border-gpscop-accent/30 rounded-xl p-6 text-center hover:border-gpscop-accent hover:scale-105 hover:shadow-lg hover:shadow-gpscop-accent/20 transition-all duration-500 group cursor-pointer"
                  >
                    <stat.icon className="w-10 h-10 text-gpscop-accent mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                    <div className="text-3xl font-bold text-white mb-2 group-hover:text-gpscop-accent transition-colors duration-300">{stat.value}</div>
                    <div className="text-white/70">{stat.label}</div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default HomeStats;
