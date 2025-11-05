import React from 'react';
import { Fuel, Gauge, Users, Trash2, Landmark, Video, Battery } from 'lucide-react';
import ScrollReveal from '@/components/effects/ScrollReveal';

const HomeAdditionalSolutions = () => {
  const solutions = [
    {
      icon: Fuel,
      title: 'Fuel Level Monitoring System',
      description: 'Our Fuel Level Monitoring System ensures accuracy, transparency, and control over every drop. It continuously tracks consumption, refills, and anomalies, instantly detecting theft or leakage. Detailed analytics empower cost optimization, accountability, and efficient resource planning.'
    },
    {
      icon: Gauge,
      title: 'Fuel Dispenser Monitoring System',
      description: 'The Fuel Dispenser Monitoring System provides precise, real-time tracking of all dispensing operations. Integrated with pump systems, it monitors volume, flow rate, and transaction data while alerting users to tampering or unauthorized activity. Designed for both mechanical and electronic dispensers, it ensures accountability, transparency, and efficiency in fuel distribution.'
    },
    {
      icon: Users,
      title: 'Workforce Tracking System',
      description: 'The Workforce Tracking System enhances field team visibility and productivity. Track live employee movement, working hours, and zone compliance with geofencing, attendance integration, and performance analytics. Managers gain actionable insights to optimize manpower and ensure timely task execution.'
    },
    {
      icon: Trash2,
      title: 'Smart Waste Management System',
      description: 'The Smart Waste Management System digitizes and optimizes waste collection operations. IoT-enabled bins, RFID tags, and live tracking enable route optimization, real-time updates, and performance reporting. Built for municipalities and contractors, it ensures efficient, transparent, and sustainable waste management.'
    },
    {
      icon: Landmark,
      title: 'ATM Tracking & Management System',
      description: 'The ATM Tracking & Management System ensures complete visibility and uptime for ATM networks. It tracks power, connectivity, and equipment status while sending instant alerts for outages or tampering. With comprehensive reporting and service tracking, it helps banks maintain security, reliability, and operational control.'
    },
    {
      icon: Video,
      title: 'Dashcam Monitoring System',
      description: 'The Dashcam Monitoring System brings real-time visibility and safety to your fleet. It captures live video, records incidents, and generates alerts for harsh braking, collisions, or unauthorized movement. With integrated GPS playback and analytics, it enhances driver accountability, transparency, and operational safety.'
    },
    {
      icon: Battery,
      title: 'Battery Monitoring System',
      description: 'The Battery Monitoring System provides continuous monitoring of voltage, charge, and connectivity for all installed units. Interactive maps and instant alerts identify issues early, ensuring uninterrupted operations and proactive maintenance. Ideal for remote, power-dependent systems, it enhances reliability and performance efficiency.'
    }
  ];

  return (
    <section className="py-20 relative">
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="container mx-auto px-6 relative z-10">
        <ScrollReveal>
          <h2 className="text-5xl md:text-6xl font-bold text-center text-white mb-16">
            Additional <span className="text-gpscop-accent">Solutions</span>
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {solutions.map((solution, index) => (
            <ScrollReveal key={index} delay={index * 0.1}>
              <div className="bg-black border border-gpscop-accent/30 rounded-xl p-6 hover:border-gpscop-accent hover:scale-105 hover:shadow-xl hover:shadow-gpscop-accent/20 transition-all duration-500 group h-full">
                <div className="p-3 bg-gpscop-accent/20 rounded-lg w-fit mb-4 group-hover:bg-gpscop-accent/30 transition-all duration-300">
                  <solution.icon className="w-8 h-8 text-gpscop-accent group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-gpscop-accent transition-colors duration-300">{solution.title}</h3>
                <p className="text-white/70 leading-relaxed">{solution.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeAdditionalSolutions;
