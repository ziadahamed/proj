import React from 'react';
import { Truck, Settings } from 'lucide-react';
import ScrollReveal from '@/components/effects/ScrollReveal';

const HomeSignatureSolutions = () => {
  return (
    <section className="py-20 relative">
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="container mx-auto px-6 relative z-10">
        <ScrollReveal>
          <h2 className="text-5xl md:text-6xl font-bold text-center text-white mb-16">
            Signature <span className="text-gpscop-accent">Solutions</span>
          </h2>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {/* Fleet Tracking System */}
          <ScrollReveal delay={0.2}>
            <div className="bg-black border border-gpscop-accent/30 rounded-2xl p-8 hover:border-gpscop-accent hover:scale-105 hover:shadow-2xl hover:shadow-gpscop-accent/20 transition-all duration-500 group h-full">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-4 bg-gpscop-accent/20 rounded-xl group-hover:bg-gpscop-accent/30 transition-all duration-300">
                  <Truck className="w-10 h-10 text-gpscop-accent group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-3xl font-bold text-white group-hover:text-gpscop-accent transition-colors duration-300">Fleet Tracking System</h3>
              </div>
              <p className="text-white/80 text-lg leading-relaxed">
                The Fleet Tracking System offers complete real-time visibility across your entire fleet. 
                Monitor live vehicle locations, routes, and activity status - whether moving, idle, or deviating from designated paths. 
                Instant alerts and analytics provide full operational control, helping you reduce downtime, improve efficiency, and optimize performance.
              </p>
            </div>
          </ScrollReveal>

          {/* Fleet Management System */}
          <ScrollReveal delay={0.4}>
            <div className="bg-black border border-gpscop-accent/30 rounded-2xl p-8 hover:border-gpscop-accent hover:scale-105 hover:shadow-2xl hover:shadow-gpscop-accent/20 transition-all duration-500 group h-full">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-4 bg-gpscop-accent/20 rounded-xl group-hover:bg-gpscop-accent/30 transition-all duration-300">
                  <Settings className="w-10 h-10 text-gpscop-accent group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-3xl font-bold text-white group-hover:text-gpscop-accent transition-colors duration-300">Fleet Management System</h3>
              </div>
              <p className="text-white/80 text-lg leading-relaxed">
                The Fleet Management System integrates tracking, maintenance, driver behavior analysis, and compliance reporting into one smart interface. 
                Automate maintenance schedules, monitor performance, and ensure safety compliance effortlessly. 
                GPSCop helps businesses streamline operations, boost productivity, and maximize fleet efficiency from end to end.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default HomeSignatureSolutions;
