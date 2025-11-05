
import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const HomeCoreValues = () => {
  const values = [
    {
      title: 'Integrity & Ethics',
      description: 'Transparency, trust, and fairness in every partnership. We build lasting relationships through honest communication and ethical business practices.'
    },
    {
      title: 'Innovation & Consistency',
      description: 'Reliability, precision, and excellence in every solution. Our commitment to cutting-edge technology ensures consistent, high-quality results.'
    },
    {
      title: 'Action-Oriented Results',
      description: 'Data-backed execution that drives measurable outcomes. We focus on delivering tangible results that exceed expectations.'
    },
    {
      title: 'Customer-First Approach',
      description: 'Every product and service is built around real-world needs. Your success is our priority, and we tailor solutions to fit your unique challenges.'
    },
    {
      title: 'Value-Driven Growth',
      description: 'A balance of intelligent technology, quality manufacturing, and customer insight. We deliver maximum value through innovation and understanding.'
    }
  ];

  return (
    <section className="py-32 bg-white dark:bg-black/80 text-foreground relative overflow-hidden">
      
      <div className="container mx-auto px-4 md:px-8 lg:px-12 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold dark:text-white light:text-black mb-6 uppercase">
            Our Core Values
          </h2>
          <div className="h-1.5 w-32 bg-gradient-to-r from-transparent via-gpscop-accent to-transparent mx-auto"></div>
        </div>
        
        <div className="max-w-6xl mx-auto space-y-8">
          {values.map((value, index) => (
            <div 
              key={index}
              className="group dark:bg-gradient-to-br dark:from-gpscop-secondary dark:to-black light:bg-white backdrop-blur-sm rounded-2xl p-8 lg:p-10 border-2 border-gpscop-accent/30 hover:shadow-2xl hover:shadow-gpscop-accent/50 transition-all duration-500 hover:scale-105 hover:border-gpscop-accent relative overflow-hidden"
              style={{
                animationDelay: `${index * 0.1}s`,
              }}
            >
              {/* Background gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-gpscop-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="flex items-start gap-6 relative z-10">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-12 h-12 rounded-full bg-gpscop-accent/20 flex items-center justify-center group-hover:bg-gpscop-accent/40 group-hover:scale-110 transition-all duration-500">
                    <CheckCircle2 className="h-7 w-7 text-gpscop-accent group-hover:rotate-12 transition-transform duration-500" />
                  </div>
                </div>
                <div className="flex-grow">
                  <h3 className="text-2xl lg:text-3xl font-bold dark:text-white light:text-black mb-4 uppercase">
                    {value.title}
                  </h3>
                  <p className="dark:text-gray-300 light:text-black/70 leading-relaxed text-lg">
                    {value.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeCoreValues;
