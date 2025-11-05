
import React from 'react';
import { Activity, Package, Users, Calendar } from 'lucide-react';

const HomeAbout = () => {
  const stats = [
    {
      icon: <Activity className="h-10 w-10 text-gpscop-accent" />,
      value: '125,000+',
      label: 'Active Devices'
    },
    {
      icon: <Package className="h-10 w-10 text-gpscop-accent" />,
      value: '100,000+',
      label: 'Units Manufactured'
    },
    {
      icon: <Users className="h-10 w-10 text-gpscop-accent" />,
      value: '1,000+',
      label: 'Clients'
    },
    {
      icon: <Calendar className="h-10 w-10 text-gpscop-accent" />,
      value: '14+',
      label: 'Years Experience'
    }
  ];

  return (
    <section className="py-32 bg-white dark:bg-black relative overflow-hidden">
      
      <div className="container mx-auto px-4 md:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
          {/* Left: Text Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-black dark:text-white mb-6 uppercase leading-tight">
                About Us
              </h2>
              <div className="h-1.5 w-32 bg-gradient-to-r from-gpscop-accent to-transparent mb-8"></div>
            </div>
            <p className="text-lg md:text-xl text-black/80 dark:text-foreground/80 leading-relaxed">
              GPSCop is a <span className="text-gpscop-accent font-semibold">global leader</span> in GPS tracking and IoT innovation. 
              We design and manufacture advanced GPS hardware and deliver intelligent, cloud-based tracking solutions 
              that empower businesses to monitor fleets, assets, and people in real time.
            </p>
            <p className="text-lg md:text-xl text-black/70 dark:text-foreground/70 leading-relaxed">
              With in-house R&D, customized firmware, and AI-driven analytics, GPSCop ensures unmatched reliability, 
              scalability, and security — helping enterprises optimize performance, enhance safety, and reduce operational 
              costs across industries.
            </p>
          </div>

          {/* Right: Stats Grid */}
          <div className="grid grid-cols-2 gap-6 lg:gap-8">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className="group bg-black dark:bg-gradient-to-br dark:from-gpscop-secondary dark:to-black rounded-2xl p-8 text-center hover:shadow-2xl hover:shadow-gpscop-accent/50 transition-all duration-500 border border-gpscop-accent/30 hover:scale-110 hover:border-gpscop-accent relative overflow-hidden animate-fade-in"
                style={{
                  animationDelay: `${index * 0.15}s`,
                  opacity: 0,
                  animationFillMode: 'forwards',
                  transform: `translateY(${30 + index * 10}px) rotate(${(index % 2 === 0 ? 1 : -1) * 3}deg)`,
                }}
              >
                {/* Background glow effect */}
                <div className="absolute inset-0 bg-gpscop-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Decorative corner elements */}
                <div className="absolute top-0 right-0 w-16 h-16 bg-gpscop-accent/10 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-0 left-0 w-12 h-12 bg-gpscop-accent/10 rounded-tr-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10">
                  <div className="flex justify-center mb-4 transform group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500">
                    {stat.icon}
                  </div>
                  <div className="text-4xl md:text-5xl font-bold text-white dark:text-white mb-3 group-hover:text-gpscop-accent transition-colors duration-300">
                    {stat.value}
                  </div>
                  <div className="text-white/90 dark:text-gray-300 text-base font-medium">
                    {stat.label}
                  </div>
                </div>
                
                {/* Animated border glow */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: 'linear-gradient(45deg, transparent, rgba(255, 94, 0, 0.3), transparent)',
                    animation: 'shimmer 2s infinite'
                  }}
                ></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeAbout;
