import React from 'react';
import { MapPin, Bell, BarChart3, Network, Database, Shield } from 'lucide-react';
import ScrollReveal from '@/components/effects/ScrollReveal';

const HomeKeyHighlights = () => {
  return (
    <section className="py-20 relative">
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="container mx-auto px-6 relative z-10">
        <ScrollReveal>
          <h2 className="text-5xl md:text-6xl font-bold text-center text-white mb-16">
            Key <span className="text-gpscop-accent">Highlights</span>
          </h2>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {/* GPS Tracking Intelligence */}
          <ScrollReveal delay={0.2}>
            <div className="bg-black border border-gpscop-accent/30 rounded-2xl p-8 space-y-6 hover:border-gpscop-accent hover:scale-105 hover:shadow-2xl hover:shadow-gpscop-accent/20 transition-all duration-500 h-full">
              <h3 className="text-3xl font-bold text-gpscop-accent mb-6">GPS Tracking Intelligence</h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4 group">
                  <MapPin className="w-8 h-8 text-gpscop-accent flex-shrink-0 mt-1 group-hover:scale-110 transition-transform duration-300" />
                  <div>
                    <h4 className="text-xl font-semibold text-white mb-2 group-hover:text-gpscop-accent transition-colors duration-300">Real-Time Tracking</h4>
                    <p className="text-white/70">Get instant visibility into every vehicle, asset, and route.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <Bell className="w-8 h-8 text-gpscop-accent flex-shrink-0 mt-1 group-hover:scale-110 transition-transform duration-300" />
                  <div>
                    <h4 className="text-xl font-semibold text-white mb-2 group-hover:text-gpscop-accent transition-colors duration-300">Intelligent Alerts</h4>
                    <p className="text-white/70">Receive automatic notifications for deviations, idling, or critical events.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <BarChart3 className="w-8 h-8 text-gpscop-accent flex-shrink-0 mt-1 group-hover:scale-110 transition-transform duration-300" />
                  <div>
                    <h4 className="text-xl font-semibold text-white mb-2 group-hover:text-gpscop-accent transition-colors duration-300">Performance Analytics</h4>
                    <p className="text-white/70">Analyze trip data and driver behavior to improve efficiency.</p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* IoT-Driven Innovation */}
          <ScrollReveal delay={0.4}>
            <div className="bg-black border border-gpscop-accent/30 rounded-2xl p-8 space-y-6 hover:border-gpscop-accent hover:scale-105 hover:shadow-2xl hover:shadow-gpscop-accent/20 transition-all duration-500 h-full">
              <h3 className="text-3xl font-bold text-gpscop-accent mb-6">IoT-Driven Innovation</h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4 group">
                  <Network className="w-8 h-8 text-gpscop-accent flex-shrink-0 mt-1 group-hover:scale-110 transition-transform duration-300" />
                  <div>
                    <h4 className="text-xl font-semibold text-white mb-2 group-hover:text-gpscop-accent transition-colors duration-300">Connected Ecosystem</h4>
                    <p className="text-white/70">Seamlessly link sensors, devices, and assets through a unified IoT platform.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <Database className="w-8 h-8 text-gpscop-accent flex-shrink-0 mt-1 group-hover:scale-110 transition-transform duration-300" />
                  <div>
                    <h4 className="text-xl font-semibold text-white mb-2 group-hover:text-gpscop-accent transition-colors duration-300">Data-Driven Automation</h4>
                    <p className="text-white/70">Enable smart alerts, predictive maintenance, and process optimization.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <Shield className="w-8 h-8 text-gpscop-accent flex-shrink-0 mt-1 group-hover:scale-110 transition-transform duration-300" />
                  <div>
                    <h4 className="text-xl font-semibold text-white mb-2 group-hover:text-gpscop-accent transition-colors duration-300">Secure Cloud Infrastructure</h4>
                    <p className="text-white/70">Access reliable, scalable data anytime with enterprise-grade security.</p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default HomeKeyHighlights;
