import React from 'react';
import { FileText, BarChart3, TrendingUp, Bell } from 'lucide-react';
import ScrollReveal from '@/components/effects/ScrollReveal';

const HomeReportingAnalytics = () => {
  return (
    <section className="py-20 relative">
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <ScrollReveal>
            <h2 className="text-5xl md:text-6xl font-bold text-center text-white mb-8">
              Reporting & <span className="text-gpscop-accent">Analytics</span>
            </h2>
            
            <p className="text-xl text-white/80 text-center mb-12 leading-relaxed">
              Every GPSCop platform comes equipped with advanced analytics and automated reporting tools. 
              Access detailed performance summaries, custom dashboards, and intelligent trend insights - all tailored to your operations. 
              Export reports in Excel or PDF, set automated alerts, and make data-backed decisions that drive growth and efficiency.
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: FileText, title: 'Export Reports' },
              { icon: BarChart3, title: 'Custom Dashboards' },
              { icon: TrendingUp, title: 'Trend Insights' },
              { icon: Bell, title: 'Automated Alerts' }
            ].map((item, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div className="bg-black border border-gpscop-accent/30 rounded-xl p-6 text-center hover:border-gpscop-accent hover:scale-105 hover:shadow-lg hover:shadow-gpscop-accent/20 transition-all duration-500 group cursor-pointer">
                  <item.icon className="w-12 h-12 text-gpscop-accent mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                  <h3 className="text-lg font-semibold text-white group-hover:text-gpscop-accent transition-colors duration-300">{item.title}</h3>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeReportingAnalytics;
