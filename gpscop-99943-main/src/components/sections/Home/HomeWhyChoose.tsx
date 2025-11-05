import React from 'react';
import { Shield, Zap, Globe, HeadphonesIcon, Award, TrendingUp } from 'lucide-react';

const HomeWhyChoose = () => {
  const features = [
    {
      icon: Shield,
      title: "Enterprise-Grade Security",
      description: "Bank-level encryption and data protection ensuring your fleet data stays secure and compliant."
    },
    {
      icon: Zap,
      title: "Real-Time Intelligence",
      description: "Lightning-fast updates and AI-powered insights that keep you ahead of every situation."
    },
    {
      icon: Globe,
      title: "Global Connectivity",
      description: "Seamless tracking across continents with multi-network support and 99.9% uptime guarantee."
    },
    {
      icon: HeadphonesIcon,
      title: "24/7 Expert Support",
      description: "Dedicated technical team ready to assist you anytime, anywhere with multilingual support."
    },
    {
      icon: Award,
      title: "Industry-Leading Accuracy",
      description: "Precision GPS tracking with sub-meter accuracy and advanced filtering algorithms."
    },
    {
      icon: TrendingUp,
      title: "Scalable Solutions",
      description: "From single vehicles to enterprise fleets - our platform grows with your business needs."
    }
  ];

  return (
    <section className="py-24 dark:bg-black light:bg-white text-foreground relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 lg:px-12 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold dark:text-white light:text-black mb-8 uppercase font-raleway">
            Why Choose GPSCop
          </h2>
          <div className="h-1.5 w-32 bg-gradient-to-r from-transparent via-gpscop-accent to-transparent mx-auto mb-6"></div>
          <p className="text-xl md:text-2xl dark:text-white light:text-black max-w-3xl mx-auto font-raleway">
            Experience the perfect blend of cutting-edge technology, reliability, and support that sets us apart.
          </p>
        </div>

        {/* Creative Hexagon Layout */}
        <div className="max-w-7xl mx-auto">
          {/* Top Row - 2 cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 md:px-32">
            {features.slice(0, 2).map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={index}
                  className="group relative"
                  style={{
                    animation: `fade-in 0.6s ease-out ${index * 0.1}s both`
                  }}
                >
                  <div className="dark:bg-black light:bg-white rounded-2xl p-8 h-full border-2 border-gpscop-accent/30 hover:border-gpscop-accent transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-gpscop-accent/20 relative overflow-hidden">
                    <div className="relative z-10">
                      <div className="mb-6">
                        <div className="relative p-4 bg-gpscop-accent/10 rounded-full inline-block border border-gpscop-accent/40 group-hover:scale-110 transition-all duration-300">
                          <Icon className="h-10 w-10 text-gpscop-accent" />
                        </div>
                      </div>
                      
                      <h3 className="text-2xl font-bold dark:text-white light:text-black mb-4 group-hover:text-gpscop-accent transition-colors duration-300">
                        {feature.title}
                      </h3>
                      <p className="dark:text-white light:text-black text-base leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Middle Row - 2 cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {features.slice(2, 4).map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={index + 2}
                  className="group relative"
                  style={{
                    animation: `fade-in 0.6s ease-out ${(index + 2) * 0.1}s both`
                  }}
                >
                  <div className="dark:bg-black light:bg-white rounded-2xl p-8 h-full border-2 border-gpscop-accent/30 hover:border-gpscop-accent transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-gpscop-accent/20 relative overflow-hidden">
                    <div className="relative z-10">
                      <div className="mb-6">
                        <div className="relative p-4 bg-gpscop-accent/10 rounded-full inline-block border border-gpscop-accent/40 group-hover:scale-110 transition-all duration-300">
                          <Icon className="h-10 w-10 text-gpscop-accent" />
                        </div>
                      </div>
                      
                      <h3 className="text-2xl font-bold dark:text-white light:text-black mb-4 group-hover:text-gpscop-accent transition-colors duration-300">
                        {feature.title}
                      </h3>
                      <p className="dark:text-white light:text-black text-base leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Row - 2 cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:px-32">
            {features.slice(4, 6).map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={index + 4}
                  className="group relative"
                  style={{
                    animation: `fade-in 0.6s ease-out ${(index + 4) * 0.1}s both`
                  }}
                >
                  <div className="dark:bg-black light:bg-white rounded-2xl p-8 h-full border-2 border-gpscop-accent/30 hover:border-gpscop-accent transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-gpscop-accent/20 relative overflow-hidden">
                    <div className="relative z-10">
                      <div className="mb-6">
                        <div className="relative p-4 bg-gpscop-accent/10 rounded-full inline-block border border-gpscop-accent/40 group-hover:scale-110 transition-all duration-300">
                          <Icon className="h-10 w-10 text-gpscop-accent" />
                        </div>
                      </div>
                      
                      <h3 className="text-2xl font-bold dark:text-white light:text-black mb-4 group-hover:text-gpscop-accent transition-colors duration-300">
                        {feature.title}
                      </h3>
                      <p className="dark:text-white light:text-black text-base leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeWhyChoose;
